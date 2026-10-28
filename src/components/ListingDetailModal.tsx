/**
 * ListingDetailModal Component
 * Complete bird inspection view with 4-5 photo gallery, breeder verified profile, WhatsApp & Phone actions
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext.tsx';
import {
  X,
  Heart,
  Share2,
  ShieldCheck,
  MapPin,
  Calendar,
  Check,
  MessageCircle,
  MessageSquare,
  Phone,
  AlertTriangle,
  Store,
  Send,
  Sparkles,
} from 'lucide-react';
import { SellerChatModal } from './SellerChatModal.tsx';

export const ListingDetailModal: React.FC = () => {
  const {
    t,
    language,
    selectedListing,
    setSelectedListing,
    setSelectedSellerStore,
    toggleFavorite,
    isFavorite,
    speakText,
  } = useApp();

  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [showInquiryForm, setShowInquiryForm] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false);
  const [buyerName, setBuyerName] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [inquiryMsg, setInquiryMsg] = useState('');
  const [inquirySuccess, setInquirySuccess] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportReason, setReportReason] = useState('Price or health question');
  const [reportSuccess, setReportSuccess] = useState(false);

  if (!selectedListing) return null;

  const saved = isFavorite(selectedListing.id);
  const displayTitle =
    language === 'ur' && selectedListing.titleUr
      ? selectedListing.titleUr
      : selectedListing.title;

  const photos =
    selectedListing.images && selectedListing.images.length > 0
      ? selectedListing.images
      : ['/src/assets/images/hero_aseel_rooster_1791697544720.jpg'];

  const formatPrice = (pkr: number) => 'Rs ' + pkr.toLocaleString('en-US');

  // WhatsApp Click
  const handleWhatsApp = () => {
    const phone = selectedListing.sellerPhone || '923000000000';
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    const text = encodeURIComponent(
      `Hello! I am inquiring about your listing "${selectedListing.title}" on AseelBazaar (Price: Rs ${selectedListing.priceMinorUnits}). Is it still available?`
    );
    window.open(`https://wa.me/${cleanPhone}?text=${text}`, '_blank');
  };

  // Submit In-App Inquiry
  const handleSendInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerPhone) return;

    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          listingId: selectedListing.id,
          buyerName: buyerName || 'Interested Buyer',
          buyerPhone,
          message: inquiryMsg,
        }),
      });
      setInquirySuccess(true);
      setTimeout(() => {
        setInquirySuccess(false);
        setShowInquiryForm(false);
      }, 2500);
    } catch (err) {
      console.error(err);
    }
  };

  // Submit Report
  const handleReport = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetType: 'listing',
          targetId: selectedListing.id,
          reason: reportReason,
          details: 'User report on ' + selectedListing.title,
        }),
      });
      setReportSuccess(true);
      setTimeout(() => {
        setReportSuccess(false);
        setReportModalOpen(false);
      }, 2000);
    } catch (err) {
      console.error(err);
    }
  };

  // Audio explanation
  const handleSpeakDetails = () => {
    const text =
      language === 'ur'
        ? `${displayTitle}۔ قیمت ${selectedListing.priceMinorUnits} روپے۔ مقام ${selectedListing.city}۔ نسل ${selectedListing.breed}۔`
        : `${selectedListing.title}. Asking price ${selectedListing.priceMinorUnits} rupees in ${selectedListing.city}. Breed is ${selectedListing.breed}.`;
    speakText(text);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4">
      <div className="bg-[#fcfaf7] rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-stone-200 relative animate-in fade-in zoom-in-95 duration-200">
        
        {/* Top Control Bar */}
        <div className="sticky top-0 z-20 bg-[#fcfaf7]/95 backdrop-blur-md px-6 py-4 border-b border-stone-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">
              {selectedListing.breed}
            </span>
            <span className="text-stone-300">·</span>
            <span className="text-xs text-stone-500">{selectedListing.city}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSpeakDetails}
              className="p-2 text-stone-600 hover:text-stone-900 rounded-full hover:bg-stone-200/60"
              title={t.audioGuide}
            >
              <Sparkles className="w-5 h-5 text-amber-600" />
            </button>
            <button
              onClick={() => toggleFavorite(selectedListing.id)}
              className="p-2 text-stone-600 hover:text-red-600 rounded-full hover:bg-stone-200/60"
              title={saved ? 'Remove favorite' : 'Save'}
            >
              <Heart className={`w-5 h-5 ${saved ? 'fill-red-600 text-red-600' : ''}`} />
            </button>
            <button
              onClick={() => setSelectedListing(null)}
              className="p-2 text-stone-500 hover:text-stone-900 rounded-full hover:bg-stone-200/60"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: 4-5 PHOTO GALLERY (7 Cols) */}
          <div className="md:col-span-7 flex flex-col gap-4">
            
            {/* Main Stage Image */}
            <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 shadow-xs">
              <img
                src={photos[activePhotoIndex]}
                alt={displayTitle}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-xs text-white text-xs px-2.5 py-1 rounded-md font-mono">
                {activePhotoIndex + 1} / {photos.length}
              </div>
            </div>

            {/* Thumbnail Row (Strict 4-5 photos preview) */}
            <div className="grid grid-cols-5 gap-2">
              {photos.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActivePhotoIndex(idx)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                    activePhotoIndex === idx
                      ? 'border-emerald-700 ring-2 ring-emerald-700/20 scale-95'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`Photo ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Pedigree & Description Section */}
            <div className="mt-4 pt-4 border-t border-stone-200">
              <h4 className="text-sm font-bold text-stone-900 mb-2">
                {language === 'ur' ? 'پرندے کی تفصیلی معلومات' : 'Breeder Notes & Description'}
              </h4>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed whitespace-pre-line">
                {selectedListing.description}
              </p>
            </div>

          </div>

          {/* RIGHT COLUMN: PURCHASE & BREEDER INFORMATION MODULE (5 Cols) */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div className="space-y-5">
              
              {/* Title & Price Header */}
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-stone-900 leading-snug">
                  {displayTitle}
                </h2>
                
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-2xl sm:text-3xl font-extrabold text-[#1b4332] font-mono tabular-nums">
                    {formatPrice(selectedListing.priceMinorUnits)}
                  </span>
                  {selectedListing.negotiable && (
                    <span className="text-xs font-semibold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">
                      {t.negotiable}
                    </span>
                  )}
                </div>
              </div>

              {/* Quick Spec Table */}
              <div className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs space-y-2.5 text-xs">
                <div className="flex justify-between py-1 border-b border-stone-100">
                  <span className="text-stone-500">{t.breed}</span>
                  <span className="font-semibold text-stone-900">{selectedListing.breed}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-stone-100">
                  <span className="text-stone-500">{t.sex}</span>
                  <span className="font-semibold text-stone-900 capitalize">{selectedListing.sex}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-stone-100">
                  <span className="text-stone-500">{language === 'ur' ? 'عمر' : 'Age'}</span>
                  <span className="font-semibold text-stone-900">{selectedListing.ageText || 'Adult'}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-stone-100">
                  <span className="text-stone-500">{language === 'ur' ? 'صحت و ویکسینیشن' : 'Health & Vaccine'}</span>
                  <span className="font-semibold text-emerald-800">
                    {selectedListing.healthVaccinated
                      ? language === 'ur' ? 'مکمل ویکسین شدہ' : 'Vaccinated & Clear'
                      : language === 'ur' ? 'طبعی خوراک' : 'Natural Grain'}
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-stone-500">{language === 'ur' ? 'ڈیلیوری' : 'Logistics'}</span>
                  <span className="font-semibold text-stone-900">
                    {selectedListing.deliveryAvailable ? t.deliveryAvailable : t.pickupOnly}
                  </span>
                </div>
              </div>

              {/* Verified Breeder Storefront Card */}
              <div className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-900 font-bold flex items-center justify-center text-sm">
                      {selectedListing.sellerName?.charAt(0) || 'B'}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-stone-900 text-xs sm:text-sm">
                          {selectedListing.sellerName || 'Verified Breeder'}
                        </span>
                        {selectedListing.sellerVerified && (
                          <span title="Verified Breeder">
                            <ShieldCheck className="w-4 h-4 text-emerald-700" />
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-stone-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        <span>{selectedListing.sellerLocation || selectedListing.city}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedListing(null);
                      setSelectedSellerStore(selectedListing.sellerId);
                    }}
                    className="text-xs font-semibold text-emerald-800 hover:text-emerald-900 underline flex items-center gap-1"
                  >
                    <Store className="w-3.5 h-3.5" />
                    <span>{language === 'ur' ? 'فارم دیکھیں' : 'Store'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 text-center pt-2 border-t border-stone-100 text-[11px]">
                  <div className="bg-stone-50 rounded-lg p-1.5">
                    <div className="font-bold text-stone-900">⭐ {selectedListing.sellerRating || '4.9'}</div>
                    <div className="text-stone-500">{language === 'ur' ? 'ریٹنگ' : 'Rating'}</div>
                  </div>
                  <div className="bg-stone-50 rounded-lg p-1.5">
                    <div className="font-bold text-stone-900">{selectedListing.sellerDeals || 30}+</div>
                    <div className="text-stone-500">{language === 'ur' ? 'کامیاب ڈیلز' : 'Deals'}</div>
                  </div>
                </div>
              </div>

              {/* Direct Action Buttons */}
              <div className="space-y-2 pt-2">
                <button
                  onClick={() => setShowChatModal(true)}
                  className="w-full py-3 bg-[#1b4332] hover:bg-[#2d6a4f] text-white rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all active:scale-98"
                >
                  <MessageSquare className="w-4 h-4 text-amber-300" />
                  <span>{t.chatWithSeller}</span>
                </button>

                <button
                  onClick={handleWhatsApp}
                  className="w-full py-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all active:scale-98"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>{t.chatWhatsApp}</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setShowInquiryForm(!showInquiryForm)}
                    className="py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5 text-emerald-800" />
                    <span>{t.sendInquiry}</span>
                  </button>

                  <button
                    onClick={() => setReportModalOpen(true)}
                    className="py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl font-medium text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <AlertTriangle className="w-3.5 h-3.5 text-stone-400" />
                    <span>{t.reportListing}</span>
                  </button>
                </div>
              </div>

              {/* In-App Direct Inquiry Form Accordion */}
              {showInquiryForm && (
                <form
                  onSubmit={handleSendInquiry}
                  className="bg-white rounded-2xl p-4 border border-stone-200 shadow-sm space-y-3 animate-in fade-in"
                >
                  <h4 className="text-xs font-bold text-stone-900">{t.sendInquiry}</h4>
                  <input
                    type="text"
                    value={buyerName}
                    onChange={e => setBuyerName(e.target.value)}
                    placeholder={language === 'ur' ? 'آپ کا نام' : 'Your name'}
                    className="w-full text-xs p-2.5 bg-stone-50 border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-700"
                  />
                  <input
                    type="tel"
                    required
                    value={buyerPhone}
                    onChange={e => setBuyerPhone(e.target.value)}
                    placeholder={language === 'ur' ? 'آپ کا فون نمبر (لازمی)' : 'Your mobile number (Required)'}
                    className="w-full text-xs p-2.5 bg-stone-50 border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-700"
                  />
                  <textarea
                    rows={2}
                    value={inquiryMsg}
                    onChange={e => setInquiryMsg(e.target.value)}
                    placeholder={language === 'ur' ? 'کوئی سوال یا آفر لکھیں...' : 'Inquiry message...'}
                    className="w-full text-xs p-2.5 bg-stone-50 border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-700"
                  />
                  <button
                    type="submit"
                    className="w-full py-2 bg-[#1b4332] text-white rounded-lg text-xs font-bold hover:bg-[#2d6a4f]"
                  >
                    {inquirySuccess ? '✓ ' + t.reportSubmitted : t.sendInquiry}
                  </button>
                </form>
              )}

              {/* Report Modal */}
              {reportModalOpen && (
                <form
                  onSubmit={handleReport}
                  className="bg-red-50/60 rounded-2xl p-4 border border-red-200 space-y-2.5 animate-in fade-in"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-red-900">{t.reportListing}</span>
                    <button
                      type="button"
                      onClick={() => setReportModalOpen(false)}
                      className="text-stone-400 text-xs"
                    >
                      ✕
                    </button>
                  </div>
                  <select
                    value={reportReason}
                    onChange={e => setReportReason(e.target.value)}
                    className="w-full text-xs p-2 bg-white border border-stone-300 rounded-lg"
                  >
                    <option value="Incorrect species / breed details">Incorrect breed/species</option>
                    <option value="Suspicious seller / fake photos">Fake photos or unreachable phone</option>
                    <option value="Already sold or inactive">Already sold or inactive</option>
                    <option value="Health / animal welfare concern">Health or welfare concern</option>
                  </select>
                  <button
                    type="submit"
                    className="w-full py-2 bg-red-700 text-white rounded-lg text-xs font-bold hover:bg-red-800"
                  >
                    {reportSuccess ? '✓ ' + t.reportSubmitted : language === 'ur' ? 'شکایت جمع کروائیں' : 'Submit Report'}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>

      {/* Seller Chat Modal */}
      <SellerChatModal
        listing={selectedListing}
        isOpen={showChatModal}
        onClose={() => setShowChatModal(false)}
      />
    </div>
  );
};
