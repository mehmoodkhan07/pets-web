/**
 * Header Component
 * Strict 3-Zone Contract: Brand wordmark — Navigation links — Primary actions & persona switch
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext.tsx';
import { PWAInstallButton } from './PWAInstallButton.tsx';
import {
  Bird,
  Mic,
  Heart,
  PlusCircle,
  ShieldCheck,
  User,
  Volume2,
  ChevronDown,
  Sparkles,
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    t,
    language,
    setLanguage,
    currentUser,
    isAdmin,
    activeView,
    setActiveView,
    favoriteIds,
    switchRole,
    setVoiceModalOpen,
    setShowAuthModal,
    speakText,
    isSpeaking,
    stopSpeaking,
  } = useApp();

  const [roleMenuOpen, setRoleMenuOpen] = useState(false);

  const handleAudioGuide = () => {
    if (isSpeaking) {
      stopSpeaking();
    } else {
      const guideText =
        language === 'ur'
          ? 'اصیل بازار میں خوش آمدید۔ یہاں آپ اصیل مرغے، طوطے، کبوتر اور پولٹری تلاش کر سکتے ہیں۔ مائیکروفون دبا کر اپنی آواز میں بھی تلاش کر سکتے ہیں۔'
          : 'Welcome to AseelBazaar. Discover purebred Aseel roosters, parrots, pigeons, and poultry. Tap the microphone anytime for AI voice search.';
      speakText(guideText);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#fdfbf7]/95 backdrop-blur-md border-b border-stone-200/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 md:gap-8">
        
        {/* ZONE 1: BRAND WORDMARK */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setActiveView('home')}
            className="flex items-center gap-2.5 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded-lg p-1"
          >
            <div className="w-9 h-9 rounded-xl bg-[#1b4332] text-amber-400 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <Bird className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg sm:text-xl font-bold tracking-tight text-[#1b4332] block leading-none">
                {language === 'ur' ? 'اصیل بازار' : 'AseelBazaar'}
              </span>
              <span className="text-[10px] text-stone-500 hidden sm:block mt-0.5 tracking-wider uppercase font-medium">
                {language === 'ur' ? 'مرغیاں اور پرندے' : 'Poultry & Birds'}
              </span>
            </div>
          </button>
        </div>

        {/* ZONE 2: NAVIGATION LINKS (Single-line, unboxed, clean typography) */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-700">
          <button
            onClick={() => setActiveView('home')}
            className={`whitespace-nowrap hover:text-emerald-800 transition-colors py-1 ${
              activeView === 'home' ? 'text-emerald-800 font-semibold border-b-2 border-emerald-800' : ''
            }`}
          >
            {language === 'ur' ? 'مرکزی صفحہ' : 'Home'}
          </button>
          <button
            onClick={() => setActiveView('search')}
            className={`whitespace-nowrap hover:text-emerald-800 transition-colors py-1 ${
              activeView === 'search' ? 'text-emerald-800 font-semibold border-b-2 border-emerald-800' : ''
            }`}
          >
            {language === 'ur' ? 'تمام پرندے' : 'Browse Birds'}
          </button>
          <button
            onClick={() => setActiveView('favorites')}
            className={`whitespace-nowrap hover:text-emerald-800 transition-colors py-1 flex items-center gap-1.5 ${
              activeView === 'favorites' ? 'text-emerald-800 font-semibold border-b-2 border-emerald-800' : ''
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${favoriteIds.length > 0 ? 'fill-rose-600 text-rose-600' : ''}`} />
            <span>{language === 'ur' ? 'پسندیدہ' : 'Saved'}</span>
            {favoriteIds.length > 0 && (
              <span className="text-[10px] font-mono bg-rose-100 text-rose-700 px-1.5 py-0.2 rounded-full font-bold">
                {favoriteIds.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveView('seller_dashboard')}
            className={`whitespace-nowrap hover:text-emerald-800 transition-colors py-1 ${
              activeView === 'seller_dashboard' ? 'text-emerald-800 font-semibold border-b-2 border-emerald-800' : ''
            }`}
          >
            {language === 'ur' ? 'سیلر ڈیش بورڈ' : 'Seller Center'}
          </button>
          {isAdmin && (
            <button
              onClick={() => setActiveView('admin')}
              className={`whitespace-nowrap text-amber-700 hover:text-amber-900 transition-colors py-1 flex items-center gap-1 ${
                activeView === 'admin' ? 'font-semibold border-b-2 border-amber-700' : ''
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{language === 'ur' ? 'ایڈمن پینل' : 'Admin'}</span>
            </button>
          )}
        </nav>

        {/* ZONE 3: ACTIONS, VOICE MIC, LANGUAGE TOGGLE & PERSONA SWITCHER */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          
          {/* Audio Guidance button (Literacy-friendly UX) */}
          <button
            onClick={handleAudioGuide}
            title={t.audioGuide}
            className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
              isSpeaking
                ? 'bg-amber-100 text-amber-800 ring-2 ring-amber-500 animate-pulse'
                : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
            }`}
          >
            <Volume2 className="w-4 h-4" />
          </button>

          {/* Voice Search floating action trigger */}
          <button
            onClick={() => setVoiceModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 hover:bg-emerald-100 font-medium text-xs transition-colors border border-emerald-200/60"
            title={t.voiceSearchPrompt}
          >
            <Mic className="w-3.5 h-3.5 text-emerald-700 animate-pulse" />
            <span className="hidden sm:inline">{language === 'ur' ? 'آواز سے تلاش' : 'Voice Search'}</span>
          </button>

          {/* Wishlist button with live counter */}
          <button
            onClick={() => setActiveView('favorites')}
            className={`relative w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
              activeView === 'favorites' ? 'bg-rose-50 text-rose-600' : 'text-stone-600 hover:bg-stone-100'
            }`}
            title={language === 'ur' ? 'پسندیدہ پرندے (وش لسٹ)' : 'Saved birds wishlist'}
          >
            <Heart className={`w-4 h-4 ${favoriteIds.length > 0 ? 'fill-rose-600 text-rose-600' : ''}`} />
            {favoriteIds.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-600 text-white rounded-full text-[10px] font-bold flex items-center justify-center animate-in zoom-in">
                {favoriteIds.length}
              </span>
            )}
          </button>

          {/* Language Switcher Button (Urdu / English) */}
          <button
            onClick={() => setLanguage(language === 'ur' ? 'en' : 'ur')}
            className="px-2.5 py-1 text-xs font-semibold rounded-md border border-stone-300 text-stone-700 hover:border-emerald-700 hover:text-emerald-800 transition-colors"
            title="Switch Language"
          >
            {language === 'ur' ? 'English' : 'اردو'}
          </button>

          {/* PWA Install Button */}
          <PWAInstallButton />

          {/* Post Listing CTA Button */}
          <button
            onClick={() => setActiveView('create_listing')}
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#1b4332] rounded-lg hover:bg-[#2d6a4f] transition-all shadow-sm active:scale-95 whitespace-nowrap"
          >
            <PlusCircle className="w-3.5 h-3.5 text-amber-400" />
            <span>{t.sellBirds}</span>
          </button>

          {/* Persona Switcher Dropdown (Seamless Testing of Buyer / Seller / Admin) */}
          <div className="relative">
            <button
              onClick={() => setRoleMenuOpen(!roleMenuOpen)}
              className="flex items-center gap-1.5 p-1.5 rounded-lg border border-stone-200 hover:bg-stone-100 transition-colors text-xs text-stone-700"
              title={t.switchRole}
            >
              <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-[10px]">
                {currentUser?.isAdmin ? 'A' : currentUser?.preferredMode === 'seller' ? 'S' : 'B'}
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-stone-400" />
            </button>

            {roleMenuOpen && (
              <div className="absolute right-0 rtl:left-0 rtl:right-auto mt-2 w-52 bg-white rounded-xl shadow-xl border border-stone-200 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-100">
                <div className="px-3 py-1.5 border-b border-stone-100">
                  <div className="text-xs font-semibold text-stone-900 truncate">{currentUser?.fullName}</div>
                  <div className="text-[11px] text-stone-500">
                    {currentUser?.isAdmin ? 'Administrator' : currentUser?.preferredMode === 'seller' ? 'Verified Breeder' : 'Customer'}
                  </div>
                </div>

                <div className="py-1">
                  <div className="px-3 py-1 text-[10px] font-bold text-stone-400 uppercase tracking-wider">
                    {language === 'ur' ? 'موڈ منتخب کریں' : 'Switch Persona'}
                  </div>
                  <button
                    onClick={() => {
                      switchRole('buyer');
                      setRoleMenuOpen(false);
                    }}
                    className="w-full text-left rtl:text-right px-3 py-1.5 text-xs text-stone-700 hover:bg-stone-50 flex items-center justify-between"
                  >
                    <span>{t.buyerMode}</span>
                    {!currentUser?.isAdmin && currentUser?.preferredMode === 'buyer' && (
                      <span className="text-[10px] text-emerald-700 font-bold">✓ Active</span>
                    )}
                  </button>
                  <button
                    onClick={() => {
                      switchRole('seller');
                      setRoleMenuOpen(false);
                    }}
                    className="w-full text-left rtl:text-right px-3 py-1.5 text-xs text-stone-700 hover:bg-stone-50 flex items-center justify-between"
                  >
                    <span>{t.sellerMode}</span>
                    {currentUser?.preferredMode === 'seller' && (
                      <span className="text-[10px] text-emerald-700 font-bold">✓ Active</span>
                    )}
                  </button>
                  <button
                    onClick={() => {
                      switchRole('admin');
                      setRoleMenuOpen(false);
                    }}
                    className="w-full text-left rtl:text-right px-3 py-1.5 text-xs text-amber-700 hover:bg-amber-50 flex items-center justify-between font-medium"
                  >
                    <span>{t.adminMode}</span>
                    {currentUser?.isAdmin && (
                      <span className="text-[10px] text-amber-800 font-bold">✓ Active</span>
                    )}
                  </button>
                </div>

                <div className="border-t border-stone-100 pt-1">
                  <button
                    onClick={() => {
                      setRoleMenuOpen(false);
                      setShowAuthModal(true);
                    }}
                    className="w-full text-left rtl:text-right px-3 py-1.5 text-xs text-stone-600 hover:bg-stone-50"
                  >
                    {t.loginRegister} (Phone OTP)
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};
