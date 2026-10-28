/**
 * AseelBazaar Database Layer
 * In-memory state engine with realistic poultry and birds marketplace data
 */

export interface Profile {
  id: string;
  fullName: string;
  phoneNumber: string;
  age: number;
  preferredLanguage: 'en' | 'ur';
  preferredMode: 'buyer' | 'seller';
  avatarUrl?: string;
  city: string;
  region: string;
  isAdmin: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SellerProfile {
  id: string;
  userId: string;
  publicUsername: string;
  storeName: string;
  storeDescription: string;
  verificationStatus: 'pending' | 'approved' | 'rejected' | 'suspended';
  verificationNotes?: string;
  verifiedAt?: string;
  approvedBy?: string;
  whatsappEnabled: boolean;
  phonePublic: boolean;
  farmLocation: string;
  rating: number;
  totalDeals: number;
  createdAt: string;
}

export interface Category {
  id: string;
  canonicalKey: string;
  labelEn: string;
  labelUr: string;
  iconName: string;
  sortOrder: number;
  enabled: boolean;
}

export interface ListingImage {
  id: string;
  listingId: string;
  storagePath: string;
  displayOrder: number;
}

export interface Listing {
  id: string;
  sellerId: string;
  title: string;
  titleUr?: string;
  slug: string;
  speciesId: string;
  speciesKey: string;
  breed: string;
  sex: 'male' | 'female' | 'pair' | 'chick' | 'unknown' | 'na';
  ageText: string;
  description: string;
  priceMinorUnits: number; // in PKR rupees
  currency: 'PKR';
  city: string;
  region: string;
  negotiable: boolean;
  deliveryAvailable: boolean;
  quantity: number;
  healthVaccinated: boolean;
  availabilityStatus: 'available' | 'reserved' | 'sold';
  moderationStatus: 'approved' | 'pending' | 'rejected' | 'suspended';
  rejectionReason?: string;
  viewsCount: number;
  images: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Favorite {
  id: string;
  userId: string;
  listingId: string;
  createdAt: string;
}

export interface SellerApplication {
  id: string;
  userId: string;
  farmName: string;
  experienceYears: number;
  birdTypes: string[];
  city: string;
  phone: string;
  notes: string;
  applicationStatus: 'pending' | 'approved' | 'rejected';
  rejectionReason?: string;
  submittedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
}

export interface Report {
  id: string;
  reporterId: string;
  targetType: 'listing' | 'seller' | 'user';
  targetId: string;
  reason: string;
  details: string;
  status: 'pending' | 'reviewed' | 'actioned' | 'dismissed';
  createdAt: string;
}

export interface AuditLog {
  id: string;
  adminUserId: string;
  adminName: string;
  action: string;
  targetType: string;
  targetId?: string;
  metadata?: Record<string, any>;
  createdAt: string;
}

export interface PlatformSettings {
  brandNameEn: string;
  brandNameUr: string;
  supportPhone: string;
  supportWhatsApp: string;
  minAgeRequirement: number;
  listingReviewRequired: boolean;
  sellerVerificationRequired: boolean;
  commissionNoticeEn: string;
  commissionNoticeUr: string;
}

// Categories Definition
export const initialCategories: Category[] = [
  { id: 'cat-aseel', canonicalKey: 'aseel', labelEn: 'Aseel Murgha (Gamefowl)', labelUr: 'اصیل مرغے اور مادیاں', iconName: 'Crown', sortOrder: 1, enabled: true },
  { id: 'cat-hens', canonicalKey: 'hens', labelEn: 'Desi Hens & Layers', labelUr: 'دیسی مرغیاں اور انڈے دینے والی', iconName: 'Egg', sortOrder: 2, enabled: true },
  { id: 'cat-parrots', canonicalKey: 'parrots', labelEn: 'Parrots & Lovebirds', labelUr: 'طوطے اور لَو برڈز', iconName: 'Feather', sortOrder: 3, enabled: true },
  { id: 'cat-pigeons', canonicalKey: 'pigeons', labelEn: 'Fancy & Highflyer Pigeons', labelUr: 'کبوتر اور فینسی بریڈز', iconName: 'Bird', sortOrder: 4, enabled: true },
  { id: 'cat-chicks', canonicalKey: 'chicks', labelEn: 'Chicks & Day-Old', labelUr: 'چوزے اور ہینچنگ برڈز', iconName: 'Sparkles', sortOrder: 5, enabled: true },
  { id: 'cat-ducks', canonicalKey: 'ducks', labelEn: 'Ducks & Waterfowl', labelUr: 'بطخیں اور راج ہنس', iconName: 'Waves', sortOrder: 6, enabled: true },
  { id: 'cat-quails', canonicalKey: 'quails', labelEn: 'Quails & Gamebirds', labelUr: 'بٹیر اور تیتر', iconName: 'Compass', sortOrder: 7, enabled: true },
  { id: 'cat-turkeys', canonicalKey: 'turkeys', labelEn: 'Turkeys & Exotic', labelUr: 'فینسی ٹرکی اور نایاب پرندے', iconName: 'Award', sortOrder: 8, enabled: true },
];

export const initialProfiles: Profile[] = [
  {
    id: 'user-admin',
    fullName: 'Mehmood Al-Hassan (Admin)',
    phoneNumber: '+92 300 0000000',
    age: 36,
    preferredLanguage: 'ur',
    preferredMode: 'buyer',
    city: 'Lahore',
    region: 'Punjab',
    isAdmin: true,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    createdAt: new Date(Date.now() - 90 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'user-seller-1',
    fullName: 'Malik Tariq Aseel Aviary',
    phoneNumber: '+92 321 8765432',
    age: 42,
    preferredLanguage: 'ur',
    preferredMode: 'seller',
    city: 'Mianwali',
    region: 'Punjab',
    isAdmin: false,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    createdAt: new Date(Date.now() - 60 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'user-seller-2',
    fullName: 'Rana Usman Exotic Birds',
    phoneNumber: '+92 301 9876543',
    age: 29,
    preferredLanguage: 'en',
    preferredMode: 'seller',
    city: 'Karachi',
    region: 'Sindh',
    isAdmin: false,
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    createdAt: new Date(Date.now() - 45 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'user-seller-3',
    fullName: 'Sardar Pigeons & Fantail Farm',
    phoneNumber: '+92 333 4567890',
    age: 38,
    preferredLanguage: 'ur',
    preferredMode: 'seller',
    city: 'Rawalpindi',
    region: 'Punjab',
    isAdmin: false,
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'user-buyer-demo',
    fullName: 'Ahmad Raza (Customer)',
    phoneNumber: '+92 312 3456789',
    age: 26,
    preferredLanguage: 'ur',
    preferredMode: 'buyer',
    city: 'Multan',
    region: 'Punjab',
    isAdmin: false,
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
    createdAt: new Date(Date.now() - 15 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

export const initialSellerProfiles: SellerProfile[] = [
  {
    id: 'seller-profile-1',
    userId: 'user-seller-1',
    publicUsername: 'malik_aseel_mianwali',
    storeName: 'Malik Aseel Aviary Mianwali',
    storeDescription: 'Purebred Sindhi, Mianwali & Java Aseel bloodlines bred under strict natural care. 15+ years experience in quality heritage gamefowl.',
    verificationStatus: 'approved',
    verificationNotes: 'Physical farm verified in Mianwali. Registered poultry breeder certificate verified.',
    verifiedAt: new Date(Date.now() - 55 * 86400000).toISOString(),
    approvedBy: 'user-admin',
    whatsappEnabled: true,
    phonePublic: true,
    farmLocation: 'Mianwali Rural, Punjab',
    rating: 4.9,
    totalDeals: 64,
    createdAt: new Date(Date.now() - 60 * 86400000).toISOString(),
  },
  {
    id: 'seller-profile-2',
    userId: 'user-seller-2',
    publicUsername: 'usman_exotics_khi',
    storeName: 'Usman Exotic Birds Aviary',
    storeDescription: 'Hand-tamed talking parrots, Indian Ringnecks, Lovebirds, and breeder pairs. DNA sexing certificates provided.',
    verificationStatus: 'approved',
    verificationNotes: 'Indoor aviary in Gulshan-e-Iqbal inspected. Clean health and vaccination records.',
    verifiedAt: new Date(Date.now() - 40 * 86400000).toISOString(),
    approvedBy: 'user-admin',
    whatsappEnabled: true,
    phonePublic: true,
    farmLocation: 'Gulshan-e-Iqbal, Karachi',
    rating: 4.8,
    totalDeals: 42,
    createdAt: new Date(Date.now() - 45 * 86400000).toISOString(),
  },
  {
    id: 'seller-profile-3',
    userId: 'user-seller-3',
    publicUsername: 'sardar_pigeons_pindi',
    storeName: 'Sardar Pigeons & Fantails',
    storeDescription: 'Pure white Fantails, Shirazi, Teddy, and Kamagar high-flying racing pigeons. All birds vaccinated and disease-free.',
    verificationStatus: 'approved',
    verificationNotes: 'Rooftop loft verified in Satellite Town, Rawalpindi.',
    verifiedAt: new Date(Date.now() - 25 * 86400000).toISOString(),
    approvedBy: 'user-admin',
    whatsappEnabled: true,
    phonePublic: true,
    farmLocation: 'Satellite Town, Rawalpindi',
    rating: 5.0,
    totalDeals: 31,
    createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
  }
];

export const initialListings: Listing[] = [
  {
    id: 'listing-1',
    sellerId: 'seller-profile-1',
    title: 'Pure Mianwali Aseel Rooster (Sindhi Bloodline)',
    titleUr: 'خالص میانوالی اصیل مرغا (سندھی بلڈ لائن)',
    slug: 'pure-mianwali-aseel-rooster-101',
    speciesId: 'cat-aseel',
    speciesKey: 'aseel',
    breed: 'Mianwali Sindhi Cross Aseel',
    sex: 'male',
    ageText: '14 Months',
    description: 'Magnificent heavy-boned pure Aseel rooster with glossy plumage, straight broad chest, and authentic pedigree. Natural grain fed, vaccinated against Ranikhet (ND). Very active and healthy bird.',
    priceMinorUnits: 25000,
    currency: 'PKR',
    city: 'Mianwali',
    region: 'Punjab',
    negotiable: true,
    deliveryAvailable: true,
    quantity: 1,
    healthVaccinated: true,
    availabilityStatus: 'available',
    moderationStatus: 'approved',
    viewsCount: 284,
    images: [
      '/src/assets/images/hero_aseel_rooster_1791697544720.jpg',
      '/src/assets/images/hero_aseel_rooster_1791697544720.jpg',
      '/src/assets/images/hero_aseel_rooster_1791697544720.jpg',
      '/src/assets/images/hero_aseel_rooster_1791697544720.jpg'
    ],
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
  },
  {
    id: 'listing-2',
    sellerId: 'seller-profile-2',
    title: 'Breeder Pair Indian Ringneck Parrots (Green & Lutino)',
    titleUr: 'انڈین رنگ نیک طوطوں کا جوڑا (سبز اور لوٹینو)',
    slug: 'breeder-pair-indian-ringneck-parrots-102',
    speciesId: 'cat-parrots',
    speciesKey: 'parrots',
    breed: 'Indian Ringneck (Psittacula krameri)',
    sex: 'pair',
    ageText: '2 Years',
    description: 'Active, healthy breeding pair. Male has full neck ring, whistling friendly sounds. Female is laying regular clutches in nesting box. Fed on high-grade seeds, fresh fruits, and calcium cuttlebone.',
    priceMinorUnits: 38000,
    currency: 'PKR',
    city: 'Karachi',
    region: 'Sindh',
    negotiable: false,
    deliveryAvailable: false,
    quantity: 2,
    healthVaccinated: true,
    availabilityStatus: 'available',
    moderationStatus: 'approved',
    viewsCount: 412,
    images: [
      '/src/assets/images/product_ringneck_parrot_1791697561132.jpg',
      '/src/assets/images/product_ringneck_parrot_1791697561132.jpg',
      '/src/assets/images/product_ringneck_parrot_1791697561132.jpg',
      '/src/assets/images/product_ringneck_parrot_1791697561132.jpg'
    ],
    createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 86400000).toISOString(),
  },
  {
    id: 'listing-3',
    sellerId: 'seller-profile-3',
    title: 'Pure White Fantail Pigeon Pair (Lakka Kabootar)',
    titleUr: 'خالص سفید لکا کبوتر جوڑا (فین ٹیل)',
    slug: 'pure-white-fantail-pigeon-pair-103',
    speciesId: 'cat-pigeons',
    speciesKey: 'pigeons',
    breed: 'English Fantail (Lakka)',
    sex: 'pair',
    ageText: '10 Months',
    description: 'Snow white English Fantail show pigeons with 36+ feather fan tail, high chest, and clean feathered legs. Very gentle temperament and ready for breeding. Loft vaccinated.',
    priceMinorUnits: 14000,
    currency: 'PKR',
    city: 'Rawalpindi',
    region: 'Punjab',
    negotiable: true,
    deliveryAvailable: true,
    quantity: 2,
    healthVaccinated: true,
    availabilityStatus: 'available',
    moderationStatus: 'approved',
    viewsCount: 195,
    images: [
      '/src/assets/images/product_fancy_pigeon_1791697580764.jpg',
      '/src/assets/images/product_fancy_pigeon_1791697580764.jpg',
      '/src/assets/images/product_fancy_pigeon_1791697580764.jpg',
      '/src/assets/images/product_fancy_pigeon_1791697580764.jpg'
    ],
    createdAt: new Date(Date.now() - 4 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 4 * 86400000).toISOString(),
  },
  {
    id: 'listing-4',
    sellerId: 'seller-profile-1',
    title: 'Heritage Golden Misri & Desi Chicks Lot (Batch of 25)',
    titleUr: 'گولڈن مصری اور دیسی چوزوں کا لاٹ (25 چوزے)',
    slug: 'golden-misri-desi-chicks-batch-104',
    speciesId: 'cat-chicks',
    speciesKey: 'chicks',
    breed: 'Golden Misri Heavy',
    sex: 'chick',
    ageText: '10 Days Old',
    description: 'First vaccination (ND+IB) completed. High immunity farm hatched chicks. Fast growing, active, feeding on starter crumble #1. Minimum order 25 chicks.',
    priceMinorUnits: 7500,
    currency: 'PKR',
    city: 'Lahore',
    region: 'Punjab',
    negotiable: false,
    deliveryAvailable: true,
    quantity: 25,
    healthVaccinated: true,
    availabilityStatus: 'available',
    moderationStatus: 'approved',
    viewsCount: 520,
    images: [
      '/src/assets/images/product_heritage_chicks_1791697593092.jpg',
      '/src/assets/images/product_heritage_chicks_1791697593092.jpg',
      '/src/assets/images/product_heritage_chicks_1791697593092.jpg',
      '/src/assets/images/product_heritage_chicks_1791697593092.jpg'
    ],
    createdAt: new Date(Date.now() - 5 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 86400000).toISOString(),
  },
  {
    id: 'listing-5',
    sellerId: 'seller-profile-1',
    title: 'Big Bone Kulang Aseel Hen (Egg Laying)',
    titleUr: 'بڑے جوڑ والی کلنگ اصیل مادی (انڈے دینے کے لیے تیار)',
    slug: 'big-bone-kulang-aseel-hen-105',
    speciesId: 'cat-aseel',
    speciesKey: 'aseel',
    breed: 'Kulang Heavy Aseel',
    sex: 'female',
    ageText: '18 Months',
    description: 'High stature Kulang hen with thick yellow beak, tight plumage, and strong standing posture. Proven mother for Aseel gamefowl preservation.',
    priceMinorUnits: 18000,
    currency: 'PKR',
    city: 'Mianwali',
    region: 'Punjab',
    negotiable: true,
    deliveryAvailable: true,
    quantity: 1,
    healthVaccinated: true,
    availabilityStatus: 'available',
    moderationStatus: 'approved',
    viewsCount: 160,
    images: [
      '/src/assets/images/hero_aseel_rooster_1791697544720.jpg',
      '/src/assets/images/hero_aseel_rooster_1791697544720.jpg',
      '/src/assets/images/hero_aseel_rooster_1791697544720.jpg',
      '/src/assets/images/hero_aseel_rooster_1791697544720.jpg'
    ],
    createdAt: new Date(Date.now() - 6 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 6 * 86400000).toISOString(),
  },
  {
    id: 'listing-6',
    sellerId: 'seller-profile-2',
    title: 'Tamed Talking Green Parrot (Mithu)',
    titleUr: 'ہاتھ پر بیٹھنے والا بولنے والا طوطا (مٹھو)',
    slug: 'tamed-talking-green-parrot-106',
    speciesId: 'cat-parrots',
    speciesKey: 'parrots',
    breed: 'Alexandrine / Raw Parrot',
    sex: 'male',
    ageText: '1.5 Years',
    description: 'Very sweet hand-raised parrot. Speaks "Mithu", "Salam", whistles tunes, and sits on shoulder without biting. Eats boiled chickpeas, nuts, and apples.',
    priceMinorUnits: 45000,
    currency: 'PKR',
    city: 'Karachi',
    region: 'Sindh',
    negotiable: true,
    deliveryAvailable: false,
    quantity: 1,
    healthVaccinated: true,
    availabilityStatus: 'available',
    moderationStatus: 'approved',
    viewsCount: 680,
    images: [
      '/src/assets/images/product_ringneck_parrot_1791697561132.jpg',
      '/src/assets/images/product_ringneck_parrot_1791697561132.jpg',
      '/src/assets/images/product_ringneck_parrot_1791697561132.jpg',
      '/src/assets/images/product_ringneck_parrot_1791697561132.jpg'
    ],
    createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 7 * 86400000).toISOString(),
  }
];

export const initialFavorites: Favorite[] = [
  { id: 'fav-1', userId: 'user-buyer-demo', listingId: 'listing-1', createdAt: new Date().toISOString() },
  { id: 'fav-2', userId: 'user-buyer-demo', listingId: 'listing-2', createdAt: new Date().toISOString() }
];

export const initialSellerApplications: SellerApplication[] = [
  {
    id: 'app-pending-1',
    userId: 'user-buyer-demo',
    farmName: 'Al-Madina Quail & Chicks Hatchery',
    experienceYears: 4,
    birdTypes: ['quails', 'chicks', 'hens'],
    city: 'Multan',
    phone: '+92 312 3456789',
    notes: 'We have 2 automatic incubators and supply 500+ chicks every week. Would like to sell surplus directly to buyers.',
    applicationStatus: 'pending',
    submittedAt: new Date(Date.now() - 1 * 86400000).toISOString()
  }
];

export const initialReports: Report[] = [
  {
    id: 'rep-1',
    reporterId: 'user-seller-2',
    targetType: 'listing',
    targetId: 'listing-5',
    reason: 'Price clarification inquiry',
    details: 'Seller needs to verify exact weight and vaccination record certificate photo.',
    status: 'pending',
    createdAt: new Date(Date.now() - 12 * 3600000).toISOString()
  }
];

export const initialAuditLogs: AuditLog[] = [
  {
    id: 'log-1',
    adminUserId: 'user-admin',
    adminName: 'Mehmood Al-Hassan',
    action: 'SELLER_VERIFICATION_APPROVED',
    targetType: 'seller',
    targetId: 'seller-profile-1',
    metadata: { username: 'malik_aseel_mianwali', badge: 'verified' },
    createdAt: new Date(Date.now() - 55 * 86400000).toISOString()
  },
  {
    id: 'log-2',
    adminUserId: 'user-admin',
    adminName: 'Mehmood Al-Hassan',
    action: 'LISTING_MODERATION_APPROVED',
    targetType: 'listing',
    targetId: 'listing-1',
    metadata: { title: 'Pure Mianwali Aseel Rooster' },
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString()
  }
];

export const initialSettings: PlatformSettings = {
  brandNameEn: 'AseelBazaar',
  brandNameUr: 'اصیل بازار',
  supportPhone: '+92 300 0000000',
  supportWhatsApp: '+923000000000',
  minAgeRequirement: 18,
  listingReviewRequired: true,
  sellerVerificationRequired: true,
  commissionNoticeEn: 'AseelBazaar connects genuine breeders and buyers directly. Always inspect birds in person.',
  commissionNoticeUr: 'اصیل بازار پرندوں اور مرغیوں کے شوقین حضرات کو جوڑتا ہے۔ خریداری سے پہلے پرندے کی صحت کی خود تصدیق کریں۔'
};

// Global Store State Class
export class DataStore {
  profiles: Profile[] = [...initialProfiles];
  sellerProfiles: SellerProfile[] = [...initialSellerProfiles];
  categories: Category[] = [...initialCategories];
  listings: Listing[] = [...initialListings];
  favorites: Favorite[] = [...initialFavorites];
  sellerApplications: SellerApplication[] = [...initialSellerApplications];
  reports: Report[] = [...initialReports];
  auditLogs: AuditLog[] = [...initialAuditLogs];
  settings: PlatformSettings = { ...initialSettings };
  sessionUserId: string = 'user-buyer-demo'; // Default active user for instant browser session

  getCurrentUser(): Profile | undefined {
    return this.profiles.find(p => p.id === this.sessionUserId) || this.profiles[0];
  }

  setCurrentUser(userId: string): Profile | undefined {
    const user = this.profiles.find(p => p.id === userId);
    if (user) {
      this.sessionUserId = userId;
    }
    return user;
  }

  getSellerProfile(userId: string): SellerProfile | undefined {
    return this.sellerProfiles.find(s => s.userId === userId);
  }

  logAudit(action: string, targetType: string, targetId?: string, metadata?: Record<string, any>) {
    const currentAdmin = this.profiles.find(p => p.id === this.sessionUserId && p.isAdmin) || this.profiles[0];
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      adminUserId: currentAdmin.id,
      adminName: currentAdmin.fullName,
      action,
      targetType,
      targetId,
      metadata,
      createdAt: new Date().toISOString()
    };
    this.auditLogs.unshift(newLog);
  }
}

export const db = new DataStore();
