/**
 * AdminDashboard Component
 * Protected platform administration: Seller verification, Listing moderation, Reports, Settings, Audit logs
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext.tsx';
import {
  ShieldCheck,
  Users,
  Clock,
  Layers,
  AlertTriangle,
  CheckCircle,
  XCircle,
  FileText,
  Settings,
  Activity,
  Trash2,
  ChevronRight,
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { t, language, currentUser } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'sellers' | 'listings' | 'reports' | 'settings' | 'audit'>('overview');
  const [data, setData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionReason, setActionReason] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  const fetchAdminOverview = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/overview');
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminOverview();
  }, []);

  const handleSellerAction = async (appId: string, action: 'approve' | 'reject' | 'suspend') => {
    try {
      const res = await fetch(`/api/admin/sellers/${appId}/action`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, reason: actionReason || 'Reviewed by admin' }),
      });
      if (res.ok) {
        setFeedbackMsg(`Seller application ${action}d successfully`);
        setActionReason('');
        fetchAdminOverview();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleListingAction = async (listingId: string, action: 'approve' | 'reject' | 'suspend') => {
    try {
      const res = await fetch(`/api/admin/listings/${listingId}/action`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, reason: actionReason || 'Reviewed by admin' }),
      });
      if (res.ok) {
        setFeedbackMsg(`Listing ${action}d successfully`);
        setActionReason('');
        fetchAdminOverview();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleReportAction = async (reportId: string, action: 'actioned' | 'dismissed') => {
    try {
      const res = await fetch(`/api/admin/reports/${reportId}/action`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      });
      if (res.ok) {
        setFeedbackMsg(`Report ${action} successfully`);
        fetchAdminOverview();
      }
    } catch (e) {
      console.error(e);
    }
  };

  if (!currentUser?.isAdmin) {
    return (
      <div className="max-w-md mx-auto my-16 p-8 bg-white rounded-3xl border border-stone-200 text-center space-y-4">
        <ShieldCheck className="w-12 h-12 text-stone-400 mx-auto" />
        <h3 className="text-base font-bold text-stone-900">Admin Authentication Required</h3>
        <p className="text-xs text-stone-500">
          Switch to Administrator Persona using the top right persona toggle to access platform controls.
        </p>
      </div>
    );
  }

  const stats = data?.stats || {};

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
      
      {/* Top Header */}
      <div className="bg-white rounded-3xl p-6 border border-stone-200/90 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold text-stone-900">
              {t.adminDashboard}
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold font-mono">
              SUPERADMIN
            </span>
          </div>
          <p className="text-xs text-stone-500 mt-1">
            {language === 'ur'
              ? 'مارکیٹ پلیس مانیٹرنگ، سیلرز کی توثیق اور سیکیورٹی کنٹرولز'
              : 'Marketplace moderation, breeder authenticity reviews, and audit trails'}
          </p>
        </div>

        {feedbackMsg && (
          <div className="px-3 py-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-medium animate-in fade-in">
            ✓ {feedbackMsg}
          </div>
        )}
      </div>

      {/* KPI Overview Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
        <div className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs">
          <div className="text-[11px] font-medium text-stone-500">Registered Users</div>
          <div className="text-2xl font-bold font-mono text-stone-900 mt-1">{stats.totalUsers || 5}</div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs">
          <div className="text-[11px] font-medium text-amber-700">Pending Sellers</div>
          <div className="text-2xl font-bold font-mono text-amber-700 mt-1">{stats.pendingApplicationsCount || 1}</div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs">
          <div className="text-[11px] font-medium text-emerald-800">Verified Breeders</div>
          <div className="text-2xl font-bold font-mono text-emerald-800 mt-1">{stats.approvedSellersCount || 3}</div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs">
          <div className="text-[11px] font-medium text-amber-700">Pending Listings</div>
          <div className="text-2xl font-bold font-mono text-amber-700 mt-1">{stats.pendingListingsCount || 0}</div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs">
          <div className="text-[11px] font-medium text-stone-900">Active Listings</div>
          <div className="text-2xl font-bold font-mono text-stone-900 mt-1">{stats.activeListingsCount || 6}</div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs">
          <div className="text-[11px] font-medium text-red-700">Open Reports</div>
          <div className="text-2xl font-bold font-mono text-red-700 mt-1">{stats.openReportsCount || 1}</div>
        </div>
      </div>

      {/* Admin Module Tabs */}
      <div className="bg-white rounded-3xl border border-stone-200/90 shadow-xs overflow-hidden">
        <div className="flex border-b border-stone-200 p-2 bg-stone-50 gap-2 overflow-x-auto">
          {[
            { id: 'overview', label: language === 'ur' ? 'جائزہ' : 'Overview' },
            { id: 'sellers', label: `${t.pendingApplications} (${stats.pendingApplicationsCount || 0})` },
            { id: 'listings', label: `${t.pendingModeration} (${stats.pendingListingsCount || 0})` },
            { id: 'reports', label: `Reports (${stats.openReportsCount || 0})` },
            { id: 'audit', label: t.auditTrail },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-emerald-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Pending Sellers Card */}
                <div className="bg-stone-50 rounded-2xl p-5 border border-stone-200">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-bold text-sm text-stone-900">{t.pendingApplications}</h3>
                    <button
                      onClick={() => setActiveTab('sellers')}
                      className="text-xs text-emerald-800 font-semibold underline"
                    >
                      View queue
                    </button>
                  </div>
                  {data?.pendingApplications?.length === 0 ? (
                    <div className="text-xs text-stone-400 py-4">No pending seller applications</div>
                  ) : (
                    data?.pendingApplications?.map((app: any) => (
                      <div key={app.id} className="p-3 bg-white rounded-xl border border-stone-200 text-xs mb-2">
                        <div className="font-bold text-stone-900">{app.farmName}</div>
                        <div className="text-stone-500">{app.city} · {app.phone} · {app.experienceYears}y exp</div>
                      </div>
                    ))
                  )}
                </div>

                {/* Open Reports Card */}
                <div className="bg-stone-50 rounded-2xl p-5 border border-stone-200">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-bold text-sm text-stone-900">User Reports Requiring Review</h3>
                    <button
                      onClick={() => setActiveTab('reports')}
                      className="text-xs text-emerald-800 font-semibold underline"
                    >
                      View reports
                    </button>
                  </div>
                  {data?.openReports?.length === 0 ? (
                    <div className="text-xs text-stone-400 py-4">Zero unresolved reports</div>
                  ) : (
                    data?.openReports?.map((rep: any) => (
                      <div key={rep.id} className="p-3 bg-white rounded-xl border border-stone-200 text-xs mb-2">
                        <div className="font-bold text-red-900">{rep.reason}</div>
                        <div className="text-stone-500">{rep.details}</div>
                      </div>
                    ))
                  )}
                </div>

              </div>
            </div>
          )}

          {/* TAB 2: SELLER APPLICATIONS QUEUE */}
          {activeTab === 'sellers' && (
            <div className="space-y-4">
              <h3 className="font-bold text-sm text-stone-900">{t.pendingApplications}</h3>

              {data?.pendingApplications?.length === 0 ? (
                <div className="text-center py-12 text-xs text-stone-500">
                  All seller applications have been reviewed!
                </div>
              ) : (
                data?.pendingApplications?.map((app: any) => (
                  <div
                    key={app.id}
                    className="p-5 bg-stone-50 rounded-2xl border border-stone-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-sm text-stone-900">{app.farmName}</h4>
                        <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-mono font-semibold">
                          {app.applicationStatus}
                        </span>
                      </div>
                      <div className="text-xs text-stone-600 mt-1 space-y-0.5">
                        <div>Location: <strong className="text-stone-800">{app.city}</strong> · Phone: <strong className="text-stone-800">{app.phone}</strong></div>
                        <div>Experience: {app.experienceYears} Years · Birds: {app.birdTypes?.join(', ')}</div>
                        {app.notes && <div className="text-stone-500 italic mt-1">"{app.notes}"</div>}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => handleSellerAction(app.id, 'approve')}
                        className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs font-bold transition-colors"
                      >
                        ✓ {t.approve}
                      </button>
                      <button
                        onClick={() => handleSellerAction(app.id, 'reject')}
                        className="px-4 py-2 bg-red-700 hover:bg-red-800 text-white rounded-xl text-xs font-bold transition-colors"
                      >
                        ✕ {t.reject}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 3: LISTINGS MODERATION QUEUE */}
          {activeTab === 'listings' && (
            <div className="space-y-4">
              <h3 className="font-bold text-sm text-stone-900">{t.pendingModeration}</h3>

              {data?.pendingListings?.length === 0 ? (
                <div className="text-center py-12 text-xs text-stone-500">
                  Zero listings waiting in moderation queue.
                </div>
              ) : (
                data?.pendingListings?.map((l: any) => (
                  <div
                    key={l.id}
                    className="p-4 bg-stone-50 rounded-2xl border border-stone-200 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={l.images?.[0] || '/src/assets/images/hero_aseel_rooster_1791697544720.jpg'}
                        alt={l.title}
                        className="w-14 h-14 rounded-xl object-cover bg-stone-200 shrink-0"
                      />
                      <div>
                        <div className="font-bold text-xs text-stone-900">{l.title}</div>
                        <div className="text-[11px] text-stone-500">Rs {l.priceMinorUnits?.toLocaleString()} · {l.city} · {l.images?.length} Photos</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => handleListingAction(l.id, 'approve')}
                        className="px-3.5 py-1.5 bg-emerald-800 text-white rounded-lg text-xs font-semibold"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleListingAction(l.id, 'reject')}
                        className="px-3.5 py-1.5 bg-red-700 text-white rounded-lg text-xs font-semibold"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 4: REPORTS QUEUE */}
          {activeTab === 'reports' && (
            <div className="space-y-3">
              <h3 className="font-bold text-sm text-stone-900">User Inquiries & Reports</h3>
              {data?.openReports?.map((r: any) => (
                <div
                  key={r.id}
                  className="p-4 bg-stone-50 rounded-2xl border border-stone-200 flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="font-bold text-xs text-red-900">{r.reason}</div>
                    <div className="text-xs text-stone-600">{r.details}</div>
                    <div className="text-[10px] text-stone-400 mt-1">Reported on {new Date(r.createdAt).toLocaleDateString()}</div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleReportAction(r.id, 'actioned')}
                      className="px-3 py-1.5 bg-emerald-800 text-white rounded-lg text-xs font-semibold"
                    >
                      Resolve & Action
                    </button>
                    <button
                      onClick={() => handleReportAction(r.id, 'dismissed')}
                      className="px-3 py-1.5 border border-stone-300 text-stone-700 hover:bg-stone-200 rounded-lg text-xs font-semibold"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 5: AUDIT LOGS */}
          {activeTab === 'audit' && (
            <div className="space-y-3">
              <h3 className="font-bold text-sm text-stone-900">{t.auditTrail}</h3>
              <div className="border border-stone-200 rounded-2xl overflow-hidden divide-y divide-stone-100 text-xs">
                {data?.recentAuditLogs?.map((log: any) => (
                  <div key={log.id} className="p-3 bg-white flex justify-between items-center gap-4">
                    <div>
                      <span className="font-bold text-stone-900 font-mono">{log.action}</span>
                      <span className="text-stone-400 mx-2">·</span>
                      <span className="text-stone-600">by {log.adminName}</span>
                    </div>
                    <span className="text-[11px] text-stone-400 font-mono shrink-0">
                      {new Date(log.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

    </div>
  );
};
