/**
 * PWA Install Button Component
 * Supports Android/Chromium beforeinstallprompt and iOS Safari modal guidance
 */

import React, { useState, useEffect } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export const PWAInstallButton: React.FC = () => {
  const { t, language } = useApp();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showIOSModal, setShowIOSModal] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(isStandalone);

    const ua = window.navigator.userAgent.toLowerCase();
    const isIOSDevice = /iphone|ipad|ipod/.test(ua);
    setIsIOS(isIOSDevice);

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  if (isInstalled) return null;

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setIsInstalled(true);
        setDeferredPrompt(null);
      }
    } else if (isIOS) {
      setShowIOSModal(true);
    }
  };

  // Only render if installable or iOS
  if (!deferredPrompt && !isIOS) return null;

  return (
    <>
      <button
        onClick={handleInstallClick}
        className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-emerald-800 bg-emerald-100/70 hover:bg-emerald-200/80 rounded-md transition-colors"
        title={t.installApp}
      >
        <Download className="w-3.5 h-3.5" />
        <span>{language === 'ur' ? 'ایپ انسٹال کریں' : 'Install App'}</span>
      </button>

      {showIOSModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-stone-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-emerald-700" />
                <h3 className="font-bold text-stone-900 text-sm">
                  {language === 'ur' ? 'آئی فون پر ایپ انسٹال کریں' : 'Install on iPhone / iPad'}
                </h3>
              </div>
              <button onClick={() => setShowIOSModal(false)} className="text-stone-400 hover:text-stone-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 text-xs text-stone-600 leading-relaxed">
              <p>
                {language === 'ur'
                  ? '1. سفاری براؤزر کے نیچے شیئر (Share) بٹن دبائیں۔'
                  : '1. Tap the Share button in the Safari bottom toolbar.'}
              </p>
              <p>
                {language === 'ur'
                  ? '2. فہرست میں سے "Add to Home Screen" منتخب کریں۔'
                  : '2. Scroll down and tap "Add to Home Screen".'}
              </p>
              <p>
                {language === 'ur'
                  ? '3. اوپر "Add" دبائیں۔ ایپ آپ کے فون کی ہوم سکرین پر آ جائے گی۔'
                  : '3. Tap "Add". The app icon will appear directly on your home screen.'}
              </p>
            </div>
            <button
              onClick={() => setShowIOSModal(false)}
              className="mt-5 w-full py-2 bg-[#1b4332] text-white rounded-xl text-xs font-semibold hover:bg-[#2d6a4f] transition-colors"
            >
              {t.close}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
