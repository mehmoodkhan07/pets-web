/**
 * AseelBazaar — Main Application Entry Point
 * Full-stack poultry and birds marketplace with Urdu & English localization and Gemini AI voice search
 */

import React, { useState, useEffect } from 'react';
import { AppProvider, useApp, ListingItem } from './context/AppContext.tsx';
import { Header } from './components/Header.tsx';
import { HeroBanner } from './components/HeroBanner.tsx';
import { SearchPage } from './components/SearchPage.tsx';
import { ListingCard } from './components/ListingCard.tsx';
import { ListingDetailModal } from './components/ListingDetailModal.tsx';
import { CreateListingModal } from './components/CreateListingModal.tsx';
import { VoiceAssistantModal } from './components/VoiceAssistantModal.tsx';
import { SellerDashboard } from './components/SellerDashboard.tsx';
import { SellerStorefrontModal } from './components/SellerStorefrontModal.tsx';
import { SellerApplyModal } from './components/SellerApplyModal.tsx';
import { AdminDashboard } from './components/AdminDashboard.tsx';
import { AuthModal } from './components/AuthModal.tsx';
import { WelcomeModal } from './components/WelcomeModal.tsx';
import { OfflineIndicator } from './components/OfflineIndicator.tsx';
import { WishlistPage } from './components/WishlistPage.tsx';
import {
  Bird,
  ShieldCheck,
  Search,
  PlusCircle,
  Heart,
  Home,
  Store,
  ArrowRight,
  Sparkles,
  Phone,
  MessageCircle,
  HelpCircle,
} from 'lucide-react';

const MainLayout: React.FC = () => {
  const {
    t,
    language,
    activeView,
    setActiveView,
    updateFilter,
    setSelectedSellerStore,
    setVoiceModalOpen,
    favoriteIds,
  } = useApp();

  const [featuredBirds, setFeaturedBirds] = useState<ListingItem[]>([]);
  const [recentBirds, setRecentBirds] = useState<ListingItem[]>([]);

  useEffect(() => {
    fetch('/api/listings?limit=8')
      .then(res => res.json())
      .then(data => {
        const list = data.listings || [];
        setFeaturedBirds(list.slice(0, 3));
        setRecentBirds(list.slice(3, 7));
      })
      .catch(console.error);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfaf7] text-stone-900 pb-16 md:pb-0">
      
      {/* Top Header */}
      <Header />

      {/* Main Body Routing */}
      {activeView === 'home' && (
        <main className="flex-1 space-y-12 sm:space-y-16">
          {/* Hero Section */}
          <HeroBanner />

          {/* 1. Featured Prize Birds Showcase */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
                  {t.featuredBirds}
                </h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  {language === 'ur'
                    ? 'اعلیٰ بلڈ لائن اور تصدیق شدہ بریڈرز کے نمایاں پرندے'
                    : 'Hand-inspected champion bloodlines and rare aviary birds'}
                </p>
              </div>

              <button
                onClick={() => {
                  updateFilter('category', 'all');
                  setActiveView('search');
                }}
                className="text-xs font-semibold text-emerald-800 hover:text-emerald-950 flex items-center gap-1 group"
              >
                <span>{language === 'ur' ? 'مزید دیکھیں' : 'View all'}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredBirds.map(bird => (
                <ListingCard key={bird.id} listing={bird} />
              ))}
            </div>
          </section>

          {/* 2. Verified Aviaries & Breeders Strip */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-stone-900">
                    {language === 'ur' ? 'تصدیق شدہ بریڈرز اور فارمز' : 'Verified Breeders & Aviary Lofts'}
                  </h3>
                  <p className="text-xs text-stone-500 mt-0.5">
                    {language === 'ur'
                      ? 'انتظامیہ کے معائنے سے گزرے ہوئے فارمرز جن کی نسلیں اور ویکسین ریکارڈ مصدقہ ہیں'
                      : 'Physical lofts inspected with authentic breeding pedigrees and verified health history'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {
                    id: 'seller-profile-1',
                    name: 'Malik Aseel Aviary Mianwali',
                    nameUr: 'ملک اصیل ایویری میانوالی',
                    city: 'Mianwali, Punjab',
                    specialty: 'Pure Sindhi & Mianwali Gamefowl',
                    deals: '60+ Deals',
                    rating: '4.9',
                  },
                  {
                    id: 'seller-profile-2',
                    name: 'Usman Exotic Birds Aviary',
                    nameUr: 'عثمان ایگزوٹک برڈز ایویری',
                    city: 'Karachi, Sindh',
                    specialty: 'Talking Parrots & Lovebirds',
                    deals: '42+ Deals',
                    rating: '4.8',
                  },
                  {
                    id: 'seller-profile-3',
                    name: 'Sardar Pigeons & Fantails',
                    nameUr: 'سردار کبوتر و لکا فارم',
                    city: 'Rawalpindi, Punjab',
                    specialty: 'White Fantails & Highflyers',
                    deals: '30+ Deals',
                    rating: '5.0',
                  },
                ].map(breeder => (
                  <div
                    key={breeder.id}
                    onClick={() => setSelectedSellerStore(breeder.id)}
                    className="p-4 rounded-2xl border border-stone-200 hover:border-emerald-700 hover:bg-emerald-50/30 transition-all cursor-pointer flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="font-bold text-sm text-stone-900 group-hover:text-emerald-800 transition-colors">
                          {language === 'ur' ? breeder.nameUr : breeder.name}
                        </span>
                        <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                      </div>
                      <div className="text-xs text-stone-500">{breeder.city}</div>
                      <div className="text-[11px] font-medium text-emerald-800 mt-1">
                        {breeder.specialty}
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-stone-700">
                      <span>⭐ {breeder.rating}</span>
                      <span className="text-stone-500">{breeder.deals}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 3. Recently Added to Marketplace */}
          {recentBirds.length > 0 && (
            <section className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
                    {t.recentlyAdded}
                  </h2>
                  <p className="text-xs text-stone-500 mt-0.5">
                    {language === 'ur'
                      ? 'آج کے نئے شامل شدہ اصیل اور فینسی پرندے'
                      : 'Freshly listed birds available across cities'}
                  </p>
                </div>

                <button
                  onClick={() => {
                    updateFilter('sort', 'newest');
                    setActiveView('search');
                  }}
                  className="text-xs font-semibold text-emerald-800 hover:text-emerald-950 flex items-center gap-1 group"
                >
                  <span>{language === 'ur' ? 'سب دیکھیں' : 'View newest'}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {recentBirds.map(bird => (
                  <ListingCard key={bird.id} listing={bird} />
                ))}
              </div>
            </section>
          )}

          {/* 4. Safe Trading & Humane Poultry Care Banner */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="bg-[#1b4332] text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-left rtl:md:text-right">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{language === 'ur' ? 'محفوظ خریداری کی ہدایات' : 'Buyer Safety & Animal Welfare Guide'}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold">
                  {language === 'ur'
                    ? 'پرندے خریدتے وقت ہمیشہ خود جا کر معائنہ کریں'
                    : 'Always inspect live birds in person before finalizing any payment'}
                </h3>
                <p className="text-xs text-stone-300 max-w-xl leading-relaxed">
                  {language === 'ur'
                    ? 'اصیل بازار پر براہِ راست فارمرز سے رابطہ کریں۔ کسی بھی غیر تصدیق شدہ پیشگی رقم سے گریز کریں اور پرندے کی تندرستی اور رانی کھیت ویکسین کی تصدیق کریں۔'
                    : 'AseelBazaar connects genuine breeders directly. Verify active posture, clear eyes, and vaccination certificates in person.'}
                </p>
              </div>

              <button
                onClick={() => setVoiceModalOpen(true)}
                className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-stone-950 rounded-2xl font-bold text-xs sm:text-sm shrink-0 shadow-md transition-all active:scale-95"
              >
                {language === 'ur' ? 'آواز سے پرندے تلاش کریں' : 'Try AI Voice Search'}
              </button>
            </div>
          </section>

        </main>
      )}

      {activeView === 'search' && <SearchPage />}
      {activeView === 'favorites' && <WishlistPage />}
      {activeView === 'seller_dashboard' && <SellerDashboard />}
      {activeView === 'admin' && <AdminDashboard />}

      {/* Footer */}
      <footer className="mt-16 bg-white border-t border-stone-200 py-8 px-4 sm:px-6 text-stone-600 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left rtl:sm:text-right">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-[#1b4332] text-amber-400 flex items-center justify-center font-bold text-xs">
              <Bird className="w-3.5 h-3.5" />
            </div>
            <span className="font-bold text-stone-900 text-sm">
              {language === 'ur' ? 'اصیل بازار' : 'AseelBazaar'}
            </span>
            <span className="text-stone-400">·</span>
            <span>{language === 'ur' ? 'پاکستان کی اولین پولٹری و برڈز مارکیٹ' : 'National Poultry & Birds Marketplace'}</span>
          </div>

          <div className="flex items-center gap-4 text-stone-500">
            <span>Helpline: +92 300 0000000</span>
            <span>·</span>
            <span>WhatsApp Support</span>
            <span>·</span>
            <span>© {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>

      {/* MOBILE FIXED BOTTOM TAB BAR (Thumb ergonomics - Section 19 & Mobile touch reference) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200 px-2 py-1.5 flex items-center justify-around text-[10px] font-semibold text-stone-600">
        <button
          onClick={() => setActiveView('home')}
          className={`flex flex-col items-center py-1 px-2.5 rounded-lg transition-colors ${
            activeView === 'home' ? 'text-emerald-800' : ''
          }`}
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span>{language === 'ur' ? 'ہوم' : 'Home'}</span>
        </button>

        <button
          onClick={() => setActiveView('search')}
          className={`flex flex-col items-center py-1 px-2.5 rounded-lg transition-colors ${
            activeView === 'search' ? 'text-emerald-800' : ''
          }`}
        >
          <Search className="w-5 h-5 mb-0.5" />
          <span>{language === 'ur' ? 'تلاش' : 'Search'}</span>
        </button>

        <button
          onClick={() => setActiveView('create_listing')}
          className="flex flex-col items-center py-1 px-2 rounded-lg text-emerald-800"
        >
          <div className="w-9 h-9 rounded-full bg-[#1b4332] text-amber-300 flex items-center justify-center -mt-4 shadow-md">
            <PlusCircle className="w-5 h-5" />
          </div>
          <span className="mt-1">{t.sellBirds}</span>
        </button>

        <button
          onClick={() => setActiveView('favorites')}
          className={`relative flex flex-col items-center py-1 px-2.5 rounded-lg transition-colors ${
            activeView === 'favorites' ? 'text-rose-600 font-bold' : ''
          }`}
        >
          <Heart className={`w-5 h-5 mb-0.5 ${favoriteIds.length > 0 ? 'fill-rose-600 text-rose-600' : ''}`} />
          {favoriteIds.length > 0 && (
            <span className="absolute top-0 right-2 w-3.5 h-3.5 bg-rose-600 text-white rounded-full text-[9px] font-bold flex items-center justify-center">
              {favoriteIds.length}
            </span>
          )}
          <span>{language === 'ur' ? 'پسندیدہ' : 'Saved'}</span>
        </button>

        <button
          onClick={() => setActiveView('seller_dashboard')}
          className={`flex flex-col items-center py-1 px-2.5 rounded-lg transition-colors ${
            activeView === 'seller_dashboard' ? 'text-emerald-800' : ''
          }`}
        >
          <Store className="w-5 h-5 mb-0.5" />
          <span>{language === 'ur' ? 'سیلر' : 'Seller'}</span>
        </button>
      </nav>

      {/* Modals & Slide-Overs */}
      <ListingDetailModal />
      <CreateListingModal />
      <VoiceAssistantModal />
      <SellerStorefrontModal />
      <SellerApplyModal />
      <AuthModal />
      <WelcomeModal />
      <OfflineIndicator />

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
