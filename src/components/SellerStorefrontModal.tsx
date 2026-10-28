/**
 * SellerStorefrontModal Component
 * Dedicated public storefront showing verified breeder profile and birds collection
 */

import React, { useState, useEffect } from 'react';
import { useApp, ListingItem } from '../context/AppContext.tsx';
import { ListingCard } from './ListingCard.tsx';
import {
  X,
  ShieldCheck,
  MapPin,
  Calendar,
  MessageCircle,
  Phone,
  Award,
  Share2,
} from 'lucide-react';

export const SellerStorefrontModal: React.FC = () => {
  const {
    t,
    language,
    selectedSellerStore,
    setSelectedSellerStore,
  } = useApp();

  const [storeData, setStoreData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!selectedSellerStore) {
      setStoreData(null);
      return;
    }

    const fetchStore = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/seller/store/${selectedSellerStore}`);
        if (res.ok) {
          const data = await res.json();
          setStoreData(data);
        }
      } catch (err) {
        console.error('Failed to load seller storefront:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStore();
  }, [selectedSellerStore]);

  if (!selectedSellerStore) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 animate-in fade-in">
      <div className="bg-[#fcfaf7] rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-stone-200 relative">
        
        {/* Top Close Bar */}
        <div className="sticky top-0 z-20 bg-[#fcfaf7]/95 backdrop-blur-md px-6 py-4 border-b border-stone-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
              {language === 'ur' ? 'مصدقہ بریڈر سٹور' : 'Verified Breeder Aviary'}
            </span>
          </div>
          <button
            onClick={() => setSelectedSellerStore(null)}
            className="p-1.5 text-stone-400 hover:text-stone-700 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {loading ? (
          <div className="p-16 text-center text-xs text-stone-400">Loading breeder store...</div>
        ) : !storeData ? (
          <div className="p-16 text-center text-xs text-stone-500">Breeder profile not found</div>
        ) : (
          <div className="p-6 space-y-8">
            
            {/* Storefront Hero Profile Card */}
            <div className="bg-white rounded-3xl p-6 border border-stone-200/90 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#1b4332] text-amber-300 font-bold text-2xl flex items-center justify-center shadow-sm shrink-0">
                  {storeData.seller?.storeName?.charAt(0) || 'B'}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-bold text-stone-900">
                      {storeData.seller?.storeName}
                    </h2>
                    {storeData.seller?.verificationStatus === 'approved' && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                        <span>{t.verifiedBadge}</span>
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3 text-xs text-stone-500 mt-1">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-stone-400" />
                      <span>{storeData.seller?.farmLocation}</span>
                    </span>
                    <span>·</span>
                    <span>⭐ {storeData.stats?.rating || '5.0'}</span>
                    <span>·</span>
                    <span>{storeData.stats?.totalDeals || '40'}+ {t.dealsCompleted}</span>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Contact if available */}
              {storeData.seller?.whatsappEnabled && storeData.seller?.phoneNumber && (
                <button
                  onClick={() => {
                    const clean = storeData.seller.phoneNumber.replace(/[^0-9]/g, '');
                    window.open(`https://wa.me/${clean}?text=Hello! I am viewing your aviary storefront on AseelBazaar.`, '_blank');
                  }}
                  className="px-4 py-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-xl font-bold text-xs flex items-center gap-2 transition-all shrink-0"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>{t.chatWhatsApp}</span>
                </button>
              )}
            </div>

            {/* Farm Description */}
            <div className="bg-white rounded-2xl p-5 border border-stone-200/90 text-xs text-stone-700 leading-relaxed">
              <h4 className="font-bold text-stone-900 mb-1 text-sm">
                {language === 'ur' ? 'بریڈر کے بارے میں' : 'About the Aviary / Farm'}
              </h4>
              <p>{storeData.seller?.storeDescription}</p>
            </div>

            {/* Active Collection Grid */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold text-stone-900">
                  {language === 'ur'
                    ? `دستیاب پرندے (${storeData.listings?.length || 0})`
                    : `Active Bird Listings (${storeData.listings?.length || 0})`}
                </h3>
              </div>

              {storeData.listings?.length === 0 ? (
                <div className="py-12 text-center text-xs text-stone-500 bg-white rounded-2xl border border-stone-200">
                  {language === 'ur'
                    ? 'اس وقت کوئی فعال اشتہار موجود نہیں ہے۔'
                    : 'No active listings currently available from this breeder.'}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {storeData.listings?.map((l: ListingItem) => (
                    <ListingCard key={l.id} listing={l} />
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
