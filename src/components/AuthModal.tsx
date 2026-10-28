/**
 * AuthModal Component
 * Phone OTP verification with 18+ age validation and language selection
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext.tsx';
import { X, Smartphone, KeyRound, CheckCircle2 } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const {
    t,
    language,
    setLanguage,
    showAuthModal,
    setShowAuthModal,
    refreshUser,
  } = useApp();

  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('+92 300 1234567');
  const [otpCode, setOtpCode] = useState('1234');
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('25');
  const [city, setCity] = useState('Lahore');
  const [mode, setMode] = useState<'buyer' | 'seller'>('buyer');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!showAuthModal) return null;

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone }),
      });
      if (res.ok) {
        setStep('otp');
      } else {
        const err = await res.json();
        setErrorMsg(err.error || 'Failed to send OTP');
      }
    } catch (e: any) {
      setErrorMsg(e.message || 'Network error');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (parseInt(age, 10) < 18) {
      setErrorMsg(t.minAgeNotice);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone,
          code: otpCode,
          fullName: fullName || 'Marketplace Member',
          age: parseInt(age, 10),
          city,
          language,
          mode,
        }),
      });

      if (res.ok) {
        await refreshUser();
        setShowAuthModal(false);
      } else {
        const err = await res.json();
        setErrorMsg(err.error || 'Invalid code');
      }
    } catch (e: any) {
      setErrorMsg(e.message || 'Verification failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 animate-in fade-in">
      <div className="bg-[#fcfaf7] rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-stone-200 relative">
        <div className="flex justify-between items-center pb-3 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-emerald-800" />
            <h3 className="font-bold text-stone-900 text-sm sm:text-base">{t.loginRegister}</h3>
          </div>
          <button onClick={() => setShowAuthModal(false)}>
            <X className="w-5 h-5 text-stone-400" />
          </button>
        </div>

        {errorMsg && (
          <div className="mt-3 p-2.5 bg-red-50 border border-red-200 text-red-800 rounded-xl text-xs">
            {errorMsg}
          </div>
        )}

        {step === 'phone' ? (
          <form onSubmit={handleSendOtp} className="mt-4 space-y-4 text-xs">
            <div>
              <label className="font-bold text-stone-800 block mb-1">{t.enterPhone}</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="+92 300 1234567"
                className="w-full p-2.5 bg-white border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-700 focus:outline-none font-mono"
              />
            </div>

            <div className="p-3 bg-stone-100 rounded-xl text-[11px] text-stone-600 leading-relaxed">
              {language === 'ur'
                ? 'ٹیسٹ کے لیے کسی بھی پاکستانی نمبر کا استعمال کریں۔ تصدیقی کوڈ 1234 ہوگا۔'
                : 'Enter your phone number. You can use demo code 1234 on next screen.'}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-[#1b4332] text-white rounded-xl font-bold hover:bg-[#2d6a4f] transition-all shadow-sm"
            >
              {loading ? 'Sending...' : t.sendOtp}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="mt-4 space-y-3.5 text-xs">
            <div>
              <label className="font-bold text-stone-800 block mb-1">{t.enterOtp}</label>
              <input
                type="text"
                required
                maxLength={4}
                value={otpCode}
                onChange={e => setOtpCode(e.target.value)}
                className="w-full p-2.5 bg-white border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-700 focus:outline-none text-center font-mono text-base tracking-widest font-bold"
              />
            </div>

            <div>
              <label className="font-bold text-stone-800 block mb-1">{t.fullName}</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                placeholder="e.g. Tariq Mehmood"
                className="w-full p-2 bg-white border border-stone-300 rounded-xl"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="font-bold text-stone-800 block mb-1">{t.age} (18+)</label>
                <input
                  type="number"
                  min={18}
                  max={99}
                  required
                  value={age}
                  onChange={e => setAge(e.target.value)}
                  className="w-full p-2 bg-white border border-stone-300 rounded-xl"
                />
              </div>

              <div>
                <label className="font-bold text-stone-800 block mb-1">{t.city}</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={e => setCity(e.target.value)}
                  className="w-full p-2 bg-white border border-stone-300 rounded-xl"
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-stone-800 block mb-1">{language === 'ur' ? 'ابتدائی موڈ' : 'Preferred Mode'}</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setMode('buyer')}
                  className={`py-1.5 rounded-lg border text-center ${
                    mode === 'buyer' ? 'bg-emerald-800 text-white font-bold' : 'bg-white text-stone-700'
                  }`}
                >
                  {t.buyerMode}
                </button>
                <button
                  type="button"
                  onClick={() => setMode('seller')}
                  className={`py-1.5 rounded-lg border text-center ${
                    mode === 'seller' ? 'bg-emerald-800 text-white font-bold' : 'bg-white text-stone-700'
                  }`}
                >
                  {t.sellerMode}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-[#1b4332] text-white rounded-xl font-bold hover:bg-[#2d6a4f] transition-all shadow-sm mt-2"
            >
              {loading ? 'Verifying...' : t.verifyAndContinue}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
