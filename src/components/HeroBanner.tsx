/**
 * HeroBanner Component
 * Nature-inspired aesthetic, high-impact search with voice AI trigger, species shortcuts, and proof row
 */

import React from 'react';
import { useApp } from '../context/AppContext.tsx';
import {
  Search,
  Mic,
  Crown,
  Egg,
  Feather,
  Bird,
  Sparkles,
  Waves,
  Compass,
  Award,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';

export const HeroBanner: React.FC = () => {
  const {
    t,
    language,
    filters,
    updateFilter,
    setActiveView,
    setVoiceModalOpen,
  } = useApp();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveView('search');
  };

  const handleCategoryClick = (canonicalKey: string) => {
    updateFilter('category', canonicalKey);
    setActiveView('search');
  };

  const speciesShortcuts = [
    { key: 'aseel', labelEn: 'Aseel Murgha', labelUr: 'اصیل مرغا', icon: Crown },
    { key: 'parrots', labelEn: 'Parrots', labelUr: 'طوطے', icon: Feather },
    { key: 'pigeons', labelEn: 'Pigeons', labelUr: 'کبوتر', icon: Bird },
    { key: 'hens', labelEn: 'Desi Hens', labelUr: 'دیسی مرغیاں', icon: Egg },
    { key: 'chicks', labelEn: 'Chicks', labelUr: 'چوزے', icon: Sparkles },
    { key: 'ducks', labelEn: 'Ducks', labelUr: 'بطخیں', icon: Waves },
    { key: 'quails', labelEn: 'Quails', labelUr: 'بٹیر', icon: Compass },
    { key: 'turkeys', labelEn: 'Turkeys', labelUr: 'ٹرکی', icon: Award },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#1b4332] to-[#143225] text-white pt-8 sm:pt-14 pb-12 sm:pb-16 px-4 sm:px-6">
      
      {/* Background Decorative Ambient Radial Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(217,119,6,0.15),transparent_50%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Main Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Text & Search Zone (7 Cols) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left rtl:lg:text-right">
            
            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs text-amber-300 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>
                {language === 'ur'
                  ? 'پاکستان کی مستند اور محفوظ پرندوں کی مارکیٹ'
                  : 'Verified Breeders · Direct Contact · Zero Commission'}
              </span>
            </div>

            {/* Display Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#fdfbf7]">
              {language === 'ur' ? (
                <>اصیل مرغے، کبوتر اور نایاب پرندے <span className="text-amber-400">بآسانی خریدیں اور بیچیں</span></>
              ) : (
                <>Buy & Sell Purebred Poultry, <span className="text-amber-400">Aseel Roosters & Exotic Birds</span></>
              )}
            </h1>

            <p className="text-xs sm:text-sm text-stone-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {language === 'ur'
                ? 'میانوالی، سندھی، جاوا اصیل، فینسی کبوتر، طوطے اور دیسی مرغیوں کے ہزاروں مصدقہ اشتہارات۔ اپنی آواز میں آسانی سے تلاش کریں۔'
                : 'Connect with verified breeders across Pakistan. Inspect lineage, vaccination history, and trade directly with trust.'}
            </p>

            {/* Search Input with Prominent AI Voice Microphone */}
            <form
              onSubmit={handleSearchSubmit}
              className="relative max-w-xl mx-auto lg:mx-0 flex items-center bg-white rounded-2xl p-1.5 shadow-xl border border-stone-200"
            >
              <div className="pl-3.5 rtl:pl-0 rtl:pr-3.5 text-stone-400">
                <Search className="w-5 h-5 text-stone-500" />
              </div>

              <input
                type="text"
                value={filters.search}
                onChange={e => updateFilter('search', e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full px-3 py-2 text-xs sm:text-sm text-stone-900 bg-transparent placeholder:text-stone-400 focus:outline-none"
              />

              {/* Prominent Voice Mic Button */}
              <button
                type="button"
                onClick={() => setVoiceModalOpen(true)}
                className="p-2 sm:px-3 sm:py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-stone-950 flex items-center gap-1.5 font-bold text-xs transition-colors shrink-0 shadow-xs"
                title={t.voiceSearchPrompt}
              >
                <Mic className="w-4 h-4 text-stone-950 animate-pulse" />
                <span className="hidden sm:inline">
                  {language === 'ur' ? 'آواز سے تلاش' : 'Voice AI'}
                </span>
              </button>

              <button
                type="submit"
                className="ml-1.5 rtl:ml-0 rtl:mr-1.5 px-4 py-2.5 rounded-xl bg-[#1b4332] text-white hover:bg-[#2d6a4f] font-semibold text-xs transition-colors shrink-0"
              >
                {language === 'ur' ? 'تلاش' : 'Search'}
              </button>
            </form>

            {/* Quick Keyword Suggestions */}
            <div className="flex items-center gap-2 text-xs text-stone-300 justify-center lg:justify-start flex-wrap">
              <span className="text-stone-400 font-medium">
                {language === 'ur' ? 'مشہور سرچز:' : 'Popular:'}
              </span>
              {['Mianwali Aseel', 'Sindhi Rooster', 'Lakka Pigeon', 'Ringneck Parrot', 'Golden Misri'].map(kw => (
                <button
                  key={kw}
                  type="button"
                  onClick={() => {
                    updateFilter('search', kw);
                    setActiveView('search');
                  }}
                  className="hover:text-amber-300 underline underline-offset-2 decoration-stone-500 hover:decoration-amber-300 text-xs transition-colors"
                >
                  {kw}
                </button>
              ))}
            </div>

          </div>

          {/* Right Showcase Photo Card (5 Cols) */}
          <div className="lg:col-span-5 hidden lg:block">
            <div className="relative rounded-3xl overflow-hidden border-4 border-white/10 shadow-2xl aspect-4/3 group">
              <img
                src="/src/assets/images/hero_aseel_rooster_1791697544720.jpg"
                alt="Majestic Purebred Aseel Rooster"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5">
                <span className="text-xs font-semibold text-amber-300 uppercase tracking-wider">
                  {language === 'ur' ? 'اصیل نسلِ خاص' : 'Featured Heritage Breed'}
                </span>
                <h3 className="text-base font-bold text-white leading-tight">
                  {language === 'ur' ? 'میانوالی و سندھی اصیل مرغے' : 'Pure Mianwali & Sindhi Aseel Bloodlines'}
                </h3>
                <p className="text-[11px] text-stone-300 mt-0.5">
                  {language === 'ur' ? 'معائنہ شدہ بریڈرز اور تصدیق شدہ ویکسین ریکارڈ' : 'Inspected breeders · Verified health records'}
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Species Category Shortcuts Bar */}
        <div className="mt-10 pt-6 border-t border-white/10">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-300/90 mb-3 text-center lg:text-left rtl:lg:text-right">
            {t.browseBySpecies}
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 sm:gap-3">
            {speciesShortcuts.map(cat => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => handleCategoryClick(cat.key)}
                  className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-xs border border-white/10 hover:border-amber-400 transition-all text-center group active:scale-95"
                >
                  <div className="w-9 h-9 rounded-xl bg-amber-400/20 text-amber-300 group-hover:scale-110 transition-transform flex items-center justify-center mb-1.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-semibold text-stone-100 leading-tight">
                    {language === 'ur' ? cat.labelUr : cat.labelEn}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* Full-width KPI Trust Strip Below Hero Split */}
      <div className="max-w-6xl mx-auto mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/10 text-center">
        <div>
          <div className="text-lg sm:text-xl font-bold font-mono text-amber-400">100%</div>
          <div className="text-[11px] text-stone-300 font-medium">{language === 'ur' ? 'تصدیق شدہ بریڈرز' : 'Verified Sellers'}</div>
        </div>
        <div>
          <div className="text-lg sm:text-xl font-bold font-mono text-amber-400">0%</div>
          <div className="text-[11px] text-stone-300 font-medium">{language === 'ur' ? 'صفر کمیشن فیس' : 'Direct Breeder Deals'}</div>
        </div>
        <div>
          <div className="text-lg sm:text-xl font-bold font-mono text-amber-400">4–5</div>
          <div className="text-[11px] text-stone-300 font-medium">{language === 'ur' ? 'لازمی تصاویر فی اشتہار' : 'Inspected Photos'}</div>
        </div>
        <div>
          <div className="text-lg sm:text-xl font-bold font-mono text-amber-400">AI</div>
          <div className="text-[11px] text-stone-300 font-medium">{language === 'ur' ? 'اردو وائس سرچ' : 'Bilingual Voice Search'}</div>
        </div>
      </div>

    </section>
  );
};
