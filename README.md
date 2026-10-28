# AseelBazaar — Poultry & Birds Marketplace

A complete, production-oriented, multilingual full-stack marketplace for buying and selling poultry and birds (Aseel roosters, hens, parrots, pigeons, chicks, ducks, quails, turkeys, and exotic birds). Built for high accessibility, literacy-friendly smartphone usage, Urdu RTL localization, and server-side Gemini 3.8 Flash AI voice search.

---

## 1. Key Features & Capabilities

- **Strict 3-Role Architecture**:
  - **Buyer / Customer**: Browse verified birds, search with natural language or voice, filter by species, city, price, sex, and breed; save favorites; initiate WhatsApp chats or direct calls.
  - **Seller (Verified Breeder)**: Dedicated seller dashboard, inventory management (Active, Pending Review, Sold), strict 4–5 photo upload requirement, storefront profile with ratings and deals history.
  - **Administrator**: Dedicated dashboard with metrics, pending seller verification review queue, listing moderation queue, dispute/reports handling, audit logs, and platform settings.
- **Server-Side Gemini 3.8 Flash AI Voice Search**:
  - Voice and text query processing in English, Urdu (اردو), and Roman Urdu (e.g. *"mujhe 15000 tak ka mianwali aseel murgha chahiye"*).
  - Extracts structured filters (category, maxPrice, city, breed, sex, verifiedOnly).
  - Returns friendly audio-spoken guidance in the user's selected language.
  - Resilient heuristic fallback parser ensures zero interruption during network or quota fluctuations.
- **Full English & Urdu Localization**:
  - Complete 1:1 message dictionaries.
  - Full bidirectional layout switching (`dir="rtl"` for Urdu with Noto Nastaliq typography, `dir="ltr"` for English).
  - Spoken audio guidance helper for first-time smartphone users and users with limited literacy.
- **Safety & Verification Lifecycle**:
  - Sellers must be approved by the administrator before their listings appear in the public marketplace.
  - Enforced 4–5 photo rule for all listings to verify health and pedigree.
  - Minimum age check (18+) for trading live poultry and birds.
  - Transparent direct breeder communication (WhatsApp and phone) with zero commission traps.
- **Mobile-First & PWA / Capacitor Ready**:
  - Mobile bottom navigation bar optimized for natural thumb reach.
  - Web App Manifest (`/public/manifest.json`) and service worker support.
  - In-app install banner with guided iOS Safari instructions.
  - `capacitor.config.json` configured for Android and iOS app generation.

---

## 2. Technology Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Motion.
- **Backend**: Express on Node.js / `tsx` server with Vite middleware.
- **AI Integration**: `@google/genai` TypeScript SDK using `gemini-3.8-flash` with telemetry headers.
- **Database & RLS**:
  - Development / Sandbox: In-memory and file-persisted reactive data engine with realistic seeded breeders and listings.
  - Production: Full PostgreSQL schema migration with Row Level Security (RLS) policies in `supabase/migrations/20260101_init_schema_and_rls.sql`.
- **Testing**: Automated end-to-end test suite in `tests/marketplace.test.ts` (25/25 passing tests).

---

## 3. Database Schema & RLS Policies

The database is defined in `supabase/migrations/20260101_init_schema_and_rls.sql`:

1. `profiles`: User accounts, phone numbers, age validation (18+), preferred language, preferred mode.
2. `seller_profiles`: Breeder farm name, verification status (`pending`, `approved`, `rejected`, `suspended`), rating, location.
3. `categories`: Canonical bird species (Aseel, Hens, Parrots, Pigeons, Chicks, Ducks, Quails, Turkeys) with bilingual labels.
4. `listings`: Title, price in minor units (PKR), city, breed, sex, vaccination status, delivery, moderation status (`pending`, `approved`, `rejected`).
5. `listing_images`: Stores storage paths and enforces the strict 4–5 photo rule.
6. `seller_applications`: Verification submissions for admin review.
7. `favorites`: Buyer saved birds with unique constraint on `(user_id, listing_id)`.
8. `reports`: Abuse and suspicion reporting queue.
9. `admin_audit_logs`: Immutable security audit log tracking administrative actions.
10. `assistant_search_logs`: AI query transcript and structured intent logs.

**Row Level Security (RLS)**:
- Public users can only query listings where `moderation_status = 'approved'` and `availability_status = 'available'`.
- Sellers can only insert and update listings belonging to their own approved seller profile.
- Only users with verified `is_admin = TRUE` can access admin audit logs, update seller verification, or approve listings.

---

## 4. Quick Start & Local Execution

### Prerequisites
- Node.js 18+
- npm

### Installation & Run
```bash
# 1. Install dependencies
npm install

# 2. Run automated tests
npx tsx tests/marketplace.test.ts

# 3. Start development server (Port 3000)
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## 5. Testing the 3 Personas

You can instantly switch personas using the top-right persona switcher dropdown:
1. **Customer / Buyer**: Browse, filter, search with voice, save favorites, inspect listings.
2. **Seller (Malik Aseel Aviary)**: Manage inventory, view seller center metrics, post new listings (test 4–5 photos validation).
3. **Admin**: Open Admin Panel, review pending seller applications, approve/reject listings, inspect reports and audit logs.

---

## 6. Mobile Application Packaging (Capacitor)

To build native Android or iOS apps:
```bash
# 1. Build the production web bundle
npm run build

# 2. Add Capacitor platforms (if not already added)
npx cap add android
npx cap add ios

# 3. Copy web assets to native projects
npx cap copy

# 4. Open Android Studio
npx cap open android

# 5. Open Xcode (macOS)
npx cap open ios
```
