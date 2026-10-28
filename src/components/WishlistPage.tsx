/**
 * WishlistPage Component
 * Dedicated view to manage the user's saved bird listings across sessions with localStorage persistence
 */

import React, { useState, useEffect } from 'react';
import { useApp, ListingItem } from '../context/AppContext.tsx';
import { ListingCard } from './ListingCard.tsx';
import {
  Heart,
  Trash2,
  ArrowRight,
  ShoppingBag,
  Sparkles,
  Search,
  MessageCircle,
  Eye,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react';

export const WishlistPage: React.FC = () => {
  const {
    t,
    language,
    favoriteIds,
    clearAllFavorites,
    toggleFavorite,
    setActiveView,
    updateFilter,
    setSelectedListing,
  } = useApp();

  const [savedListings, setSavedListings] = useState<ListingItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch saved listings from API or cache
  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    fetch('/api/listings?limit=50')
      .then(res => res.json())
      .then(data => {
        if (!isMounted) return;
        const all: ListingItem[] = data.listings || [];
        // Filter by user's localStorage favorite IDs
        const matched = all.filter(l => favoriteIds.includes(l.id));
        setSavedListings(matched);
      })
      .catch(console.error)
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [favoriteIds]);

  const filteredItems = savedListings.filter(item => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      (item.titleUr && item.titleUr.includes(q)) ||
      item.breed.toLowerCase().includes(q) ||
      item.city.toLowerCase().includes(q)
    );
  });

  const totalValue = savedListings.reduce((sum, item) => sum + item.priceMinorUnits, 0);

  const [confirmingClear, setConfirmingClear] = useState(false);

  const handleClearAll = () => {
    clearAllFavorites();
    setConfirmingClear(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8 animate-in fade-in duration-200">
      
      {/* Header Bar */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2.5 mb-1.5">
            <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
              <Heart className="w-5 h-5 fill-rose-600 text-rose-600" />
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
              {language === 'ur' ? 'پسندیدہ پرندے اور وش لسٹ' : 'Saved Birds & Wishlist'}
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold font-mono">
              {favoriteIds.length} {language === 'ur' ? 'پرندے' : 'items'}
            </span>
          </div>

          <p className="text-xs text-stone-500 max-w-xl">
            {language === 'ur'
              ? 'یہ تمام پرندے آپ کی اس ڈیوائس پر محفوظ ہیں۔ آپ بعد میں بھی ان کی لسٹ دیکھ سکتے ہیں اور بریڈرز سے رابطہ کر سکتے ہیں۔'
              : 'These bird listings are saved to your device across sessions. Compare prices, inspect pedigrees, and chat with breeders directly.'}
          </p>
        </div>

        {/* Quick Summary Strip & Clear Button */}
        {favoriteIds.length > 0 && (
          <div className="flex items-center gap-4 shrink-0 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 pt-3 md:pt-0">
            <div className="text-left rtl:text-right">
              <div className="text-[11px] text-stone-400 font-medium">
                {language === 'ur' ? 'کل متوقع قیمت' : 'Combined Value'}
              </div>
              <div className="text-base sm:text-lg font-bold font-mono text-emerald-900 tabular-nums">
                Rs {totalValue.toLocaleString()}
              </div>
            </div>

            {confirmingClear ? (
              <div className="flex items-center gap-2 animate-in fade-in">
                <button
                  onClick={handleClearAll}
                  className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors"
                >
                  {language === 'ur' ? 'ہاں، سب ہٹائیں' : 'Confirm Clear'}
                </button>
                <button
                  onClick={() => setConfirmingClear(false)}
                  className="px-2.5 py-1.5 rounded-xl border border-stone-200 text-stone-600 hover:bg-stone-100 text-xs font-medium transition-colors"
                >
                  {language === 'ur' ? 'منسوخ' : 'Cancel'}
                </button>
              </div>
            ) : (
              <button
                onClick={() => setConfirmingClear(true)}
                className="px-3.5 py-2 rounded-xl border border-stone-200 hover:border-red-300 hover:bg-red-50 text-stone-600 hover:text-red-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                title="Clear all saved birds"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{language === 'ur' ? 'تمام ہٹائیں' : 'Clear All'}</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Filter / Search within Wishlist if items exist */}
      {savedListings.length > 3 && (
        <div className="flex items-center gap-3 max-w-md">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 rtl:left-auto rtl:right-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={language === 'ur' ? 'محفوظ کردہ پرندوں میں تلاش کریں...' : 'Search within saved birds...'}
              className="w-full pl-9 pr-3 rtl:pl-3 rtl:pr-9 py-2 bg-white border border-stone-300 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
            />
          </div>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs text-stone-500 hover:text-stone-800 underline"
            >
              Reset
            </button>
          )}
        </div>
      )}

      {/* Main Content: Saved Cards or Empty State */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(n => (
            <div key={n} className="bg-white rounded-2xl h-80 animate-pulse border border-stone-200" />
          ))}
        </div>
      ) : favoriteIds.length === 0 || savedListings.length === 0 ? (
        /* Empty State */
        <div className="bg-white rounded-3xl p-8 sm:p-14 text-center border border-stone-200/90 shadow-xs max-w-xl mx-auto space-y-5">
          <div className="w-16 h-16 rounded-3xl bg-rose-50 text-rose-500 flex items-center justify-center mx-auto shadow-inner">
            <Heart className="w-8 h-8" />
          </div>

          <div>
            <h3 className="text-lg sm:text-xl font-bold text-stone-900">
              {language === 'ur' ? 'آپ کی پسندیدہ لسٹ خالی ہے' : 'Your Wishlist is Empty'}
            </h3>
            <p className="text-xs sm:text-sm text-stone-500 mt-2 max-w-md mx-auto leading-relaxed">
              {language === 'ur'
                ? 'کسی بھی پرندے کے کارڈ پر دل کا نشان دبا کر اسے یہاں محفوظ کریں۔ وہ یہاں محفوظ رہیں گے تاکہ آپ بعد میں دیکھ سکیں۔'
                : 'Save roosters, parrots, or pigeons you love by tapping the heart icon on any card. They will stay saved here on your device across sessions.'}
            </p>
          </div>

          <button
            onClick={() => {
              updateFilter('category', 'all');
              setActiveView('search');
            }}
            className="px-6 py-3 bg-[#1b4332] hover:bg-[#2d6a4f] text-white rounded-xl text-xs sm:text-sm font-bold shadow-sm transition-all inline-flex items-center gap-2 active:scale-95"
          >
            <ShoppingBag className="w-4 h-4 text-amber-400" />
            <span>{language === 'ur' ? 'پرندے تلاش کریں' : 'Browse Birds Now'}</span>
          </button>

          {/* Quick Species Shortcuts in Empty State */}
          <div className="pt-6 border-t border-stone-100">
            <div className="text-[11px] font-semibold text-stone-400 uppercase tracking-wider mb-2.5">
              {language === 'ur' ? 'مشہور اقسام دیکھیں:' : 'Explore popular categories:'}
            </div>
            <div className="flex items-center justify-center gap-2 flex-wrap text-xs">
              {[
                { key: 'aseel', label: language === 'ur' ? 'اصیل مرغا' : 'Aseel Roosters' },
                { key: 'parrots', label: language === 'ur' ? 'طوطے' : 'Parrots' },
                { key: 'pigeons', label: language === 'ur' ? 'کبوتر' : 'Fancy Pigeons' },
                { key: 'hens', label: language === 'ur' ? 'دیسی مرغیاں' : 'Desi Hens' },
              ].map(cat => (
                <button
                  key={cat.key}
                  onClick={() => {
                    updateFilter('category', cat.key);
                    setActiveView('search');
                  }}
                  className="px-3 py-1.5 rounded-lg border border-stone-200 hover:border-emerald-700 bg-stone-50 hover:bg-emerald-50 text-stone-700 hover:text-emerald-900 transition-colors"
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Saved Items Grid */
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map(item => (
              <div key={item.id} className="relative group">
                <ListingCard listing={item} />
                
                {/* Secondary Quick Action Bar below card for Wishlist management */}
                <div className="mt-2 flex items-center justify-between px-1 text-xs">
                  <button
                    onClick={() => {
                      const phone = item.sellerPhone || '923000000000';
                      const cleanPhone = phone.replace(/[^0-9]/g, '');
                      const text = encodeURIComponent(
                        `Hello! Inquiring about "${item.title}" saved from AseelBazaar (Rs ${item.priceMinorUnits}). Is it still available?`
                      );
                      window.open(`https://wa.me/${cleanPhone}?text=${text}`, '_blank');
                    }}
                    className="text-emerald-800 hover:text-emerald-950 font-semibold flex items-center gap-1.5 py-1"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>{t.chatWhatsApp}</span>
                  </button>

                  <button
                    onClick={() => toggleFavorite(item.id)}
                    className="text-stone-400 hover:text-red-600 transition-colors py-1 flex items-center gap-1 text-[11px]"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>{language === 'ur' ? 'ہٹائیں' : 'Remove'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
