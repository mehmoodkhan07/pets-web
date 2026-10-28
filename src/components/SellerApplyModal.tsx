/**
 * SellerApplyModal Component
 * Simple, mobile-friendly application flow for breeders to apply for verification
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext.tsx';
import { X, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const SellerApplyModal: React.FC = () => {
  const {
    t,
    language,
    showSellerApplyModal,
    setShowSellerApplyModal,
    currentUser,
    refreshUser,
  } = useApp();

  const [farmName, setFarmName] = useState('');
  const [city, setCity] = useState(currentUser?.city || 'Lahore');
  const [phone, setPhone] = useState(currentUser?.phoneNumber || '+92 300 0000000');
  const [experience, setExperience] = useState('3');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!showSellerApplyModal) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/seller/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          farmName,
          city,
          phone,
          experienceYears: parseInt(experience, 10),
          notes,
          birdTypes: ['aseel', 'hens', 'pigeons'],
        }),
      });

      if (res.ok) {
        setSuccess(true);
        await refreshUser();
        setTimeout(() => {
          setSuccess(false);
          setShowSellerApplyModal(false);
        }, 2000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 animate-in fade-in">
      <div className="bg-[#fcfaf7] rounded-3xl max-w-md w-full p-6 shadow-2xl border border-stone-200 relative">
        <div className="flex justify-between items-center pb-3 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-800" />
            <h3 className="font-bold text-stone-900 text-sm sm:text-base">
              {t.sellerApplicationTitle}
            </h3>
          </div>
          <button onClick={() => setShowSellerApplyModal(false)}>
            <X className="w-5 h-5 text-stone-400" />
          </button>
        </div>

        {success ? (
          <div className="py-12 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto" />
            <h4 className="font-bold text-stone-900 text-sm">{language === 'ur' ? 'درخواست کامیابی سے جمع ہو گئی!' : 'Application Submitted!'}</h4>
            <p className="text-xs text-stone-600">
              {language === 'ur'
                ? 'ایڈمن ٹیم آپ کے فارم کی تصدیق کرے گی اور جلد منظوری دے گی۔'
                : 'Our admin team will review your details. You can test approving from the Admin Panel tab.'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
            <div>
              <label className="font-bold text-stone-800 block mb-1">{t.farmName} *</label>
              <input
                type="text"
                required
                value={farmName}
                onChange={e => setFarmName(e.target.value)}
                placeholder="e.g. Al-Rehman Aseel & Fancy Birds Farm"
                className="w-full p-2.5 bg-white border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-700 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-stone-800 block mb-1">{t.city} *</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={e => setCity(e.target.value)}
                  className="w-full p-2.5 bg-white border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-stone-800 block mb-1">{language === 'ur' ? 'تجربہ (سال)' : 'Experience (Years)'}</label>
                <input
                  type="number"
                  min={1}
                  value={experience}
                  onChange={e => setExperience(e.target.value)}
                  className="w-full p-2.5 bg-white border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-700 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-stone-800 block mb-1">{t.enterPhone} *</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full p-2.5 bg-white border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-700 focus:outline-none"
              />
            </div>

            <div>
              <label className="font-bold text-stone-800 block mb-1">{language === 'ur' ? 'بلڈ لائن اور پرندوں کی نسلیں' : 'Bloodlines & Breeds'}</label>
              <textarea
                rows={2}
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="e.g. Mianwali Pure Aseel, Sindhi Kulang, English Fantail pigeons"
                className="w-full p-2.5 bg-white border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-700 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 bg-[#1b4332] text-white rounded-xl font-bold hover:bg-[#2d6a4f] transition-all shadow-sm"
            >
              {isSubmitting ? 'Submitting...' : t.submitApplication}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
