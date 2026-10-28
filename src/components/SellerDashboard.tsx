/**
 * SellerDashboard Component
 * Inventory management (Active, Pending Review, Sold), performance KPIs, and verification status
 */

import React, { useState, useEffect } from 'react';
import { useApp, ListingItem } from '../context/AppContext.tsx';
import {
  ShieldCheck,
  ShieldAlert,
  Clock,
  PlusCircle,
  Eye,
  CheckCircle2,
  Trash2,
  PauseCircle,
  PlayCircle,
  Store,
  Layers,
  Sparkles,
} from 'lucide-react';

export const SellerDashboard: React.FC = () => {
  const {
    t,
    language,
    currentUser,
    sellerProfile,
    setActiveView,
    setShowSellerApplyModal,
    setSelectedListing,
    setSelectedSellerStore,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'pending' | 'sold'>('active');
  const [inventory, setInventory] = useState<ListingItem[]>([]);
  const [metrics, setMetrics] = useState({
    totalListings: 0,
    activeCount: 0,
    pendingCount: 0,
    soldCount: 0,
    totalViews: 0,
    rating: 5.0,
  });
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/seller/dashboard');
      if (res.ok) {
        const data = await res.json();
        if (data.hasProfile) {
          setInventory(data.inventory?.all || []);
          setMetrics(data.metrics || {});
        }
      }
    } catch (err) {
      console.error('Failed to load seller dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [sellerProfile]);

  const handleMarkSold = async (listingId: string) => {
    try {
      await fetch(`/api/listings/${listingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ availabilityStatus: 'sold' }),
      });
      fetchDashboardData();
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteListing = async (listingId: string) => {
    if (!confirm('Are you sure you want to delete this listing?')) return;
    try {
      await fetch(`/api/listings/${listingId}`, { method: 'DELETE' });
      fetchDashboardData();
    } catch (e) {
      console.error(e);
    }
  };

  const filteredListings = inventory.filter(l => {
    if (activeTab === 'active') return l.moderationStatus === 'approved' && l.availabilityStatus === 'available';
    if (activeTab === 'pending') return l.moderationStatus === 'pending';
    if (activeTab === 'sold') return l.availabilityStatus === 'sold';
    return true;
  });

  const isApproved = sellerProfile?.verificationStatus === 'approved';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
      
      {/* Top Banner: Verification Status & Farm Header */}
      <div className="bg-white rounded-3xl p-6 border border-stone-200/90 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <h1 className="text-xl sm:text-2xl font-bold text-stone-900">
              {sellerProfile?.storeName || currentUser?.fullName + ' Farm'}
            </h1>

            {/* Verification Badge */}
            {isApproved ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                <span>{t.verifiedBadge}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold">
                <Clock className="w-3.5 h-3.5 text-amber-700" />
                <span>{t.pendingReview}</span>
              </span>
            )}
          </div>

          <p className="text-xs text-stone-500 max-w-xl">
            {sellerProfile?.storeDescription ||
              (language === 'ur'
                ? 'اپنے تمام اصیل پرندوں کے اشتہارات، ملاحظات اور تصدیق کا جائزہ لیں۔'
                : 'Manage your listings, inspect inquiries, and track farm performance.')}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 shrink-0">
          {sellerProfile && (
            <button
              onClick={() => setSelectedSellerStore(sellerProfile.id)}
              className="px-3.5 py-2 rounded-xl border border-stone-300 hover:bg-stone-50 text-xs font-semibold text-stone-700 flex items-center gap-1.5 transition-colors"
            >
              <Store className="w-3.5 h-3.5" />
              <span>{language === 'ur' ? 'عوامی دکان دیکھیں' : 'View Public Store'}</span>
            </button>
          )}

          <button
            onClick={() => setActiveView('create_listing')}
            className="px-4 py-2 bg-[#1b4332] text-white rounded-xl text-xs font-bold hover:bg-[#2d6a4f] flex items-center gap-1.5 transition-all shadow-sm"
          >
            <PlusCircle className="w-4 h-4 text-amber-400" />
            <span>{t.sellBirds}</span>
          </button>
        </div>
      </div>

      {/* Verification Notice Banner if not approved */}
      {!isApproved && (
        <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 text-amber-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0" />
            <div className="text-xs">
              <span className="font-bold block">
                {language === 'ur' ? 'سیلر کی تصدیق زیرِ جائزہ ہے' : 'Breeder Verification Under Admin Review'}
              </span>
              <span className="text-amber-800">
                {language === 'ur'
                  ? 'انتظامیہ کے جائزے کے بعد آپ کے اشتہارات خریداروں کے لیے مارکیٹ میں شائع ہوں گے۔'
                  : 'Your application is being verified. Once approved by our team, your listings will appear live to all buyers.'}
              </span>
            </div>
          </div>
          <button
            onClick={() => setShowSellerApplyModal(true)}
            className="px-3 py-1.5 bg-amber-700 text-white rounded-lg text-xs font-bold hover:bg-amber-800 shrink-0"
          >
            {language === 'ur' ? 'درخواست دیکھیں' : 'Application Details'}
          </button>
        </div>
      )}

      {/* Metric Cards Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs">
          <div className="text-stone-500 text-xs font-medium">{t.activeListings}</div>
          <div className="text-2xl font-bold font-mono text-emerald-900 mt-1">{metrics.activeCount}</div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs">
          <div className="text-stone-500 text-xs font-medium">{t.pendingModeration}</div>
          <div className="text-2xl font-bold font-mono text-amber-700 mt-1">{metrics.pendingCount}</div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs">
          <div className="text-stone-500 text-xs font-medium">{t.soldListings}</div>
          <div className="text-2xl font-bold font-mono text-stone-900 mt-1">{metrics.soldCount}</div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs">
          <div className="text-stone-500 text-xs font-medium">{language === 'ur' ? 'کل ملاحظات' : 'Total Views'}</div>
          <div className="text-2xl font-bold font-mono text-stone-900 mt-1">{metrics.totalViews}</div>
        </div>
      </div>

      {/* Inventory Tabs & Table */}
      <div className="bg-white rounded-3xl border border-stone-200/90 shadow-xs overflow-hidden">
        
        {/* Tab Controls */}
        <div className="flex border-b border-stone-200 p-2 bg-stone-50 gap-2">
          {[
            { id: 'active', label: `${t.activeListings} (${metrics.activeCount})` },
            { id: 'pending', label: `${t.pendingModeration} (${metrics.pendingCount})` },
            { id: 'sold', label: `${t.soldListings} (${metrics.soldCount})` },
            { id: 'all', label: `${language === 'ur' ? 'تمام' : 'All'} (${inventory.length})` },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-emerald-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Listings Content */}
        <div className="p-6">
          {loading ? (
            <div className="py-12 text-center text-xs text-stone-400">Loading inventory...</div>
          ) : filteredListings.length === 0 ? (
            <div className="py-12 text-center text-stone-500 space-y-3">
              <Layers className="w-10 h-10 text-stone-300 mx-auto" />
              <p className="text-xs">
                {language === 'ur' ? 'اس ٹیب میں کوئی اشتہار نہیں ہے۔' : 'No listings in this category.'}
              </p>
              <button
                onClick={() => setActiveView('create_listing')}
                className="px-4 py-2 bg-emerald-800 text-white rounded-xl text-xs font-semibold"
              >
                {t.sellBirds}
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredListings.map(item => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-2xl border border-stone-200/90 hover:border-emerald-600/40 bg-white transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div
                    onClick={() => setSelectedListing(item)}
                    className="flex items-center gap-3.5 cursor-pointer flex-1"
                  >
                    <img
                      src={item.images?.[0] || '/src/assets/images/hero_aseel_rooster_1791697544720.jpg'}
                      alt={item.title}
                      className="w-16 h-16 rounded-xl object-cover bg-stone-100 shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold text-emerald-800 uppercase">
                          {item.breed}
                        </span>
                        <span className="text-[10px] text-stone-400">· {item.city}</span>
                        {item.moderationStatus === 'pending' && (
                          <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.2 rounded font-medium">
                            {t.pendingReview}
                          </span>
                        )}
                        {item.availabilityStatus === 'sold' && (
                          <span className="text-[10px] bg-stone-200 text-stone-700 px-2 py-0.2 rounded font-medium">
                            {t.sold}
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-bold text-stone-900 hover:text-emerald-800 transition-colors">
                        {item.title}
                      </h4>
                      <div className="text-xs font-mono font-bold text-stone-900 mt-0.5">
                        Rs {item.priceMinorUnits.toLocaleString()}
                        <span className="text-[11px] text-stone-400 font-sans font-normal ml-2">
                          ({item.viewsCount} {t.views})
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Row Actions */}
                  <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end border-t sm:border-t-0 pt-2 sm:pt-0">
                    {item.availabilityStatus !== 'sold' && (
                      <button
                        onClick={() => handleMarkSold(item.id)}
                        className="px-3 py-1.5 rounded-lg border border-stone-200 hover:bg-stone-50 text-[11px] font-semibold text-stone-700 transition-colors"
                      >
                        {language === 'ur' ? 'فروخت نشان لگائیں' : 'Mark as Sold'}
                      </button>
                    )}
                    <button
                      onClick={() => handleDeleteListing(item.id)}
                      className="p-2 text-stone-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                      title="Delete listing"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
