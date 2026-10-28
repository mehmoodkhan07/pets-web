/**
 * Offline Connectivity Indicator Component
 */

import React, { useState, useEffect } from 'react';
import { WifiOff } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';

export const OfflineIndicator: React.FC = () => {
  const { language } = useApp();
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 bg-amber-600 text-white px-3.5 py-2 rounded-xl shadow-lg text-xs font-medium border border-amber-500 animate-bounce">
      <WifiOff className="w-4 h-4" />
      <span>
        {language === 'ur'
          ? 'انٹرنیٹ منقطع ہے — محفوظ ڈیٹا دکھایا جا رہا ہے'
          : 'Offline Mode — Cached data is being used'}
      </span>
    </div>
  );
};
