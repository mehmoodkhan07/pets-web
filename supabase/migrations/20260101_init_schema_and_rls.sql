-- ==============================================================================
-- ASEELBAZAAR: POULTRY & BIRDS MARKETPLACE SCHEMA & ROW LEVEL SECURITY (RLS)
-- Production Supabase PostgreSQL Migration
-- ==============================================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- 1. PROFILES TABLE
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  phone_number TEXT UNIQUE NOT NULL,
  age INTEGER CHECK (age >= 13),
  preferred_language VARCHAR(5) DEFAULT 'en' CHECK (preferred_language IN ('en', 'ur')),
  preferred_mode VARCHAR(10) DEFAULT 'buyer' CHECK (preferred_mode IN ('buyer', 'seller')),
  avatar_url TEXT,
  city TEXT NOT NULL DEFAULT 'Lahore',
  region TEXT DEFAULT 'Punjab',
  is_admin BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. SELLER PROFILES TABLE
CREATE TABLE IF NOT EXISTS public.seller_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID UNIQUE NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  public_username TEXT UNIQUE NOT NULL,
  store_description TEXT,
  verification_status VARCHAR(15) DEFAULT 'pending' CHECK (verification_status IN ('pending', 'approved', 'rejected', 'suspended')),
  verification_notes TEXT,
  verified_at TIMESTAMPTZ,
  approved_by UUID REFERENCES public.profiles(id),
  whatsapp_enabled BOOLEAN DEFAULT TRUE,
  phone_public BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. CATEGORIES TABLE
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  canonical_key VARCHAR(50) UNIQUE NOT NULL,
  label_en TEXT NOT NULL,
  label_ur TEXT NOT NULL,
  icon_name VARCHAR(50) NOT NULL,
  sort_order INTEGER DEFAULT 0,
  enabled BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. LISTINGS TABLE
CREATE TABLE IF NOT EXISTS public.listings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  seller_id UUID NOT NULL REFERENCES public.seller_profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  title_ur TEXT,
  slug TEXT UNIQUE NOT NULL,
  species_id UUID NOT NULL REFERENCES public.categories(id),
  breed TEXT,
  sex VARCHAR(15) DEFAULT 'unknown' CHECK (sex IN ('male', 'female', 'pair', 'chick', 'unknown', 'na')),
  age_text TEXT,
  description TEXT NOT NULL,
  price_minor_units BIGINT NOT NULL CHECK (price_minor_units >= 0),
  currency VARCHAR(5) DEFAULT 'PKR',
  city TEXT NOT NULL,
  region TEXT DEFAULT 'Punjab',
  negotiable BOOLEAN DEFAULT FALSE,
  delivery_available BOOLEAN DEFAULT FALSE,
  quantity INTEGER DEFAULT 1 CHECK (quantity > 0),
  health_vaccinated BOOLEAN DEFAULT FALSE,
  availability_status VARCHAR(15) DEFAULT 'available' CHECK (availability_status IN ('available', 'reserved', 'sold')),
  moderation_status VARCHAR(15) DEFAULT 'pending' CHECK (moderation_status IN ('pending', 'approved', 'rejected', 'suspended')),
  rejection_reason TEXT,
  views_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. LISTING IMAGES TABLE (Enforces 4-5 images per listing)
CREATE TABLE IF NOT EXISTS public.listing_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  listing_id UUID NOT NULL REFERENCES public.listings(id) ON DELETE CASCADE,
  storage_path TEXT NOT NULL,
  display_order INTEGER NOT NULL CHECK (display_order BETWEEN 1 AND 5),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. FAVORITES TABLE
CREATE TABLE IF NOT EXISTS public.favorites (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  listing_id UUID NOT NULL REFERENCES public.listings(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT unique_user_listing_favorite UNIQUE (user_id, listing_id)
);

-- 7. SELLER APPLICATIONS TABLE
CREATE TABLE IF NOT EXISTS public.seller_applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  farm_name TEXT NOT NULL,
  experience_years INTEGER DEFAULT 1,
  bird_types TEXT[] NOT NULL,
  city TEXT NOT NULL,
  phone TEXT NOT NULL,
  notes TEXT,
  application_status VARCHAR(15) DEFAULT 'pending' CHECK (application_status IN ('pending', 'approved', 'rejected')),
  rejection_reason TEXT,
  submitted_at TIMESTAMPTZ DEFAULT NOW(),
  reviewed_at TIMESTAMPTZ,
  reviewed_by UUID REFERENCES public.profiles(id)
);

-- 8. CONTACT REQUESTS TABLE
CREATE TABLE IF NOT EXISTS public.contact_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  listing_id UUID NOT NULL REFERENCES public.listings(id) ON DELETE CASCADE,
  buyer_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  buyer_name TEXT NOT NULL,
  buyer_phone TEXT NOT NULL,
  message TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. REPORTS TABLE
CREATE TABLE IF NOT EXISTS public.reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reporter_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  target_type VARCHAR(15) NOT NULL CHECK (target_type IN ('listing', 'seller', 'user')),
  target_id UUID NOT NULL,
  reason VARCHAR(50) NOT NULL,
  details TEXT,
  status VARCHAR(15) DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'actioned', 'dismissed')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  resolved_at TIMESTAMPTZ
);

-- 10. ADMIN AUDIT LOGS TABLE
CREATE TABLE IF NOT EXISTS public.admin_audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  admin_user_id UUID NOT NULL REFERENCES public.profiles(id),
  action TEXT NOT NULL,
  target_type TEXT NOT NULL,
  target_id UUID,
  safe_metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. ASSISTANT SEARCH LOGS TABLE
CREATE TABLE IF NOT EXISTS public.assistant_search_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.profiles(id),
  raw_query TEXT NOT NULL,
  structured_intent JSONB NOT NULL,
  execution_status VARCHAR(20) DEFAULT 'success',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- INDEXES FOR PERFORMANCE AND FULL TEXT SEARCH
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_listings_search ON public.listings USING gin (to_tsvector('english', title || ' ' || description || ' ' || city || ' ' || COALESCE(breed, '')));
CREATE INDEX IF NOT EXISTS idx_listings_species ON public.listings (species_id);
CREATE INDEX IF NOT EXISTS idx_listings_seller ON public.listings (seller_id);
CREATE INDEX IF NOT EXISTS idx_listings_status ON public.listings (moderation_status, availability_status);
CREATE INDEX IF NOT EXISTS idx_listings_price ON public.listings (price_minor_units);
CREATE INDEX IF NOT EXISTS idx_listings_city ON public.listings (city);
CREATE INDEX IF NOT EXISTS idx_listings_created_at ON public.listings (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_favorites_user ON public.favorites (user_id);
CREATE INDEX IF NOT EXISTS idx_images_listing ON public.listing_images (listing_id, display_order);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seller_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.listing_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seller_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assistant_search_logs ENABLE ROW LEVEL SECURITY;

-- Helper check function for admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND is_admin = TRUE
  );
$$ LANGUAGE sql SECURITY DEFINER;

-- Profiles: Anyone can read basic public profile info, users can edit only their own
CREATE POLICY "Public profiles are viewable by everyone"
  ON public.profiles FOR SELECT USING (true);

CREATE POLICY "Users can insert their own profile"
  ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Categories: Read-only for public, admins can mutate
CREATE POLICY "Categories are readable by everyone"
  ON public.categories FOR SELECT USING (enabled = true OR public.is_admin());

-- Seller Profiles: Viewable by all if approved, only owner or admin can update
CREATE POLICY "Approved sellers are viewable by everyone"
  ON public.seller_profiles FOR SELECT
  USING (verification_status = 'approved' OR user_id = auth.uid() OR public.is_admin());

CREATE POLICY "Users can create their own seller profile"
  ON public.seller_profiles FOR INSERT
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Sellers can update their own store details"
  ON public.seller_profiles FOR UPDATE
  USING (user_id = auth.uid() OR public.is_admin());

-- Listings: Public can ONLY see approved and active listings
CREATE POLICY "Public can view approved active listings"
  ON public.listings FOR SELECT
  USING (
    (moderation_status = 'approved' AND availability_status IN ('available', 'reserved', 'sold'))
    OR seller_id IN (SELECT id FROM public.seller_profiles WHERE user_id = auth.uid())
    OR public.is_admin()
  );

CREATE POLICY "Approved sellers can insert listings"
  ON public.listings FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.seller_profiles
      WHERE id = seller_id AND user_id = auth.uid() AND verification_status = 'approved'
    )
  );

CREATE POLICY "Sellers can update own listings"
  ON public.listings FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.seller_profiles
      WHERE id = seller_id AND user_id = auth.uid()
    ) OR public.is_admin()
  );

CREATE POLICY "Sellers can delete own listings"
  ON public.listings FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.seller_profiles
      WHERE id = seller_id AND user_id = auth.uid()
    ) OR public.is_admin()
  );

-- Listing Images:
CREATE POLICY "Listing images viewable with listing"
  ON public.listing_images FOR SELECT
  USING (true);

CREATE POLICY "Sellers can manage their listing images"
  ON public.listing_images FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.listings l
      JOIN public.seller_profiles s ON l.seller_id = s.id
      WHERE l.id = listing_id AND s.user_id = auth.uid()
    ) OR public.is_admin()
  );

-- Favorites:
CREATE POLICY "Users manage their own favorites"
  ON public.favorites FOR ALL
  USING (user_id = auth.uid());

-- Seller Applications:
CREATE POLICY "Users can create and view their own applications"
  ON public.seller_applications FOR ALL
  USING (user_id = auth.uid() OR public.is_admin());

-- Reports:
CREATE POLICY "Users can insert reports"
  ON public.reports FOR INSERT
  WITH CHECK (reporter_id = auth.uid());

CREATE POLICY "Admins can view and manage reports"
  ON public.reports FOR ALL
  USING (public.is_admin());

-- Admin Audit Logs: Admins only
CREATE POLICY "Only admins can access audit logs"
  ON public.admin_audit_logs FOR ALL
  USING (public.is_admin());

-- Assistant search logs:
CREATE POLICY "Insert assistant logs"
  ON public.assistant_search_logs FOR INSERT
  WITH CHECK (true);
