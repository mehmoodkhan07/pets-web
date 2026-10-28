/**
 * SearchPage Component
 * Full-featured marketplace discovery with responsive filters, URL synchronization, and live database results
 */

import React, { useState, useEffect } from 'react';
import { useApp, ListingItem } from '../context/AppContext.tsx';
import { ListingCard } from './ListingCard.tsx';
import {
  Filter,
  Search,
  Mic,
  X,
  RotateCcw,
  SlidersHorizontal,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Layers,
  Crown,
  Egg,
  Feather,
  Bird,
  Sparkles,
  Waves,
  Compass,
  Award,
} from 'lucide-react';

const CITIES = [
  'All Pakistan',
  'Lahore',
  'Karachi',
  'Islamabad',
  'Rawalpindi',
  'Mianwali',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Gujranwala',
  'Sialkot',
];

export const SearchPage: React.FC = () => {
  const {
    t,
    language,
    filters,
    updateFilter,
    resetFilters,
    setVoiceModalOpen,
  } = useApp();

  const [listings, setListings] = useState<ListingItem[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Fetch live listings based on active filters
  const fetchListings = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.search) params.append('search', filters.search);
      if (filters.category && filters.category !== 'all') params.append('category', filters.category);
      if (filters.city && filters.city !== 'all' && filters.city !== 'All Pakistan') params.append('city', filters.city);
      if (filters.sex && filters.sex !== 'all') params.append('sex', filters.sex);
      if (filters.breed && filters.breed !== 'all') params.append('breed', filters.breed);
      if (filters.minPrice) params.append('minPrice', filters.minPrice.toString());
      if (filters.maxPrice) params.append('maxPrice', filters.maxPrice.toString());
      if (filters.verifiedOnly) params.append('verifiedOnly', 'true');
      if (filters.sort) params.append('sort', filters.sort);
      params.append('page', currentPage.toString());
      params.append('limit', '12');

      const res = await fetch(`/api/listings?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setListings(data.listings || []);
        setTotalCount(data.total || 0);
        setTotalPages(data.totalPages || 1);
      }
    } catch (err) {
      console.error('Failed to load listings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, [filters, currentPage]);

  const activeFilterPills = [];
  if (filters.search) {
    activeFilterPills.push({
      key: 'search',
      label: `"${filters.search}"`,
      remove: () => updateFilter('search', ''),
    });
  }
  if (filters.category && filters.category !== 'all') {
    activeFilterPills.push({
      key: 'category',
      label: `${language === 'ur' ? 'قسم' : 'Species'}: ${filters.category}`,
      remove: () => updateFilter('category', 'all'),
    });
  }
  if (filters.city && filters.city !== 'all' && filters.city !== 'All Pakistan') {
    activeFilterPills.push({
      key: 'city',
      label: `${language === 'ur' ? 'شہر' : 'City'}: ${filters.city}`,
      remove: () => updateFilter('city', 'all'),
    });
  }
  if (filters.maxPrice) {
    activeFilterPills.push({
      key: 'maxPrice',
      label: `≤ Rs ${filters.maxPrice.toLocaleString()}`,
      remove: () => updateFilter('maxPrice', undefined),
    });
  }
  if (filters.sex && filters.sex !== 'all') {
    activeFilterPills.push({
      key: 'sex',
      label: `${language === 'ur' ? 'جنس' : 'Sex'}: ${filters.sex}`,
      remove: () => updateFilter('sex', 'all'),
    });
  }
  if (filters.verifiedOnly) {
    activeFilterPills.push({
      key: 'verifiedOnly',
      label: language === 'ur' ? 'صرف تصدیق شدہ' : 'Verified only',
      remove: () => updateFilter('verifiedOnly', false),
    });
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      
      {/* Search Header Bar */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-stone-900">
            {language === 'ur' ? 'پرندوں کی مارکیٹ' : 'Marketplace Search'}
          </h2>
          <p className="text-xs text-stone-500 mt-0.5">
            {language === 'ur'
              ? `${totalCount} اشتہارات دستیاب ہیں`
              : `${totalCount} active listings found`}
          </p>
        </div>

        {/* Search Input and Voice Mic in Search Bar */}
        <div className="flex items-center gap-2 max-w-md w-full">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 rtl:left-auto rtl:right-3 top-2.5" />
            <input
              type="text"
              value={filters.search}
              onChange={e => updateFilter('search', e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full pl-9 pr-3 rtl:pl-3 rtl:pr-9 py-2 bg-white border border-stone-300 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
            />
          </div>

          <button
            onClick={() => setVoiceModalOpen(true)}
            className="p-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-stone-950 transition-colors shadow-xs"
            title={t.voiceSearchPrompt}
          >
            <Mic className="w-4 h-4 animate-pulse" />
          </button>

          <button
            onClick={() => setMobileFilterOpen(true)}
            className="md:hidden p-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-300 transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Scrolling Category Filter Bar */}
      <div className="mb-6">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scroll-smooth no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          {[
            { key: 'all', labelEn: 'All', labelUr: 'تمام پرندے', icon: Bird },
            { key: 'aseel', labelEn: 'Roosters', labelUr: 'اصیل مرغے', icon: Crown },
            { key: 'parrots', labelEn: 'Parrots', labelUr: 'طوطے', icon: Feather },
            { key: 'pigeons', labelEn: 'Pigeons', labelUr: 'کبوتر', icon: Bird },
            { key: 'hens', labelEn: 'Hens', labelUr: 'دیسی مرغیاں', icon: Egg },
            { key: 'chicks', labelEn: 'Chicks', labelUr: 'چوزے', icon: Sparkles },
            { key: 'ducks', labelEn: 'Ducks', labelUr: 'بطخیں', icon: Waves },
            { key: 'quails', labelEn: 'Quails', labelUr: 'بٹیر', icon: Compass },
            { key: 'turkeys', labelEn: 'Turkeys', labelUr: 'ٹرکی', icon: Award },
          ].map(item => {
            const Icon = item.icon;
            const isSelected = filters.category === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  updateFilter('category', item.key);
                  setCurrentPage(1);
                }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all active:scale-95 ${
                  isSelected
                    ? 'bg-[#1b4332] text-white shadow-sm ring-1 ring-[#1b4332]'
                    : 'bg-white text-stone-700 hover:text-stone-900 border border-stone-200/90 hover:border-stone-300 hover:bg-stone-50'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-amber-300' : 'text-stone-400'}`} />
                <span>{language === 'ur' ? item.labelUr : item.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Filter Chips */}
      {activeFilterPills.length > 0 && (
        <div className="mb-6 flex items-center gap-2 flex-wrap">
          <span className="text-xs text-stone-500 font-medium">
            {language === 'ur' ? 'لاگو فلٹرز:' : 'Active filters:'}
          </span>
          {activeFilterPills.map(pill => (
            <span
              key={pill.key}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-900 border border-emerald-200 rounded-lg text-xs font-medium"
            >
              <span>{pill.label}</span>
              <button
                onClick={pill.remove}
                className="hover:text-red-600"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
          <button
            onClick={resetFilters}
            className="text-xs font-semibold text-stone-600 hover:text-stone-900 underline flex items-center gap-1 ml-2 rtl:ml-0 rtl:mr-2"
          >
            <RotateCcw className="w-3 h-3" />
            <span>{t.clearFilters}</span>
          </button>
        </div>
      )}

      {/* Main Content Layout (Sidebar + Listings Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* DESKTOP FILTER SIDEBAR (3 cols) */}
        <aside className="hidden md:block md:col-span-3 bg-white rounded-2xl p-5 border border-stone-200/90 shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-stone-100">
            <div className="flex items-center gap-2 text-stone-900 font-bold text-sm">
              <Filter className="w-4 h-4 text-emerald-800" />
              <span>{t.filterBy}</span>
            </div>
            {activeFilterPills.length > 0 && (
              <button
                onClick={resetFilters}
                className="text-xs text-stone-500 hover:text-stone-900 underline"
              >
                {t.clearFilters}
              </button>
            )}
          </div>

          {/* Category / Species Filter */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-stone-800 block">
              {language === 'ur' ? 'پرندے کی قسم' : 'Species / Category'}
            </label>
            <div className="space-y-1 text-xs">
              {[
                { key: 'all', label: t.allCategories },
                { key: 'aseel', label: language === 'ur' ? 'اصیل مرغا' : 'Aseel Roosters' },
                { key: 'hens', label: language === 'ur' ? 'دیسی مرغیاں' : 'Desi Hens & Layers' },
                { key: 'parrots', label: language === 'ur' ? 'طوطے اور لَو برڈز' : 'Parrots & Lovebirds' },
                { key: 'pigeons', label: language === 'ur' ? 'کبوتر اور لکا' : 'Fancy Pigeons' },
                { key: 'chicks', label: language === 'ur' ? 'چوزے' : 'Chicks' },
                { key: 'ducks', label: language === 'ur' ? 'بطخیں' : 'Ducks' },
                { key: 'quails', label: language === 'ur' ? 'بٹیر' : 'Quails' },
              ].map(cat => (
                <button
                  key={cat.key}
                  onClick={() => updateFilter('category', cat.key)}
                  className={`w-full text-left rtl:text-right px-2.5 py-1.5 rounded-lg transition-colors ${
                    filters.category === cat.key
                      ? 'bg-emerald-800 text-white font-semibold'
                      : 'text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* City Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-stone-800 block">{t.city}</label>
            <select
              value={filters.city}
              onChange={e => updateFilter('city', e.target.value)}
              className="w-full p-2 bg-stone-50 border border-stone-300 rounded-xl text-xs text-stone-900"
            >
              {CITIES.map(c => (
                <option key={c} value={c === 'All Pakistan' ? 'all' : c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range Presets */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-stone-800 block">{t.priceRange}</label>
            <div className="grid grid-cols-2 gap-1.5 text-[11px]">
              <button
                onClick={() => updateFilter('maxPrice', 10000)}
                className={`py-1.5 px-2 rounded-lg border text-center transition-colors ${
                  filters.maxPrice === 10000
                    ? 'border-emerald-700 bg-emerald-50 text-emerald-900 font-bold'
                    : 'border-stone-200 text-stone-700 hover:bg-stone-50'
                }`}
              >
                ≤ 10k
              </button>
              <button
                onClick={() => updateFilter('maxPrice', 25000)}
                className={`py-1.5 px-2 rounded-lg border text-center transition-colors ${
                  filters.maxPrice === 25000
                    ? 'border-emerald-700 bg-emerald-50 text-emerald-900 font-bold'
                    : 'border-stone-200 text-stone-700 hover:bg-stone-50'
                }`}
              >
                ≤ 25k
              </button>
              <button
                onClick={() => updateFilter('maxPrice', 50000)}
                className={`py-1.5 px-2 rounded-lg border text-center transition-colors ${
                  filters.maxPrice === 50000
                    ? 'border-emerald-700 bg-emerald-50 text-emerald-900 font-bold'
                    : 'border-stone-200 text-stone-700 hover:bg-stone-50'
                }`}
              >
                ≤ 50k
              </button>
              <button
                onClick={() => updateFilter('maxPrice', undefined)}
                className="py-1.5 px-2 rounded-lg border border-stone-200 text-stone-500 hover:bg-stone-50 text-center"
              >
                Any
              </button>
            </div>
          </div>

          {/* Sex / Gender Filter */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-stone-800 block">{t.sex}</label>
            <select
              value={filters.sex}
              onChange={e => updateFilter('sex', e.target.value)}
              className="w-full p-2 bg-stone-50 border border-stone-300 rounded-xl text-xs text-stone-900"
            >
              <option value="all">{t.allSexes}</option>
              <option value="male">{t.male}</option>
              <option value="female">{t.female}</option>
              <option value="pair">{t.pair}</option>
              <option value="chick">{t.chick}</option>
            </select>
          </div>

          {/* Verified Breeders Toggle */}
          <label className="flex items-center gap-2 p-3 rounded-xl border border-stone-200 bg-stone-50 cursor-pointer text-xs text-stone-800">
            <input
              type="checkbox"
              checked={filters.verifiedOnly}
              onChange={e => updateFilter('verifiedOnly', e.target.checked)}
              className="rounded text-emerald-800 focus:ring-emerald-700 w-4 h-4"
            />
            <div className="flex items-center gap-1 font-semibold text-emerald-900">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
              <span>{t.verifiedSellers}</span>
            </div>
          </label>

          {/* Sort By */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-stone-800 block">{t.sortBy}</label>
            <select
              value={filters.sort}
              onChange={e => updateFilter('sort', e.target.value)}
              className="w-full p-2 bg-stone-50 border border-stone-300 rounded-xl text-xs text-stone-900"
            >
              <option value="relevant">{t.sortRelevant}</option>
              <option value="newest">{t.sortNewest}</option>
              <option value="price_asc">{t.sortPriceLow}</option>
              <option value="price_desc">{t.sortPriceHigh}</option>
            </select>
          </div>

        </aside>

        {/* LISTINGS RESULT GRID (9 cols) */}
        <main className="md:col-span-9">
          
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(n => (
                <div key={n} className="bg-white rounded-2xl h-80 animate-pulse border border-stone-200" />
              ))}
            </div>
          ) : listings.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 max-w-lg mx-auto">
              <Layers className="w-12 h-12 text-stone-400 mx-auto mb-3" />
              <h3 className="text-base font-bold text-stone-900 mb-1">
                {t.noListingsFound}
              </h3>
              <p className="text-xs text-stone-500 mb-6">
                {t.tryDifferentSearch}
              </p>
              <button
                onClick={resetFilters}
                className="px-5 py-2.5 bg-[#1b4332] text-white rounded-xl text-xs font-bold hover:bg-[#2d6a4f]"
              >
                {t.clearFilters}
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {listings.map(item => (
                  <ListingCard key={item.id} listing={item} />
                ))}
              </div>

              {/* Pagination Bar */}
              {totalPages > 1 && (
                <div className="mt-8 flex items-center justify-center gap-3">
                  <button
                    disabled={currentPage <= 1}
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    className="p-2 rounded-lg border border-stone-300 disabled:opacity-30 hover:bg-stone-100"
                  >
                    <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                  </button>
                  <span className="text-xs font-medium text-stone-700">
                    {currentPage} / {totalPages}
                  </span>
                  <button
                    disabled={currentPage >= totalPages}
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    className="p-2 rounded-lg border border-stone-300 disabled:opacity-30 hover:bg-stone-100"
                  >
                    <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                  </button>
                </div>
              )}
            </>
          )}

        </main>

      </div>

      {/* MOBILE FILTER DRAWER */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end">
          <div className="bg-white w-80 h-full p-6 overflow-y-auto space-y-6">
            <div className="flex justify-between items-center pb-3 border-b border-stone-200">
              <span className="font-bold text-sm text-stone-900">{t.filterBy}</span>
              <button onClick={() => setMobileFilterOpen(false)}>
                <X className="w-5 h-5 text-stone-500" />
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-stone-800">{t.city}</label>
              <select
                value={filters.city}
                onChange={e => updateFilter('city', e.target.value)}
                className="w-full p-2 bg-stone-50 border border-stone-300 rounded-xl text-xs text-stone-900"
              >
                {CITIES.map(c => (
                  <option key={c} value={c === 'All Pakistan' ? 'all' : c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-stone-800">{t.sex}</label>
              <select
                value={filters.sex}
                onChange={e => updateFilter('sex', e.target.value)}
                className="w-full p-2 bg-stone-50 border border-stone-300 rounded-xl text-xs text-stone-900"
              >
                <option value="all">{t.allSexes}</option>
                <option value="male">{t.male}</option>
                <option value="female">{t.female}</option>
                <option value="pair">{t.pair}</option>
              </select>
            </div>

            <button
              onClick={() => setMobileFilterOpen(false)}
              className="w-full py-2.5 bg-[#1b4332] text-white rounded-xl text-xs font-bold"
            >
              {language === 'ur' ? 'نتائج دیکھیں' : 'Apply & View Results'}
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
