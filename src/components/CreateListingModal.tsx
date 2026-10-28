/**
 * CreateListingModal Component
 * Literacy-friendly, step-by-step conditional form enforcing strictly 4-5 images and seller verification
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext.tsx';
import {
  X,
  Upload,
  Plus,
  Trash2,
  CheckCircle,
  AlertCircle,
  ShieldAlert,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

const SAMPLE_FALLBACK_IMAGES = [
  '/src/assets/images/hero_aseel_rooster_1791697544720.jpg',
  '/src/assets/images/product_ringneck_parrot_1791697561132.jpg',
  '/src/assets/images/product_fancy_pigeon_1791697580764.jpg',
  '/src/assets/images/product_heritage_chicks_1791697593092.jpg',
];

export const CreateListingModal: React.FC = () => {
  const {
    t,
    language,
    activeView,
    setActiveView,
    currentUser,
    sellerProfile,
    setShowSellerApplyModal,
  } = useApp();

  const [images, setImages] = useState<string[]>([]);
  const [speciesKey, setSpeciesKey] = useState('aseel');
  const [title, setTitle] = useState('');
  const [titleUr, setTitleUr] = useState('');
  const [breed, setBreed] = useState('Pure Mianwali Aseel');
  const [sex, setSex] = useState<'male' | 'female' | 'pair' | 'chick'>('male');
  const [ageText, setAgeText] = useState('1 Year');
  const [price, setPrice] = useState('20000');
  const [city, setCity] = useState(currentUser?.city || 'Lahore');
  const [description, setDescription] = useState('');
  const [negotiable, setNegotiable] = useState(true);
  const [deliveryAvailable, setDeliveryAvailable] = useState(true);
  const [healthVaccinated, setHealthVaccinated] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (activeView !== 'create_listing') return null;

  // Seller Authorization Check: Must have approved seller profile
  const isApprovedSeller = sellerProfile?.verificationStatus === 'approved';

  const handleAddSamplePhoto = (sampleUrl: string) => {
    if (images.length >= 5) {
      setErrorMsg(language === 'ur' ? 'زیادہ سے زیادہ 5 تصاویر لگائی جا سکتی ہیں' : 'Maximum 5 photos allowed');
      return;
    }
    setImages(prev => [...prev, sampleUrl]);
    setErrorMsg('');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (images.length + files.length > 5) {
      setErrorMsg(language === 'ur' ? 'زیادہ سے زیادہ 5 تصاویر لگائی جا سکتی ہیں' : 'Maximum 5 photos allowed per listing');
      return;
    }

    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onload = ev => {
        if (ev.target?.result) {
          setImages(prev => {
            if (prev.length < 5) return [...prev, ev.target!.result as string];
            return prev;
          });
        }
      };
      reader.readAsDataURL(file);
    });
    setErrorMsg('');
  };

  const handleRemovePhoto = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Strict 4-5 images validation (Section 7)
    if (images.length < 4 || images.length > 5) {
      setErrorMsg(
        language === 'ur'
          ? `اشتہار کے لیے لازمی 4 یا 5 تصاویر لگائیں۔ فی الوقت ${images.length} لگائی گئی ہیں۔`
          : `Listing requires exactly 4 or 5 photos. Currently provided: ${images.length}.`
      );
      return;
    }

    if (!title || !price || !city || !description) {
      setErrorMsg(language === 'ur' ? 'تمام لازمی خانے پُر کریں' : 'Please fill all required fields');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/listings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          titleUr: titleUr || title,
          speciesKey,
          breed,
          sex,
          ageText,
          description,
          priceMinorUnits: parseInt(price, 10),
          city,
          negotiable,
          deliveryAvailable,
          quantity,
          healthVaccinated,
          images,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit listing');
      }

      setSuccessMsg(data.message || 'Listing created successfully');
      setTimeout(() => {
        setIsSubmitting(false);
        setActiveView('seller_dashboard');
      }, 1500);
    } catch (err: any) {
      setErrorMsg(err.message || 'Error publishing listing');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 animate-in fade-in">
      <div className="bg-[#fcfaf7] rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-stone-200 relative">
        
        {/* Modal Top Header */}
        <div className="sticky top-0 z-20 bg-[#fcfaf7]/95 backdrop-blur-md px-6 py-4 border-b border-stone-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-stone-900 text-base sm:text-lg">
              {t.createListingTitle}
            </h3>
          </div>
          <button
            onClick={() => setActiveView('home')}
            className="p-1.5 text-stone-400 hover:text-stone-700 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6">
          
          {/* Seller Verification Gatekeeper Alert */}
          {!isApprovedSeller && (
            <div className="mb-6 p-5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 space-y-3">
              <div className="flex items-center gap-2 font-bold text-sm">
                <ShieldAlert className="w-5 h-5 text-amber-700" />
                <span>
                  {language === 'ur'
                    ? 'اشتہار لگانے کے لیے تصدیق شدہ سیلر ہونا لازمی ہے'
                    : 'Seller Verification Required to Publish'}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-amber-800">
                {language === 'ur'
                  ? 'خریداروں کی حفاظت اور اصلی پرندوں کی تصدیق کے لیے، تمام بریڈرز کا جائزہ لیا جاتا ہے۔ برائے مہربانی پہلے سیلر بننے کی درخواست جمع کروائیں۔'
                  : 'To protect buyers against fraud and ensure genuine birds, all sellers must complete a quick one-time verification. You can test submitting your details now.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setShowSellerApplyModal(true);
                }}
                className="px-4 py-2 bg-amber-700 text-white rounded-xl text-xs font-bold hover:bg-amber-800 transition-colors flex items-center gap-2"
              >
                <span>{t.becomeSeller}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* PHOTO UPLOADER (Enforcing 4-5 images rule) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-stone-900 flex items-center gap-2">
                  <span>{language === 'ur' ? 'پرندے کی تصاویر (لازمی 4 تا 5)' : 'Listing Photos (Strictly 4–5 Photos)'}</span>
                  <span className={`text-[11px] font-mono px-2 py-0.5 rounded-full ${
                    images.length >= 4 && images.length <= 5 ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-200 text-stone-700'
                  }`}>
                    {images.length} / 5
                  </span>
                </label>
                <span className="text-[11px] text-stone-500">
                  {images.length < 4
                    ? language === 'ur'
                      ? `${4 - images.length} مزید تصویر لگائیں`
                      : `Add ${4 - images.length} more photo(s)`
                    : language === 'ur'
                    ? 'تصاویر مکمل ہیں ✓'
                    : 'Photo count satisfied ✓'}
                </span>
              </div>

              {/* Photo Preview Grid */}
              <div className="grid grid-cols-5 gap-2.5">
                {images.map((imgUrl, i) => (
                  <div key={i} className="relative aspect-square rounded-xl overflow-hidden border border-stone-300 group">
                    <img src={imgUrl} alt={`Upload ${i + 1}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => handleRemovePhoto(i)}
                      className="absolute top-1 right-1 bg-red-600/90 text-white p-1 rounded-full opacity-90 hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}

                {/* Add Photo Slot */}
                {images.length < 5 && (
                  <label className="aspect-square rounded-xl border-2 border-dashed border-stone-300 hover:border-emerald-700 bg-white flex flex-col items-center justify-center cursor-pointer transition-colors text-stone-500 hover:text-emerald-800">
                    <Upload className="w-5 h-5 mb-1 text-stone-400" />
                    <span className="text-[10px] font-medium">{t.addPhoto}</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              {/* Instant Sample Photos Shortcut (For Effortless Testing) */}
              <div className="pt-1 flex items-center gap-1.5 flex-wrap">
                <span className="text-[10px] text-stone-400">
                  {language === 'ur' ? 'ٹیسٹنگ کے لیے نمونہ تصاویر:' : 'Add sample photography:'}
                </span>
                {SAMPLE_FALLBACK_IMAGES.map((sample, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleAddSamplePhoto(sample)}
                    disabled={images.length >= 5}
                    className="text-[10px] bg-stone-100 hover:bg-stone-200 text-stone-700 px-2 py-0.5 rounded-md disabled:opacity-40"
                  >
                    + Photo {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* Species / Category Select */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-stone-900">
                {language === 'ur' ? 'پرندے کی بنیادی قسم' : 'Species / Category'}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { key: 'aseel', en: 'Aseel Murgha', ur: 'اصیل مرغا' },
                  { key: 'hens', en: 'Desi Hens', ur: 'دیسی مرغیاں' },
                  { key: 'parrots', en: 'Parrots', ur: 'طوطے' },
                  { key: 'pigeons', en: 'Fancy Pigeons', ur: 'فینسی کبوتر' },
                  { key: 'chicks', en: 'Chicks', ur: 'چوزے' },
                  { key: 'ducks', en: 'Ducks', ur: 'بطخیں' },
                  { key: 'quails', en: 'Quails', ur: 'بٹیر' },
                  { key: 'turkeys', en: 'Turkeys', ur: 'ٹرکی' },
                ].map(item => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setSpeciesKey(item.key)}
                    className={`py-2 px-3 rounded-xl text-xs font-medium border text-center transition-all ${
                      speciesKey === item.key
                        ? 'border-emerald-800 bg-emerald-800 text-white shadow-xs'
                        : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400'
                    }`}
                  >
                    {language === 'ur' ? item.ur : item.en}
                  </button>
                ))}
              </div>
            </div>

            {/* Title & Breed */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-stone-900 block mb-1">
                  {t.title} *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="e.g. Pure Mianwali Sindhi Aseel Rooster"
                  className="w-full p-2.5 bg-white border border-stone-300 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-stone-900 block mb-1">
                  {t.breed}
                </label>
                <input
                  type="text"
                  value={breed}
                  onChange={e => setBreed(e.target.value)}
                  placeholder="e.g. Mianwali Pure Bloodline / Fantail Lakka"
                  className="w-full p-2.5 bg-white border border-stone-300 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>
            </div>

            {/* Sex, Age, City */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-bold text-stone-900 block mb-1">
                  {t.sex}
                </label>
                <select
                  value={sex}
                  onChange={e => setSex(e.target.value as any)}
                  className="w-full p-2.5 bg-white border border-stone-300 rounded-xl text-xs text-stone-900"
                >
                  <option value="male">{t.male}</option>
                  <option value="female">{t.female}</option>
                  <option value="pair">{t.pair}</option>
                  <option value="chick">{t.chick}</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-stone-900 block mb-1">
                  {language === 'ur' ? 'عمر' : 'Age'}
                </label>
                <input
                  type="text"
                  value={ageText}
                  onChange={e => setAgeText(e.target.value)}
                  placeholder="e.g. 14 Months"
                  className="w-full p-2.5 bg-white border border-stone-300 rounded-xl text-xs text-stone-900"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-stone-900 block mb-1">
                  {t.city} *
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={e => setCity(e.target.value)}
                  placeholder="e.g. Mianwali, Lahore, Karachi"
                  className="w-full p-2.5 bg-white border border-stone-300 rounded-xl text-xs text-stone-900"
                />
              </div>
            </div>

            {/* Price & Quantity */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-stone-900 block mb-1">
                  {language === 'ur' ? 'طلب کردہ قیمت (پاکستانی روپے)' : 'Price (PKR Rupees)'} *
                </label>
                <div className="relative">
                  <span className="absolute left-3 rtl:left-auto rtl:right-3 top-2.5 text-xs font-bold text-stone-400">
                    Rs
                  </span>
                  <input
                    type="number"
                    required
                    min={100}
                    value={price}
                    onChange={e => setPrice(e.target.value)}
                    placeholder="25000"
                    className="w-full p-2.5 pl-10 rtl:pl-3 rtl:pr-10 bg-white border border-stone-300 rounded-xl text-xs text-stone-900 font-mono font-bold focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-stone-900 block mb-1">
                  {language === 'ur' ? 'تعداد' : 'Quantity'}
                </label>
                <input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={e => setQuantity(parseInt(e.target.value, 10))}
                  className="w-full p-2.5 bg-white border border-stone-300 rounded-xl text-xs text-stone-900 font-mono"
                />
              </div>
            </div>

            {/* Toggles: Negotiable, Delivery, Health */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <label className="flex items-center gap-2 p-3 rounded-xl border border-stone-200 bg-white cursor-pointer text-xs text-stone-800">
                <input
                  type="checkbox"
                  checked={negotiable}
                  onChange={e => setNegotiable(e.target.checked)}
                  className="rounded text-emerald-800 focus:ring-emerald-700 w-4 h-4"
                />
                <span>{t.negotiable}</span>
              </label>

              <label className="flex items-center gap-2 p-3 rounded-xl border border-stone-200 bg-white cursor-pointer text-xs text-stone-800">
                <input
                  type="checkbox"
                  checked={deliveryAvailable}
                  onChange={e => setDeliveryAvailable(e.target.checked)}
                  className="rounded text-emerald-800 focus:ring-emerald-700 w-4 h-4"
                />
                <span>{t.deliveryAvailable}</span>
              </label>

              <label className="flex items-center gap-2 p-3 rounded-xl border border-stone-200 bg-white cursor-pointer text-xs text-stone-800">
                <input
                  type="checkbox"
                  checked={healthVaccinated}
                  onChange={e => setHealthVaccinated(e.target.checked)}
                  className="rounded text-emerald-800 focus:ring-emerald-700 w-4 h-4"
                />
                <span>{t.vaccinated}</span>
              </label>
            </div>

            {/* Description */}
            <div>
              <label className="text-xs font-bold text-stone-900 block mb-1">
                {t.description} *
              </label>
              <textarea
                required
                rows={4}
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder={
                  language === 'ur'
                    ? 'پرندے کی نسل، صحت کی تاریخ، خوراک اور کوئی خاص نشانی درج کریں۔'
                    : 'Provide details about pedigree, natural feed, active habits, and vaccination history.'
                }
                className="w-full p-3 bg-white border border-stone-300 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
              />
            </div>

            {/* Error & Success Messages */}
            {errorMsg && (
              <div className="p-3.5 bg-red-50 border border-red-200 text-red-800 rounded-xl text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2">
                <CheckCircle className="w-4 h-4 shrink-0 text-emerald-700" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Submit Action */}
            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveView('home')}
                className="px-4 py-2.5 rounded-xl border border-stone-300 text-xs font-medium text-stone-700 hover:bg-stone-100"
              >
                {t.cancel}
              </button>

              <button
                type="submit"
                disabled={isSubmitting || !isApprovedSeller || images.length < 4 || images.length > 5}
                className="px-6 py-2.5 rounded-xl bg-[#1b4332] text-white text-xs font-bold hover:bg-[#2d6a4f] disabled:opacity-50 transition-all shadow-sm"
              >
                {isSubmitting ? 'Submitting...' : t.publishListing}
              </button>
            </div>

          </form>

        </div>

      </div>
    </div>
  );
};
