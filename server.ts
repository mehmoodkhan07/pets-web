/**
 * AseelBazaar Full-Stack Server
 * Express + Vite Middleware with full REST API and Gemini AI Voice Assistant
 */

import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { db, Listing } from './src/server/db.ts';
import { parseVoiceQuery } from './src/server/gemini.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

// ============================================================================
// REST API ROUTES
// ============================================================================

// 1. AUTH & SESSION
app.get('/api/auth/me', (req: Request, res: Response) => {
  const user = db.getCurrentUser();
  if (!user) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  const seller = db.getSellerProfile(user.id);
  const userApplication = db.sellerApplications.find(a => a.userId === user.id);
  res.json({
    user,
    sellerProfile: seller || null,
    sellerApplication: userApplication || null,
    isAdmin: user.isAdmin,
  });
});

app.post('/api/auth/send-otp', (req: Request, res: Response) => {
  const { phone } = req.body;
  if (!phone || typeof phone !== 'string') {
    return res.status(400).json({ error: 'Valid phone number is required' });
  }
  // Simulate carrier SMS gateway. For user testing, return demo OTP code
  const demoCode = '1234';
  res.json({
    success: true,
    message: 'OTP verification code sent successfully to ' + phone,
    demoCode, // Displayed in test modal for convenience
  });
});

app.post('/api/auth/verify-otp', (req: Request, res: Response) => {
  const { phone, code, fullName, age, language, mode, city } = req.body;
  if (!phone || !code) {
    return res.status(400).json({ error: 'Phone number and verification code are required' });
  }

  // Any 4 digit code or 1234
  if (code !== '1234' && code.length !== 4) {
    return res.status(400).json({ error: 'Invalid verification code. Use 1234 for testing.' });
  }

  let user = db.profiles.find(p => p.phoneNumber === phone);
  if (!user) {
    // Validate age if provided
    const userAge = age ? parseInt(age, 10) : 24;
    if (userAge < db.settings.minAgeRequirement) {
      return res.status(400).json({
        error: `Must be at least ${db.settings.minAgeRequirement} years old to register.`,
      });
    }

    user = {
      id: `user-${Date.now()}`,
      fullName: fullName || 'Marketplace Member',
      phoneNumber: phone,
      age: userAge,
      preferredLanguage: language === 'ur' ? 'ur' : 'en',
      preferredMode: mode === 'seller' ? 'seller' : 'buyer',
      city: city || 'Lahore',
      region: 'Punjab',
      isAdmin: false,
      avatarUrl: `https://api.dicebear.com/7.x/bottts/svg?seed=${phone}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    db.profiles.push(user);
  }

  db.setCurrentUser(user.id);
  const seller = db.getSellerProfile(user.id);
  res.json({
    user,
    sellerProfile: seller || null,
    message: 'Authentication successful',
  });
});

app.post('/api/auth/switch-role', (req: Request, res: Response) => {
  const { role } = req.body;
  if (role === 'admin') {
    db.setCurrentUser('user-admin');
  } else if (role === 'seller') {
    db.setCurrentUser('user-seller-1');
  } else {
    db.setCurrentUser('user-buyer-demo');
  }
  const user = db.getCurrentUser()!;
  const seller = db.getSellerProfile(user.id);
  res.json({ user, sellerProfile: seller || null, isAdmin: user.isAdmin });
});

app.put('/api/auth/profile', (req: Request, res: Response) => {
  const user = db.getCurrentUser();
  if (!user) return res.status(401).json({ error: 'Not authenticated' });

  const { fullName, age, city, preferredLanguage, preferredMode } = req.body;
  if (fullName) user.fullName = fullName;
  if (age) user.age = parseInt(age, 10);
  if (city) user.city = city;
  if (preferredLanguage) user.preferredLanguage = preferredLanguage;
  if (preferredMode) user.preferredMode = preferredMode;
  user.updatedAt = new Date().toISOString();

  res.json({ user });
});

// 2. CATEGORIES
app.get('/api/categories', (req: Request, res: Response) => {
  const categoriesWithCounts = db.categories.map(cat => {
    const count = db.listings.filter(
      l => l.speciesKey === cat.canonicalKey && l.moderationStatus === 'approved' && l.availabilityStatus === 'available'
    ).length;
    return { ...cat, activeCount: count };
  });
  res.json({ categories: categoriesWithCounts });
});

// 3. LISTINGS
app.get('/api/listings', (req: Request, res: Response) => {
  const {
    search,
    category,
    species,
    minPrice,
    maxPrice,
    city,
    breed,
    sex,
    verifiedOnly,
    sort,
    sellerId,
    page = '1',
    limit = '12',
  } = req.query;

  let results = db.listings.filter(l => {
    // Basic public visibility: approved and not deleted
    if (l.moderationStatus !== 'approved') return false;
    if (sellerId && l.sellerId !== sellerId) return false;
    return true;
  });

  // Search keyword (English & Urdu matching)
  if (search && typeof search === 'string') {
    const q = search.toLowerCase().trim();
    results = results.filter(
      l =>
        l.title.toLowerCase().includes(q) ||
        (l.titleUr && l.titleUr.includes(q)) ||
        l.description.toLowerCase().includes(q) ||
        l.city.toLowerCase().includes(q) ||
        (l.breed && l.breed.toLowerCase().includes(q))
    );
  }

  // Category / Species filter
  const catFilter = (category || species) as string;
  if (catFilter && catFilter !== 'all') {
    results = results.filter(l => l.speciesKey === catFilter || l.speciesId === catFilter);
  }

  // Price Range
  if (minPrice) {
    const min = parseInt(minPrice as string, 10);
    if (!isNaN(min)) results = results.filter(l => l.priceMinorUnits >= min);
  }
  if (maxPrice) {
    const max = parseInt(maxPrice as string, 10);
    if (!isNaN(max)) results = results.filter(l => l.priceMinorUnits <= max);
  }

  // City filter
  if (city && city !== 'all') {
    results = results.filter(l => l.city.toLowerCase() === (city as string).toLowerCase());
  }

  // Breed filter
  if (breed && breed !== 'all') {
    results = results.filter(l => l.breed?.toLowerCase().includes((breed as string).toLowerCase()));
  }

  // Sex filter
  if (sex && sex !== 'all') {
    results = results.filter(l => l.sex === sex);
  }

  // Verified Sellers Only filter
  if (verifiedOnly === 'true' || verifiedOnly === '1') {
    const verifiedSellerIds = new Set(
      db.sellerProfiles.filter(s => s.verificationStatus === 'approved').map(s => s.id)
    );
    results = results.filter(l => verifiedSellerIds.has(l.sellerId));
  }

  // Sorting
  if (sort === 'price_asc') {
    results.sort((a, b) => a.priceMinorUnits - b.priceMinorUnits);
  } else if (sort === 'price_desc') {
    results.sort((a, b) => b.priceMinorUnits - a.priceMinorUnits);
  } else if (sort === 'newest') {
    results.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } else {
    // Default relevance with recency
    results.sort((a, b) => b.viewsCount - a.viewsCount);
  }

  const pageNum = parseInt(page as string, 10) || 1;
  const pageSize = parseInt(limit as string, 10) || 12;
  const total = results.length;
  const totalPages = Math.ceil(total / pageSize) || 1;
  const paginated = results.slice((pageNum - 1) * pageSize, pageNum * pageSize);

  // Attach seller metadata (safe public info)
  const populated = paginated.map(l => {
    const seller = db.sellerProfiles.find(s => s.id === l.sellerId);
    return {
      ...l,
      sellerName: seller?.storeName || 'Verified Breeder',
      sellerRating: seller?.rating || 5.0,
      sellerVerified: seller?.verificationStatus === 'approved',
      sellerDeals: seller?.totalDeals || 0,
      sellerLocation: seller?.farmLocation || l.city,
      sellerWhatsapp: seller?.whatsappEnabled,
      sellerPhone: seller?.phonePublic ? db.profiles.find(p => p.id === seller.userId)?.phoneNumber : null,
    };
  });

  res.json({
    listings: populated,
    total,
    page: pageNum,
    totalPages,
  });
});

app.get('/api/listings/:id', (req: Request, res: Response) => {
  const listing = db.listings.find(l => l.id === req.params.id || l.slug === req.params.id);
  if (!listing) {
    return res.status(404).json({ error: 'Listing not found' });
  }

  listing.viewsCount += 1;
  const seller = db.sellerProfiles.find(s => s.id === listing.sellerId);
  const sellerUser = seller ? db.profiles.find(p => p.id === seller.userId) : null;

  res.json({
    listing,
    seller: seller
      ? {
          id: seller.id,
          storeName: seller.storeName,
          publicUsername: seller.publicUsername,
          storeDescription: seller.storeDescription,
          verificationStatus: seller.verificationStatus,
          verifiedAt: seller.verifiedAt,
          rating: seller.rating,
          totalDeals: seller.totalDeals,
          farmLocation: seller.farmLocation,
          whatsappNumber: seller.whatsappEnabled ? sellerUser?.phoneNumber : null,
          phoneNumber: seller.phonePublic ? sellerUser?.phoneNumber : null,
        }
      : null,
  });
});

// CREATE LISTING (4-5 IMAGES STRICT VALIDATION + SELLER VERIFICATION CHECK)
app.post('/api/listings', (req: Request, res: Response) => {
  const user = db.getCurrentUser();
  if (!user) return res.status(401).json({ error: 'Authentication required' });

  const seller = db.getSellerProfile(user.id);
  if (!seller || seller.verificationStatus !== 'approved') {
    return res.status(403).json({
      error: 'Only admin-approved verified sellers can publish listings.',
      sellerStatus: seller ? seller.verificationStatus : 'none',
    });
  }

  const {
    title,
    titleUr,
    speciesKey,
    breed,
    sex,
    ageText,
    description,
    priceMinorUnits,
    city,
    negotiable,
    deliveryAvailable,
    quantity,
    healthVaccinated,
    images,
  } = req.body;

  // Strict 4-5 images validation as per prompt Section 7 & Section 22
  if (!images || !Array.isArray(images) || images.length < 4 || images.length > 5) {
    return res.status(400).json({
      error: 'Every listing must have exactly 4 or 5 photos. Currently provided: ' + (images?.length || 0),
      requiredImagesCount: '4 to 5 photos',
    });
  }

  if (!title || !speciesKey || !priceMinorUnits || !description || !city) {
    return res.status(400).json({ error: 'All primary fields (title, category, price, description, city) are required' });
  }

  const category = db.categories.find(c => c.canonicalKey === speciesKey) || db.categories[0];
  const slug = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40)}-${Date.now().toString().slice(-6)}`;

  const newListing: Listing = {
    id: `listing-${Date.now()}`,
    sellerId: seller.id,
    title,
    titleUr: titleUr || '',
    slug,
    speciesId: category.id,
    speciesKey: category.canonicalKey,
    breed: breed || 'Desi Heritage',
    sex: sex || 'unknown',
    ageText: ageText || 'Young Adult',
    description,
    priceMinorUnits: parseInt(priceMinorUnits, 10),
    currency: 'PKR',
    city,
    region: 'Punjab',
    negotiable: Boolean(negotiable),
    deliveryAvailable: Boolean(deliveryAvailable),
    quantity: quantity ? parseInt(quantity, 10) : 1,
    healthVaccinated: Boolean(healthVaccinated),
    availabilityStatus: 'available',
    // Check platform moderation policy: if listing review required, goes to pending, otherwise auto-approved
    moderationStatus: db.settings.listingReviewRequired ? 'pending' : 'approved',
    viewsCount: 0,
    images,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  db.listings.unshift(newListing);

  res.status(201).json({
    listing: newListing,
    status: newListing.moderationStatus,
    message:
      newListing.moderationStatus === 'pending'
        ? 'Listing submitted successfully for admin moderation review.'
        : 'Listing published live to AseelBazaar marketplace.',
  });
});

app.put('/api/listings/:id', (req: Request, res: Response) => {
  const user = db.getCurrentUser();
  if (!user) return res.status(401).json({ error: 'Authentication required' });

  const listing = db.listings.find(l => l.id === req.params.id);
  if (!listing) return res.status(404).json({ error: 'Listing not found' });

  const seller = db.getSellerProfile(user.id);
  if (!user.isAdmin && (!seller || seller.id !== listing.sellerId)) {
    return res.status(403).json({ error: 'Unauthorized to modify this listing' });
  }

  const { title, description, priceMinorUnits, availabilityStatus, negotiable, deliveryAvailable } = req.body;
  if (title) listing.title = title;
  if (description) listing.description = description;
  if (priceMinorUnits) listing.priceMinorUnits = parseInt(priceMinorUnits, 10);
  if (availabilityStatus) listing.availabilityStatus = availabilityStatus;
  if (negotiable !== undefined) listing.negotiable = negotiable;
  if (deliveryAvailable !== undefined) listing.deliveryAvailable = deliveryAvailable;
  listing.updatedAt = new Date().toISOString();

  res.json({ listing, message: 'Listing updated successfully' });
});

app.delete('/api/listings/:id', (req: Request, res: Response) => {
  const user = db.getCurrentUser();
  if (!user) return res.status(401).json({ error: 'Authentication required' });

  const index = db.listings.findIndex(l => l.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Listing not found' });

  const listing = db.listings[index];
  const seller = db.getSellerProfile(user.id);
  if (!user.isAdmin && (!seller || seller.id !== listing.sellerId)) {
    return res.status(403).json({ error: 'Unauthorized to delete this listing' });
  }

  db.listings.splice(index, 1);
  res.json({ success: true, message: 'Listing removed successfully' });
});

// 4. SELLER STOREFRONT & DASHBOARD
app.get('/api/seller/store/:username', (req: Request, res: Response) => {
  const seller = db.sellerProfiles.find(s => s.publicUsername === req.params.username || s.id === req.params.username);
  if (!seller) return res.status(404).json({ error: 'Seller not found' });

  const sellerUser = db.profiles.find(p => p.id === seller.userId);
  const activeListings = db.listings.filter(
    l => l.sellerId === seller.id && l.moderationStatus === 'approved' && l.availabilityStatus === 'available'
  );
  const soldCount = db.listings.filter(l => l.sellerId === seller.id && l.availabilityStatus === 'sold').length;

  res.json({
    seller: {
      ...seller,
      ownerName: sellerUser?.fullName,
      avatarUrl: sellerUser?.avatarUrl,
      joinedDate: seller.createdAt,
      phoneNumber: seller.phonePublic ? sellerUser?.phoneNumber : null,
    },
    listings: activeListings,
    stats: {
      activeCount: activeListings.length,
      soldCount,
      rating: seller.rating,
      totalDeals: seller.totalDeals,
    },
  });
});

app.get('/api/seller/dashboard', (req: Request, res: Response) => {
  const user = db.getCurrentUser();
  if (!user) return res.status(401).json({ error: 'Not authenticated' });

  const seller = db.getSellerProfile(user.id);
  const application = db.sellerApplications.find(a => a.userId === user.id);

  if (!seller) {
    return res.json({
      hasProfile: false,
      application: application || null,
      message: 'No seller profile found. Submit a seller verification application.',
    });
  }

  const myListings = db.listings.filter(l => l.sellerId === seller.id);
  const active = myListings.filter(l => l.moderationStatus === 'approved' && l.availabilityStatus === 'available');
  const pending = myListings.filter(l => l.moderationStatus === 'pending');
  const sold = myListings.filter(l => l.availabilityStatus === 'sold');
  const totalViews = myListings.reduce((sum, l) => sum + l.viewsCount, 0);

  res.json({
    hasProfile: true,
    seller,
    application: application || null,
    inventory: {
      all: myListings,
      active,
      pending,
      sold,
    },
    metrics: {
      totalListings: myListings.length,
      activeCount: active.length,
      pendingCount: pending.length,
      soldCount: sold.length,
      totalViews,
      rating: seller.rating,
    },
  });
});

app.post('/api/seller/apply', (req: Request, res: Response) => {
  const user = db.getCurrentUser();
  if (!user) return res.status(401).json({ error: 'Authentication required' });

  const { farmName, experienceYears, birdTypes, city, phone, notes } = req.body;
  if (!farmName || !city || !phone) {
    return res.status(400).json({ error: 'Farm name, city, and phone are required' });
  }

  // Create or update seller application
  let appRecord = db.sellerApplications.find(a => a.userId === user.id);
  if (!appRecord) {
    appRecord = {
      id: `app-${Date.now()}`,
      userId: user.id,
      farmName,
      experienceYears: parseInt(experienceYears, 10) || 1,
      birdTypes: Array.isArray(birdTypes) ? birdTypes : ['aseel', 'hens'],
      city,
      phone,
      notes: notes || '',
      applicationStatus: 'pending',
      submittedAt: new Date().toISOString(),
    };
    db.sellerApplications.push(appRecord);
  } else {
    appRecord.farmName = farmName;
    appRecord.city = city;
    appRecord.phone = phone;
    appRecord.notes = notes || '';
    appRecord.applicationStatus = 'pending';
    appRecord.rejectionReason = undefined;
    appRecord.submittedAt = new Date().toISOString();
  }

  // Create pending seller profile if not existing
  let seller = db.getSellerProfile(user.id);
  if (!seller) {
    seller = {
      id: `seller-${Date.now()}`,
      userId: user.id,
      publicUsername: farmName.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 25),
      storeName: farmName,
      storeDescription: notes || 'Heritage poultry breeder in ' + city,
      verificationStatus: 'pending',
      whatsappEnabled: true,
      phonePublic: true,
      farmLocation: city,
      rating: 5.0,
      totalDeals: 0,
      createdAt: new Date().toISOString(),
    };
    db.sellerProfiles.push(seller);
  }

  res.status(201).json({
    application: appRecord,
    seller,
    message: 'Seller verification application submitted. Our admin team will review your application.',
  });
});

// 5. FAVORITES
app.get('/api/favorites', (req: Request, res: Response) => {
  const user = db.getCurrentUser();
  if (!user) return res.json({ favorites: [] });

  const userFavIds = db.favorites.filter(f => f.userId === user.id).map(f => f.listingId);
  const favoriteListings = db.listings.filter(l => userFavIds.includes(l.id));

  res.json({
    favoriteIds: userFavIds,
    listings: favoriteListings,
  });
});

app.post('/api/favorites', (req: Request, res: Response) => {
  const user = db.getCurrentUser();
  if (!user) return res.status(401).json({ error: 'Authentication required' });

  const { listingId } = req.body;
  if (!listingId) return res.status(400).json({ error: 'listingId required' });

  const exists = db.favorites.find(f => f.userId === user.id && f.listingId === listingId);
  if (!exists) {
    db.favorites.push({
      id: `fav-${Date.now()}`,
      userId: user.id,
      listingId,
      createdAt: new Date().toISOString(),
    });
  }

  res.json({ success: true, saved: true });
});

app.delete('/api/favorites/:listingId', (req: Request, res: Response) => {
  const user = db.getCurrentUser();
  if (!user) return res.status(401).json({ error: 'Authentication required' });

  const listingId = req.params.listingId;
  db.favorites = db.favorites.filter(f => !(f.userId === user.id && f.listingId === listingId));

  res.json({ success: true, saved: false });
});

// 6. REPORTS & CONTACT
app.post('/api/reports', (req: Request, res: Response) => {
  const user = db.getCurrentUser();
  const { targetType, targetId, reason, details } = req.body;

  if (!targetType || !targetId || !reason) {
    return res.status(400).json({ error: 'Missing required report fields' });
  }

  const newReport = {
    id: `rep-${Date.now()}`,
    reporterId: user ? user.id : 'guest',
    targetType,
    targetId,
    reason,
    details: details || '',
    status: 'pending' as const,
    createdAt: new Date().toISOString(),
  };

  db.reports.unshift(newReport);
  res.json({ success: true, message: 'Report submitted. Admin will inspect this content.' });
});

app.post('/api/contact', (req: Request, res: Response) => {
  const { listingId, buyerName, buyerPhone, message } = req.body;
  if (!listingId || !buyerPhone) {
    return res.status(400).json({ error: 'Listing ID and phone number are required' });
  }

  res.json({
    success: true,
    message: 'Inquiry sent directly to seller. The breeder will contact you shortly.',
  });
});

// 7. ADMIN PROTECTED DASHBOARD
app.get('/api/admin/overview', (req: Request, res: Response) => {
  const user = db.getCurrentUser();
  if (!user || !user.isAdmin) {
    return res.status(403).json({ error: 'Unauthorized. Admin credentials required.' });
  }

  const totalUsers = db.profiles.length;
  const pendingApplications = db.sellerApplications.filter(a => a.applicationStatus === 'pending');
  const approvedSellers = db.sellerProfiles.filter(s => s.verificationStatus === 'approved');
  const pendingListings = db.listings.filter(l => l.moderationStatus === 'pending');
  const activeListings = db.listings.filter(l => l.moderationStatus === 'approved' && l.availabilityStatus === 'available');
  const openReports = db.reports.filter(r => r.status === 'pending');

  res.json({
    stats: {
      totalUsers,
      pendingApplicationsCount: pendingApplications.length,
      approvedSellersCount: approvedSellers.length,
      pendingListingsCount: pendingListings.length,
      activeListingsCount: activeListings.length,
      openReportsCount: openReports.length,
    },
    pendingApplications,
    pendingListings,
    openReports,
    settings: db.settings,
    recentAuditLogs: db.auditLogs.slice(0, 10),
  });
});

app.post('/api/admin/sellers/:id/action', (req: Request, res: Response) => {
  const user = db.getCurrentUser();
  if (!user || !user.isAdmin) return res.status(403).json({ error: 'Admin only' });

  const { action, reason } = req.body; // 'approve', 'reject', 'suspend'
  const applicationId = req.params.id;
  const application = db.sellerApplications.find(a => a.id === applicationId || a.userId === applicationId);
  if (!application) return res.status(404).json({ error: 'Application not found' });

  const seller = db.sellerProfiles.find(s => s.userId === application.userId);

  if (action === 'approve') {
    application.applicationStatus = 'approved';
    application.reviewedAt = new Date().toISOString();
    application.reviewedBy = user.id;

    if (seller) {
      seller.verificationStatus = 'approved';
      seller.verifiedAt = new Date().toISOString();
      seller.approvedBy = user.id;
      seller.verificationNotes = reason || 'Verified by admin platform review.';
    }
    db.logAudit('SELLER_VERIFICATION_APPROVED', 'seller', seller?.id, { farmName: application.farmName });
  } else if (action === 'reject') {
    application.applicationStatus = 'rejected';
    application.rejectionReason = reason || 'Application did not meet authenticity requirements';
    application.reviewedAt = new Date().toISOString();
    application.reviewedBy = user.id;

    if (seller) {
      seller.verificationStatus = 'rejected';
      seller.verificationNotes = application.rejectionReason;
    }
    db.logAudit('SELLER_VERIFICATION_REJECTED', 'seller', seller?.id, { reason });
  } else if (action === 'suspend') {
    if (seller) {
      seller.verificationStatus = 'suspended';
      seller.verificationNotes = reason || 'Suspended due to policy compliance review';
    }
    db.logAudit('SELLER_SUSPENDED', 'seller', seller?.id, { reason });
  }

  res.json({ success: true, application, seller });
});

app.post('/api/admin/listings/:id/action', (req: Request, res: Response) => {
  const user = db.getCurrentUser();
  if (!user || !user.isAdmin) return res.status(403).json({ error: 'Admin only' });

  const { action, reason } = req.body; // 'approve', 'reject', 'suspend'
  const listing = db.listings.find(l => l.id === req.params.id);
  if (!listing) return res.status(404).json({ error: 'Listing not found' });

  if (action === 'approve') {
    listing.moderationStatus = 'approved';
    db.logAudit('LISTING_MODERATION_APPROVED', 'listing', listing.id, { title: listing.title });
  } else if (action === 'reject') {
    listing.moderationStatus = 'rejected';
    listing.rejectionReason = reason || 'Photos or species details require correction';
    db.logAudit('LISTING_MODERATION_REJECTED', 'listing', listing.id, { reason });
  } else if (action === 'suspend') {
    listing.moderationStatus = 'suspended';
    db.logAudit('LISTING_SUSPENDED', 'listing', listing.id, { reason });
  }

  res.json({ success: true, listing });
});

app.post('/api/admin/reports/:id/action', (req: Request, res: Response) => {
  const user = db.getCurrentUser();
  if (!user || !user.isAdmin) return res.status(403).json({ error: 'Admin only' });

  const { action } = req.body; // 'actioned', 'dismissed'
  const report = db.reports.find(r => r.id === req.params.id);
  if (!report) return res.status(404).json({ error: 'Report not found' });

  report.status = action === 'dismissed' ? 'dismissed' : 'actioned';
  db.logAudit('REPORT_HANDLED', 'report', report.id, { status: report.status });

  res.json({ success: true, report });
});

app.put('/api/admin/settings', (req: Request, res: Response) => {
  const user = db.getCurrentUser();
  if (!user || !user.isAdmin) return res.status(403).json({ error: 'Admin only' });

  const { brandNameEn, brandNameUr, supportPhone, supportWhatsApp, minAgeRequirement, listingReviewRequired } = req.body;
  if (brandNameEn) db.settings.brandNameEn = brandNameEn;
  if (brandNameUr) db.settings.brandNameUr = brandNameUr;
  if (supportPhone) db.settings.supportPhone = supportPhone;
  if (supportWhatsApp) db.settings.supportWhatsApp = supportWhatsApp;
  if (minAgeRequirement) db.settings.minAgeRequirement = parseInt(minAgeRequirement, 10);
  if (listingReviewRequired !== undefined) db.settings.listingReviewRequired = Boolean(listingReviewRequired);

  db.logAudit('SETTINGS_UPDATED', 'settings', undefined, db.settings);
  res.json({ settings: db.settings, message: 'Platform settings updated' });
});

// 8. AI VOICE SEARCH & NATURAL LANGUAGE SEARCH (GEMINI 3.8 FLASH)
app.post('/api/ai/voice-search', async (req: Request, res: Response) => {
  try {
    const { query, language = 'ur' } = req.body;
    if (!query) {
      return res.status(400).json({ error: 'Search query or voice transcript is required' });
    }

    const intent = await parseVoiceQuery(query, language);
    res.json({ intent });
  } catch (err: any) {
    console.error('Error processing voice query:', err);
    res.status(500).json({
      error: 'Failed to process voice query',
      intent: {
        intent: 'search_listings',
        friendlyExplanationEn: 'Searching by keyword.',
        friendlyExplanationUr: 'کلیدی الفاظ کے ذریعے تلاش کی جا رہی ہے۔',
      },
    });
  }
});

// ============================================================================
// VITE MIDDLEWARE (DEV) & STATIC SERVE (PROD)
// ============================================================================

async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[AseelBazaar] Server running smoothly on http://localhost:${PORT}`);
  });
}

startServer();
