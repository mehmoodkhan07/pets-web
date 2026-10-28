/**
 * WelcomeModal Component
 * First-launch welcome sheet with language choice (English / اردو) and mode explanation (Buyer / Seller)
 */

import React from 'react';
import { useApp } from '../context/AppContext.tsx';
import { Bird, ShieldCheck, ShoppingBag, Store, Volume2 } from 'lucide-react';

export const WelcomeModal: React.FC = () => {
  const {
    t,
    language,
    setLanguage,
    showWelcomeModal,
    setShowWelcomeModal,
    switchRole,
    speakText,
  } = useApp();

  if (!showWelcomeModal) return null;

  const handleStart = (mode: 'buyer' | 'seller') => {
    localStorage.setItem('aseelbazaar_onboarded', 'true');
    setShowWelcomeModal(false);
    switchRole(mode);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4 animate-in fade-in">
      <div className="bg-[#fdfbf7] rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-stone-200 text-center relative overflow-hidden">
        
        {/* Brand Icon */}
        <div className="w-16 h-16 rounded-3xl bg-[#1b4332] text-amber-400 mx-auto flex items-center justify-center shadow-md mb-4">
          <Bird className="w-9 h-9" />
        </div>

        {/* Title & Tagline */}
        <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 tracking-tight">
          {language === 'ur' ? 'اصیل بازار میں خوش آمدید' : 'Welcome to AseelBazaar'}
        </h2>

        <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
          {language === 'ur'
            ? 'پاکستان بھر سے اصیل مرغوں، کبوتروں، طوطوں اور پولٹری کی سب سے آسان و محفوظ مارکیٹ۔'
            : 'Pakistan\'s dedicated marketplace for purebred Aseel roosters, fancy pigeons, parrots, and poultry.'}
        </p>

        {/* Language Selection Toggle */}
        <div className="mt-6 p-1.5 bg-stone-100 rounded-2xl flex items-center gap-1 border border-stone-200">
          <button
            onClick={() => setLanguage('ur')}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
              language === 'ur'
                ? 'bg-emerald-800 text-white shadow-xs'
                : 'text-stone-700 hover:text-stone-900'
            }`}
          >
            اردو (Urdu)
          </button>
          <button
            onClick={() => setLanguage('en')}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
              language === 'en'
                ? 'bg-emerald-800 text-white shadow-xs'
                : 'text-stone-700 hover:text-stone-900'
            }`}
          >
            English
          </button>
        </div>

        {/* Mode Selection Cards */}
        <div className="mt-5 space-y-2.5 text-left rtl:text-right">
          <div className="text-[11px] font-bold text-stone-400 uppercase tracking-wider text-center">
            {t.chooseMode}
          </div>

          <button
            onClick={() => handleStart('buyer')}
            className="w-full p-3.5 bg-white hover:bg-emerald-50/50 border border-stone-200 hover:border-emerald-700 rounded-2xl flex items-center gap-3 transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-xs text-stone-900">{t.buyerMode}</div>
              <div className="text-[11px] text-stone-500">
                {language === 'ur' ? 'اشتہارات دیکھیں، قیمتوں کا موازنہ کریں اور فارمرز سے رابطہ کریں۔' : 'Browse verified birds, save favorites, and contact breeders directly.'}
              </div>
            </div>
          </button>

          <button
            onClick={() => handleStart('seller')}
            className="w-full p-3.5 bg-white hover:bg-emerald-50/50 border border-stone-200 hover:border-emerald-700 rounded-2xl flex items-center gap-3 transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-xs text-stone-900">{t.sellerMode}</div>
              <div className="text-[11px] text-stone-500">
                {language === 'ur' ? 'اپنے فارم کا اندراج کروائیں اور مصدقہ خریداروں کو پرندے بیچیں۔' : 'Apply for verification and sell poultry across Pakistan.'}
              </div>
            </div>
          </button>
        </div>

        {/* Spoken Guidance trigger */}
        <div className="mt-5 flex items-center justify-center gap-2">
          <button
            onClick={() => {
              const text =
                language === 'ur'
                  ? 'اصیل بازار میں خوش آمدید۔ آپ خریدار یا بیچنے والے کے طور پر داخل ہو سکتے ہیں۔'
                  : 'Welcome to AseelBazaar. Choose Buyer or Seller mode to get started.';
              speakText(text);
            }}
            className="text-[11px] text-stone-500 hover:text-stone-800 flex items-center gap-1 underline"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>{t.audioGuide}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
