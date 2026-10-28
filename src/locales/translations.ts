/**
 * Complete English & Urdu Dictionaries for AseelBazaar
 * Fully localized for literacy-friendly and RTL/LTR seamless experience
 */

export type Language = 'en' | 'ur';

export interface Translations {
  appName: string;
  tagline: string;
  searchPlaceholder: string;
  voiceSearchPrompt: string;
  voiceListening: string;
  voiceProcessing: string;
  voiceMicPermissionTip: string;
  allCategories: string;
  verifiedSellers: string;
  savedListings: string;
  sellBirds: string;
  filterBy: string;
  clearFilters: string;
  priceRange: string;
  minPrice: string;
  maxPrice: string;
  city: string;
  allCities: string;
  breed: string;
  sex: string;
  allSexes: string;
  male: string;
  female: string;
  pair: string;
  chick: string;
  sortBy: string;
  sortRelevant: string;
  sortNewest: string;
  sortPriceLow: string;
  sortPriceHigh: string;
  currency: string;
  negotiable: string;
  fixedPrice: string;
  deliveryAvailable: string;
  pickupOnly: string;
  vaccinated: string;
  verifiedBadge: string;
  pendingReview: string;
  approved: string;
  rejected: string;
  suspended: string;
  available: string;
  sold: string;
  reserved: string;
  views: string;
  contactSeller: string;
  chatWithSeller: string;
  chatWhatsApp: string;
  callPhone: string;
  sendInquiry: string;
  reportListing: string;
  reportSubmitted: string;
  listingDetails: string;
  sellerDetails: string;
  farmLocation: string;
  experience: string;
  joined: string;
  dealsCompleted: string;
  saveFavorite: string;
  saved: string;
  noListingsFound: string;
  tryDifferentSearch: string;
  featuredBirds: string;
  recentlyAdded: string;
  browseBySpecies: string;
  buyerMode: string;
  sellerMode: string;
  adminMode: string;
  switchRole: string;
  loginRegister: string;
  enterPhone: string;
  sendOtp: string;
  enterOtp: string;
  verifyAndContinue: string;
  fullName: string;
  age: string;
  minAgeNotice: string;
  becomeSeller: string;
  sellerApplicationTitle: string;
  farmName: string;
  birdsBreeding: string;
  submitApplication: string;
  sellerPendingNotice: string;
  createListingTitle: string;
  uploadPhotosNotice: string;
  photosCountRequired: string;
  photosUploaded: string;
  addPhoto: string;
  title: string;
  description: string;
  publishListing: string;
  dashboard: string;
  myListings: string;
  activeListings: string;
  soldListings: string;
  adminDashboard: string;
  pendingApplications: string;
  pendingModeration: string;
  approve: string;
  reject: string;
  suspend: string;
  reasonForAction: string;
  auditTrail: string;
  settings: string;
  close: string;
  cancel: string;
  save: string;
  voiceAssistantTitle: string;
  voiceAssistantDesc: string;
  speakNow: string;
  typeQuery: string;
  audioGuide: string;
  installApp: string;
  installAppIosGuide: string;
  welcomeTitle: string;
  welcomeDesc: string;
  selectLanguage: string;
  chooseMode: string;
  startExploring: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    appName: 'AseelBazaar',
    tagline: 'Premium Marketplace for Poultry, Roosters, Pigeons & Aviary Birds',
    searchPlaceholder: 'Search Aseel roosters, parrots, pigeons, chicks...',
    voiceSearchPrompt: 'Tap microphone and speak in English, Urdu or Roman Urdu',
    voiceListening: 'Listening... Say your request (e.g., "Mianwali Aseel under 20,000")',
    voiceProcessing: 'Understanding request with Gemini AI...',
    voiceMicPermissionTip: 'Please allow microphone access or type your search below.',
    allCategories: 'All Categories',
    verifiedSellers: 'Verified Breeders',
    savedListings: 'Saved Birds',
    sellBirds: 'Post Listing',
    filterBy: 'Filter Results',
    clearFilters: 'Clear All',
    priceRange: 'Price Range',
    minPrice: 'Min Price',
    maxPrice: 'Max Price',
    city: 'City',
    allCities: 'All Pakistan',
    breed: 'Breed / Bloodline',
    sex: 'Sex / Gender',
    allSexes: 'All',
    male: 'Male (Nar)',
    female: 'Female (Madi)',
    pair: 'Pair (Jora)',
    chick: 'Chick (Chooza)',
    sortBy: 'Sort By',
    sortRelevant: 'Most Popular',
    sortNewest: 'Newest First',
    sortPriceLow: 'Price: Low to High',
    sortPriceHigh: 'Price: High to Low',
    currency: 'PKR',
    negotiable: 'Negotiable (Kami Beshi)',
    fixedPrice: 'Fixed Price',
    deliveryAvailable: 'Delivery Available',
    pickupOnly: 'Farm Pickup Only',
    vaccinated: 'Vaccinated & Healthy',
    verifiedBadge: 'Verified Breeder',
    pendingReview: 'Under Review',
    approved: 'Approved',
    rejected: 'Rejected',
    suspended: 'Suspended',
    available: 'Available',
    sold: 'Sold Out',
    reserved: 'Reserved',
    views: 'views',
    contactSeller: 'Contact Breeder',
    chatWithSeller: 'Chat with Seller',
    chatWhatsApp: 'WhatsApp Chat',
    callPhone: 'Direct Call',
    sendInquiry: 'Send Direct Inquiry',
    reportListing: 'Report Listing',
    reportSubmitted: 'Report submitted for review',
    listingDetails: 'Bird Details',
    sellerDetails: 'Breeder Information',
    farmLocation: 'Aviary / Farm Location',
    experience: 'Breeding Experience',
    joined: 'Member Since',
    dealsCompleted: 'Successful Deals',
    saveFavorite: 'Save to Favorites',
    saved: 'Saved',
    noListingsFound: 'No birds match your criteria',
    tryDifferentSearch: 'Try adjusting filters or searching for another species.',
    featuredBirds: 'Featured Prize Birds',
    recentlyAdded: 'Recently Added to Marketplace',
    browseBySpecies: 'Browse by Species',
    buyerMode: 'Buyer Mode',
    sellerMode: 'Seller Mode',
    adminMode: 'Admin Panel',
    switchRole: 'Switch Persona',
    loginRegister: 'Sign In / Register',
    enterPhone: 'Mobile Phone Number',
    sendOtp: 'Send OTP Code',
    enterOtp: 'Enter 4-Digit Code (Demo: 1234)',
    verifyAndContinue: 'Verify & Continue',
    fullName: 'Full Name',
    age: 'Age (Years)',
    minAgeNotice: 'Users must be 18+ to trade live poultry & birds.',
    becomeSeller: 'Apply for Seller Verification',
    sellerApplicationTitle: 'Breeder Verification Application',
    farmName: 'Aviary / Farm Name',
    birdsBreeding: 'Birds You Breed or Sell',
    submitApplication: 'Submit for Admin Approval',
    sellerPendingNotice: 'Your seller verification is pending admin review. You can publish once approved.',
    createListingTitle: 'Create New Bird Listing',
    uploadPhotosNotice: 'Exactly 4 or 5 clear photos required. Show face, side profile, and full body.',
    photosCountRequired: '4–5 Photos Required',
    photosUploaded: 'photos uploaded',
    addPhoto: 'Add Photo',
    title: 'Listing Title',
    description: 'Description & Pedigree Details',
    publishListing: 'Submit Listing',
    dashboard: 'Seller Center',
    myListings: 'My Bird Inventory',
    activeListings: 'Active Listings',
    soldListings: 'Sold Listings',
    adminDashboard: 'Platform Administration',
    pendingApplications: 'Pending Seller Applications',
    pendingModeration: 'Listings Awaiting Moderation',
    approve: 'Approve',
    reject: 'Reject',
    suspend: 'Suspend',
    reasonForAction: 'Reason / Notes',
    auditTrail: 'Audit Log',
    settings: 'Settings',
    close: 'Close',
    cancel: 'Cancel',
    save: 'Save Changes',
    voiceAssistantTitle: 'AseelBazaar AI Voice Search',
    voiceAssistantDesc: 'Speak naturally in English or Urdu to find the right birds.',
    speakNow: 'Speak Now',
    typeQuery: 'Or type search query',
    audioGuide: 'Listen to Voice Guidance',
    installApp: 'Install App (PWA)',
    installAppIosGuide: 'Tap Share in Safari and choose "Add to Home Screen"',
    welcomeTitle: 'Welcome to AseelBazaar',
    welcomeDesc: 'The trusted marketplace for genuine Aseel roosters, fancy pigeons, parrots, and poultry across Pakistan.',
    selectLanguage: 'Choose Language / زبان کا انتخاب',
    chooseMode: 'How will you use the app?',
    startExploring: 'Enter Marketplace',
  },
  ur: {
    appName: 'اصیل بازار',
    tagline: 'پرندوں، اصیل مرغوں، کبوتروں اور طوطوں کی مستند و محفوظ مارکیٹ',
    searchPlaceholder: 'اصیل مرغا، طوطے، کبوتر، چوزے یا شہر تلاش کریں...',
    voiceSearchPrompt: 'مائیکروفون دبائیں اور اردو یا رومن اردو میں بولیں',
    voiceListening: 'سن رہے ہیں... اپنی پسند بتائیں (مثلاً "میانوالی اصیل مرغا 20 ہزار تک")',
    voiceProcessing: 'جیمینائی اے آئی آپ کی آواز سمجھ رہا ہے...',
    voiceMicPermissionTip: 'برائے مہربانی مائیکروفون کی اجازت دیں یا نیچے لکھ کر تلاش کریں۔',
    allCategories: 'تمام اقسام',
    verifiedSellers: 'تصدیق شدہ بریڈرز',
    savedListings: 'پسندیدہ پرندے',
    sellBirds: 'اشتہار لگائیں',
    filterBy: 'فلٹرز لگائیں',
    clearFilters: 'تمام فلٹرز ختم کریں',
    priceRange: 'قیمت کی حد',
    minPrice: 'کم سے کم قیمت',
    maxPrice: 'زیادہ سے زیادہ قیمت',
    city: 'شہر',
    allCities: 'تمام پاکستان',
    breed: 'نسل / بلڈ لائن',
    sex: 'جنس',
    allSexes: 'سب',
    male: 'نر (مرغا / میل)',
    female: 'مادی (مرغی / فی میل)',
    pair: 'جوڑا',
    chick: 'چوزہ',
    sortBy: 'ترتیب دیں',
    sortRelevant: 'سب سے مقبول',
    sortNewest: 'تازہ ترین پہلے',
    sortPriceLow: 'قیمت: کم سے زیادہ',
    sortPriceHigh: 'قیمت: زیادہ سے کم',
    currency: 'روپے',
    negotiable: 'کمی بیشی ممکن ہے',
    fixedPrice: 'فکسڈ ریٹ',
    deliveryAvailable: 'ڈیلیوری کی سہولت موجود ہے',
    pickupOnly: 'صرف فارم سے وزٹ کر کے لیں',
    vaccinated: 'ویکسین شدہ اور تندرست',
    verifiedBadge: 'تصدیق شدہ فارمر',
    pendingReview: 'زیرِ جائزہ',
    approved: 'منظور شدہ',
    rejected: 'مسترد شدہ',
    suspended: 'معطل',
    available: 'دستیاب ہے',
    sold: 'فروخت ہو گیا',
    reserved: 'بُک ہو چکا',
    views: 'مرتبہ دیکھا گیا',
    contactSeller: 'بیچنے والے سے رابطہ',
    chatWithSeller: 'سیلر سے چیٹ کریں',
    chatWhatsApp: 'واٹس ایپ پر رابطہ',
    callPhone: 'فون کال کریں',
    sendInquiry: 'پیغام بھیجیں',
    reportListing: 'اشتہار کی شکایت کریں',
    reportSubmitted: 'شکایت موصول ہو گئی۔ انتظامیہ جائزہ لے گی۔',
    listingDetails: 'پرندے کی تفصیلات',
    sellerDetails: 'بیچنے والے کی معلومات',
    farmLocation: 'فارم یا ایویری کا مقام',
    experience: 'بریڈنگ کا تجربہ',
    joined: 'شامل ہونے کی تاریخ',
    dealsCompleted: 'کامیاب ڈیلز',
    saveFavorite: 'پسندیدہ میں شامل کریں',
    saved: 'محفوظ ہے',
    noListingsFound: 'کوئی اشتہار نہیں ملا',
    tryDifferentSearch: 'کوئی اور نام یا قیمت تبدیل کر کے تلاش کریں۔',
    featuredBirds: 'خاص اور نایاب پرندے',
    recentlyAdded: 'تازہ ترین شامل کردہ اشتہارات',
    browseBySpecies: 'اقسام کے لحاظ سے دیکھیں',
    buyerMode: 'خریدار موڈ',
    sellerMode: 'بیچنے والا موڈ',
    adminMode: 'ایڈمن ڈیش بورڈ',
    switchRole: 'آئی ڈی تبدیل کریں',
    loginRegister: 'لاگ اِن / نیا اکاؤنٹ',
    enterPhone: 'موبائل فون نمبر',
    sendOtp: 'او ٹی پی کوڈ بھیجیں',
    enterOtp: '4 ہندسوں کا کوڈ درج کریں (ٹیسٹ کوڈ: 1234)',
    verifyAndContinue: 'تصدیق کر کے آگے بڑھیں',
    fullName: 'پورا نام',
    age: 'عمر (سال)',
    minAgeNotice: 'پرندوں کی خرید و فروخت کے لیے عمر کم از کم 18 سال ہونی چاہیے۔',
    becomeSeller: 'سیلر بننے کے لیے درخواست دیں',
    sellerApplicationTitle: 'بریڈر کی تصدیق کی درخواست',
    farmName: 'فارم یا دکان کا نام',
    birdsBreeding: 'کون سے پرندے رکھتے ہیں',
    submitApplication: 'ایڈمن کو درخواست جمع کروائیں',
    sellerPendingNotice: 'آپ کی سیلر درخواست زیرِ جائزہ ہے۔ ایڈمن کی منظوری کے بعد اشتہار شائع ہوگا۔',
    createListingTitle: 'نیا اشتہار لگائیں',
    uploadPhotosNotice: 'اشتہار کے لیے لازمی 4 یا 5 واضح تصاویر لگائیں (چہرہ، قد اور پر واضح ہوں)۔',
    photosCountRequired: '4 یا 5 تصاویر ضروری ہیں',
    photosUploaded: 'تصاویر لگ چکی ہیں',
    addPhoto: 'تصویر شامل کریں',
    title: 'اشتہار کا عنوان',
    description: 'تفصیل، نسل اور بلڈ لائن کی تاریخ',
    publishListing: 'اشتہار جمع کروائیں',
    dashboard: 'سیلر سینٹر',
    myListings: 'میرے پرندے',
    activeListings: 'فعال اشتہارات',
    soldListings: 'فروخت شدہ',
    adminDashboard: 'انتظامی ڈیش بورڈ',
    pendingApplications: 'زیرِ التواء سیلر درخواستیں',
    pendingModeration: 'زیرِ جائزہ اشتہارات',
    approve: 'منظور کریں',
    reject: 'مسترد کریں',
    suspend: 'معطل کریں',
    reasonForAction: 'وجہ یا تفصیل',
    auditTrail: 'سیکیورٹی آڈٹ لاگ',
    settings: 'سیٹنگز',
    close: 'بند کریں',
    cancel: 'منسوخ',
    save: 'محفوظ کریں',
    voiceAssistantTitle: 'اصیل بازار آواز سے تلاش (AI)',
    voiceAssistantDesc: 'مائیکروفون دبائیں اور آرام سے اردو یا انگریزی میں بولیں۔',
    speakNow: 'اب بولیں',
    typeQuery: 'یا یہاں لکھ کر تلاش کریں',
    audioGuide: 'ہدایات سنیں',
    installApp: 'موبائل ایپ انسٹال کریں',
    installAppIosGuide: 'سفاری کے شیئر بٹن سے "Add to Home Screen" منتخب کریں',
    welcomeTitle: 'اصیل بازار میں خوش آمدید',
    welcomeDesc: 'پاکستان بھر سے اصیل مرغوں، کبوتروں، طوطوں اور پولٹری کے شوقین افراد کی سب سے آسان و قابلِ اعتماد مارکیٹ۔',
    selectLanguage: 'زبان کا انتخاب کریں',
    chooseMode: 'آپ ایپ کس مقصد کے لیے استعمال کریں گے؟',
    startExploring: 'مارکیٹ دیکھیں',
  },
};
