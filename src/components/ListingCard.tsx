/**
 * ListingCard Component
 * Anti-slop zero-pill discipline, large photography, clean metadata with typographic separators
 */

import React from 'react';
import { ListingItem, useApp } from '../context/AppContext.tsx';
import { Heart, MapPin, ShieldCheck, Tag, MessageCircle } from 'lucide-react';

interface ListingCardProps {
  listing: ListingItem;
}

export const ListingCard: React.FC<ListingCardProps> = ({ listing }) => {
  const { setSelectedListing, toggleFavorite, isFavorite, language } = useApp();
  const saved = isFavorite(listing.id);

  const displayTitle = language === 'ur' && listing.titleUr ? listing.titleUr : listing.title;
  const primaryImage = listing.images?.[0] || '/src/assets/images/hero_aseel_rooster_1791697544720.jpg';

  const formatPrice = (rupees: number) => {
    return 'Rs ' + rupees.toLocaleString('en-US');
  };

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const phone = listing.sellerPhone || '923000000000';
    const cleanPhone = phone.replace(/[^0-9]/g, '') || '923000000000';
    const formattedPrice = formatPrice(listing.priceMinorUnits);

    const message =
      language === 'ur'
        ? `السلام علیکم! میں اصیل بازار پر آپ کے اشتہار "${displayTitle}" (${formattedPrice}) کے بارے میں معلوم کرنا چاہتا ہوں۔ کیا یہ پرندہ دستیاب ہے؟`
        : `Hello! I am inquiring about your listing "${listing.title}" on AseelBazaar (Price: ${formattedPrice}). Is it still available?`;

    const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <article
      onClick={() => setSelectedListing(listing)}
      className="group cursor-pointer bg-white rounded-2xl border border-stone-200/90 overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col"
    >
      {/* Product Image Slot (65% height, uniform 4:3 ratio) */}
      <div className="relative aspect-4/3 w-full bg-stone-100 overflow-hidden">
        <img
          src={primaryImage}
          alt={displayTitle}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Wishlist Heart Toggle Icon */}
        <button
          type="button"
          onClick={e => {
            e.stopPropagation();
            toggleFavorite(listing.id);
          }}
          aria-label={
            saved
              ? language === 'ur'
                ? 'پسندیدہ سے ہٹائیں'
                : 'Remove from wishlist'
              : language === 'ur'
              ? 'پسندیدہ میں شامل کریں'
              : 'Save to wishlist'
          }
          className={`absolute top-2.5 right-2.5 rtl:right-auto rtl:left-2.5 w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center transition-all duration-200 shadow-md active:scale-75 z-10 ${
            saved
              ? 'bg-white text-rose-600 ring-2 ring-rose-300/80 scale-105'
              : 'bg-white/90 text-stone-600 hover:text-rose-600 hover:bg-white hover:scale-105'
          }`}
          title={
            saved
              ? language === 'ur'
                ? 'پسندیدہ سے ہٹائیں'
                : 'Remove from wishlist'
              : language === 'ur'
              ? 'پسندیدہ میں شامل کریں'
              : 'Save to wishlist'
          }
        >
          <Heart
            className={`w-4 h-4 transition-transform duration-200 ${
              saved ? 'fill-rose-600 text-rose-600 scale-110' : 'text-stone-700 stroke-2'
            }`}
          />
        </button>

        {/* Negotiable Subtle Tag if applicable */}
        {listing.negotiable && (
          <div className="absolute bottom-2.5 left-2.5 rtl:left-auto rtl:right-2.5 bg-black/60 backdrop-blur-xs text-white text-[10px] font-medium px-2 py-0.5 rounded-md">
            {language === 'ur' ? 'کمی بیشی ممکن' : 'Negotiable'}
          </div>
        )}

        {/* Floating WhatsApp Quick-Message Button */}
        <button
          type="button"
          onClick={handleWhatsAppClick}
          aria-label={
            language === 'ur'
              ? `واٹس ایپ پر رابطہ کریں (${displayTitle})`
              : `Chat on WhatsApp about ${displayTitle}`
          }
          className="absolute bottom-2.5 right-2.5 rtl:right-auto rtl:left-2.5 w-9 h-9 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-md hover:shadow-lg hover:scale-110 active:scale-90 transition-all duration-200 z-10"
          title={
            language === 'ur'
              ? 'واٹس ایپ پر فوری رابطہ کریں'
              : 'Quick WhatsApp message with bird details'
          }
        >
          <MessageCircle className="w-4 h-4 fill-white text-white" />
        </button>
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Clean Unboxed Metadata with Typographic Separator (Zero-Pill Discipline) */}
          <div className="flex items-center gap-1.5 text-xs text-stone-500 mb-1.5 font-medium">
            <span className="text-emerald-800 font-semibold uppercase tracking-wider text-[11px]">
              {listing.breed || listing.speciesKey}
            </span>
            <span aria-hidden="true">·</span>
            <span>{listing.city}</span>
            {listing.sex && listing.sex !== 'unknown' && (
              <>
                <span aria-hidden="true">·</span>
                <span className="capitalize">{listing.sex}</span>
              </>
            )}
          </div>

          {/* Product Title */}
          <h3 className="text-sm font-bold text-stone-900 line-clamp-2 group-hover:text-emerald-800 transition-colors leading-snug">
            {displayTitle}
          </h3>
        </div>

        {/* Price & Seller Row */}
        <div className="mt-3 pt-3 border-t border-stone-100 flex items-center justify-between">
          <div>
            <div className="text-base font-bold text-stone-900 font-mono tabular-nums">
              {formatPrice(listing.priceMinorUnits)}
            </div>
            <div className="text-[10px] text-stone-400">
              {listing.deliveryAvailable
                ? language === 'ur' ? 'ڈیلیوری دستیاب ہے' : 'Delivery available'
                : language === 'ur' ? 'فارم سے وزٹ' : 'Pickup at farm'}
            </div>
          </div>

          {/* Verified Seller Trust Marker */}
          {listing.sellerVerified && (
            <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-800">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
              <span>{language === 'ur' ? 'تصدیق شدہ' : 'Verified'}</span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
