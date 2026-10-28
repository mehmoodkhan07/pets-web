/**
 * AseelBazaar Application State Context
 * Handles bilingual state, user persona, voice assistant, navigation, and speech synthesis
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations, Language, Translations } from '../locales/translations.ts';

export interface UserProfile {
  id: string;
  fullName: string;
  phoneNumber: string;
  age: number;
  preferredLanguage: Language;
  preferredMode: 'buyer' | 'seller';
  avatarUrl?: string;
  city: string;
  region: string;
  isAdmin: boolean;
}

export interface SellerProfileData {
  id: string;
  userId: string;
  publicUsername: string;
  storeName: string;
  storeDescription: string;
  verificationStatus: 'pending' | 'approved' | 'rejected' | 'suspended';
  verifiedAt?: string;
  whatsappEnabled: boolean;
  phonePublic: boolean;
  farmLocation: string;
  rating: number;
  totalDeals: number;
}

export interface ListingItem {
  id: string;
  sellerId: string;
  title: string;
  titleUr?: string;
  slug: string;
  speciesId: string;
  speciesKey: string;
  breed: string;
  sex: 'male' | 'female' | 'pair' | 'chick' | 'unknown' | 'na';
  ageText: string;
  description: string;
  priceMinorUnits: number;
  currency: 'PKR';
  city: string;
  region: string;
  negotiable: boolean;
  deliveryAvailable: boolean;
  quantity: number;
  healthVaccinated: boolean;
  availabilityStatus: 'available' | 'reserved' | 'sold';
  moderationStatus: 'approved' | 'pending' | 'rejected' | 'suspended';
  viewsCount: number;
  images: string[];
  sellerName?: string;
  sellerRating?: number;
  sellerVerified?: boolean;
  sellerDeals?: number;
  sellerLocation?: string;
  sellerWhatsapp?: boolean;
  sellerPhone?: string | null;
  createdAt: string;
}

export interface CategoryItem {
  id: string;
  canonicalKey: string;
  labelEn: string;
  labelUr: string;
  iconName: string;
  activeCount?: number;
}

export interface SearchFilters {
  search: string;
  category: string;
  minPrice?: number;
  maxPrice?: number;
  city: string;
  breed: string;
  sex: string;
  verifiedOnly: boolean;
  sort: string;
}

interface AppContextType {
  language: Language;
  t: Translations;
  setLanguage: (lang: Language) => void;
  currentUser: UserProfile | null;
  sellerProfile: SellerProfileData | null;
  isAdmin: boolean;
  refreshUser: () => Promise<void>;
  switchRole: (role: 'buyer' | 'seller' | 'admin') => Promise<void>;
  
  // Navigation
  activeView: 'home' | 'search' | 'create_listing' | 'seller_dashboard' | 'admin' | 'favorites';
  setActiveView: (view: 'home' | 'search' | 'create_listing' | 'seller_dashboard' | 'admin' | 'favorites') => void;
  
  // Modals & Detailed Views
  selectedListing: ListingItem | null;
  setSelectedListing: (listing: ListingItem | null) => void;
  selectedSellerStore: string | null;
  setSelectedSellerStore: (username: string | null) => void;
  showAuthModal: boolean;
  setShowAuthModal: (open: boolean) => void;
  showSellerApplyModal: boolean;
  setShowSellerApplyModal: (open: boolean) => void;
  showWelcomeModal: boolean;
  setShowWelcomeModal: (open: boolean) => void;
  
  // Search & Filter State
  filters: SearchFilters;
  setFilters: React.Dispatch<React.SetStateAction<SearchFilters>>;
  updateFilter: (key: keyof SearchFilters, value: any) => void;
  resetFilters: () => void;
  
  // Favorites / Wishlist
  favoriteIds: string[];
  toggleFavorite: (listingId: string) => Promise<void>;
  isFavorite: (listingId: string) => boolean;
  clearAllFavorites: () => void;
  
  // Voice Assistant
  voiceModalOpen: boolean;
  setVoiceModalOpen: (open: boolean) => void;
  applyVoiceIntent: (intent: any) => void;
  speakText: (text: string) => void;
  isSpeaking: boolean;
  stopSpeaking: () => void;
}

const defaultFilters: SearchFilters = {
  search: '',
  category: 'all',
  city: 'all',
  breed: 'all',
  sex: 'all',
  verifiedOnly: false,
  sort: 'relevant',
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem('aseelbazaar_lang') as Language) || 'ur';
  });
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [sellerProfile, setSellerProfile] = useState<SellerProfileData | null>(null);
  const [activeView, setActiveView] = useState<'home' | 'search' | 'create_listing' | 'seller_dashboard' | 'admin' | 'favorites'>('home');
  const [selectedListing, setSelectedListing] = useState<ListingItem | null>(null);
  const [selectedSellerStore, setSelectedSellerStore] = useState<string | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showSellerApplyModal, setShowSellerApplyModal] = useState(false);
  const [showWelcomeModal, setShowWelcomeModal] = useState(() => {
    return !localStorage.getItem('aseelbazaar_onboarded');
  });
  const [filters, setFilters] = useState<SearchFilters>(defaultFilters);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('aseelbazaar_wishlist');
      if (saved !== null) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      console.error('Failed to load wishlist from localStorage:', e);
    }
    return ['listing-1', 'listing-2'];
  });
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const t = translations[language];

  // Sync RTL / LTR document attributes
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ur' ? 'rtl' : 'ltr';
    localStorage.setItem('aseelbazaar_lang', language);
  }, [language]);

  // Persist Wishlist across sessions in localStorage
  useEffect(() => {
    try {
      localStorage.setItem('aseelbazaar_wishlist', JSON.stringify(favoriteIds));
    } catch (e) {
      console.error('Failed to save wishlist to localStorage:', e);
    }
  }, [favoriteIds]);

  const setLanguage = (newLang: Language) => {
    setLanguageState(newLang);
    if (currentUser) {
      fetch('/api/auth/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ preferredLanguage: newLang }),
      }).catch(console.error);
    }
  };

  // Fetch current session and sync favorites
  const refreshUser = async () => {
    try {
      const res = await fetch('/api/auth/me');
      if (res.ok) {
        const data = await res.json();
        setCurrentUser(data.user);
        setSellerProfile(data.sellerProfile);
        if (data.user?.preferredLanguage) {
          setLanguageState(data.user.preferredLanguage);
        }
      }
    } catch (err) {
      console.error('Failed to load user session:', err);
    }
  };

  const refreshFavorites = async () => {
    try {
      const res = await fetch('/api/favorites');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.favoriteIds) && data.favoriteIds.length > 0) {
          // Merge server favorites with local favorites
          setFavoriteIds(prev => Array.from(new Set([...prev, ...data.favoriteIds])));
        }
      }
    } catch (err) {
      console.error('Failed to load favorites:', err);
    }
  };

  useEffect(() => {
    refreshUser();
    refreshFavorites();
  }, []);

  const switchRole = async (role: 'buyer' | 'seller' | 'admin') => {
    try {
      const res = await fetch('/api/auth/switch-role', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role }),
      });
      if (res.ok) {
        const data = await res.json();
        setCurrentUser(data.user);
        setSellerProfile(data.sellerProfile);
        refreshFavorites();
        if (role === 'admin') setActiveView('admin');
        else if (role === 'seller') setActiveView('seller_dashboard');
        else setActiveView('home');
      }
    } catch (err) {
      console.error('Role switch error:', err);
    }
  };

  const updateFilter = (key: keyof SearchFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters(defaultFilters);
  };

  const toggleFavorite = async (listingId: string) => {
    const isCurrentlySaved = favoriteIds.includes(listingId);
    // Instant optimistic update with localStorage persistence
    const updated = isCurrentlySaved
      ? favoriteIds.filter(id => id !== listingId)
      : [...favoriteIds, listingId];
    
    setFavoriteIds(updated);
    try {
      localStorage.setItem('aseelbazaar_wishlist', JSON.stringify(updated));
    } catch {}

    try {
      const method = isCurrentlySaved ? 'DELETE' : 'POST';
      const endpoint = isCurrentlySaved ? `/api/favorites/${listingId}` : '/api/favorites';
      await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: isCurrentlySaved ? undefined : JSON.stringify({ listingId }),
      });
    } catch (err) {
      console.error('Favorite toggle error:', err);
    }
  };

  const isFavorite = (listingId: string) => favoriteIds.includes(listingId);

  const clearAllFavorites = () => {
    setFavoriteIds([]);
    try {
      localStorage.setItem('aseelbazaar_wishlist', JSON.stringify([]));
    } catch {}
  };

  // Audio Guidance Speech Synthesis (Urdu / English)
  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'ur' ? 'ur-PK' : 'en-US';
    utterance.rate = 0.95;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const applyVoiceIntent = (intent: any) => {
    if (!intent) return;
    const newFilters: Partial<SearchFilters> = {};

    if (intent.categoryKey) {
      newFilters.category = intent.categoryKey;
    } else if (intent.species && intent.species.length > 0) {
      newFilters.category = intent.species[0];
    }

    if (intent.city) newFilters.city = intent.city;
    if (intent.breed) newFilters.breed = intent.breed;
    if (intent.sex) newFilters.sex = intent.sex;
    if (intent.minPrice) newFilters.minPrice = intent.minPrice;
    if (intent.maxPrice) newFilters.maxPrice = intent.maxPrice;
    if (intent.verifiedOnly !== undefined) newFilters.verifiedOnly = intent.verifiedOnly;
    if (intent.sort) newFilters.sort = intent.sort;

    setFilters(prev => ({ ...prev, ...newFilters }));
    setActiveView('search');

    // Spoken feedback in selected language
    const feedback = language === 'ur' ? intent.friendlyExplanationUr : intent.friendlyExplanationEn;
    if (feedback) {
      speakText(feedback);
    }
  };

  return (
    <AppContext.Provider
      value={{
        language,
        t,
        setLanguage,
        currentUser,
        sellerProfile,
        isAdmin: currentUser?.isAdmin || false,
        refreshUser,
        switchRole,
        activeView,
        setActiveView,
        selectedListing,
        setSelectedListing,
        selectedSellerStore,
        setSelectedSellerStore,
        showAuthModal,
        setShowAuthModal,
        showSellerApplyModal,
        setShowSellerApplyModal,
        showWelcomeModal,
        setShowWelcomeModal,
        filters,
        setFilters,
        updateFilter,
        resetFilters,
        favoriteIds,
        toggleFavorite,
        isFavorite,
        clearAllFavorites,
        voiceModalOpen,
        setVoiceModalOpen,
        applyVoiceIntent,
        speakText,
        isSpeaking,
        stopSpeaking,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
