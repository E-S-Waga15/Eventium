export type Language = 'en' | 'ar' | 'zh' | 'ru' | 'hi' | 'fr';

interface TranslationKeys {
  // Navigation
  home: string;
  events: string;
  upcomingEvents: string;
  documentedEvents: string;
  organizers: string;
  about: string;
  login: string;
  logout: string;
  dashboard: string;
  profile: string;
  settings: string;

  // Hero Section
  heroTitle: string;
  heroSubtitle: string;
  searchPlaceholder: string;
  exploreEvents: string;
  getStarted: string;
  learnMore: string;

  // Event Categories
  categories: string;
  industrial: string;
  agricultural: string;
  food: string;
  government: string;
  employment: string;
  educational: string;
  commercial: string;
  technical: string;
  realEstate: string;

  // Filters
  filterBy: string;
  location: string;
  date: string;
  category: string;
  eventType: string;
  allLocations: string;
  allCategories: string;
  clearFilters: string;
  applyFilters: string;
  view: string;
  viewMode: string;

  // Event Card
  viewDetails: string;
  register: string;
  addToCalendar: string;
  share: string;
  bookmarked: string;
  bookmark: string;
  free: string;
  paid: string;
  private: string;
  featured: string;

  // Event Details
  eventDetails: string;
  organizer: string;
  venue: string;
  duration: string;
  schedule: string;
  participants: string;
  gallery: string;
  registerNow: string;
  backToEvents: string;
  eventOrganizer: string;
  visitWebsite: string;
  targetAudience: string;

  // Subscription Plans
  subscriptionPlans: string;
  choosePlan: string;

  threeMonths: string;
  oneYear: string;
  lifetime: string;
  selectPlan: string;
  currentPlan: string;
  upgradePlan: string;

  // Plan Details
  freePlanTitle: string;
  freePlanFeatures: string;
  threeMonthsPlanTitle: string;
  threeMonthsPlanPrice: string;
  threeMonthsPlanFeatures: string;
  oneYearPlanTitle: string;
  oneYearPlanPrice: string;
  oneYearPlanFeatures: string;
  lifetimePlanTitle: string;
  lifetimePlanPrice: string;
  lifetimePlanFeatures: string;

  // Plan Features
  unlimitedEvents: string;
  unlimitedContacts: string;
  eventsCount: string;
  contactsCount: string;
  qrScanning: string;
  analyticsReports: string;
  meetingRequests: string;
  prioritySupport: string;

  // Visitor Dashboard
  visitorDashboard: string;
  myEvents: string;
  upcomingBookings: string;
  pastEvents: string;
  myBookmarks: string;
  accountSettings: string;
  welcomeBack: string;
  overview: string;

  // Admin/Organizer Dashboard
  adminDashboard: string;
  createEvent: string;
  manageEvents: string;
  viewAnalytics: string;
  attendees: string;
  qrScans: string;

  reports: string;
  totalEvents: string;
  totalAttendees: string;

  // Loyalty Program
  loyaltyProgram: string;
  yourPoints: string;
  scanQR: string;
  earnPoints: string;
  prizes: string;
  pointsEarned: string;
  redeemPoints: string;

  // Meetings
  requestMeeting: string;
  scheduleMeeting: string;
  meetingWith: string;
  selectTimeSlot: string;
  confirmMeeting: string;
  meetingRequested: string;
  viewMeetings: string;
  upcomingMeetings: string;

  // Chat Bot
  chatWithUs: string;
  howCanWeHelp: string;
  askQuestion: string;
  onlineNow: string;
  eventiumAssistant: string;

  // Common
  save: string;
  cancel: string;
  submit: string;
  delete: string;
  edit: string;

  loading: string;
  error: string;
  success: string;
  confirm: string;
  back: string;
  next: string;
  previous: string;
  search: string;

  // Form Fields
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  message: string;
  description: string;
  title: string;

  // Messages
  loginSuccess: string;
  registerSuccess: string;
  eventBookmarked: string;
  eventRegistered: string;
  fillAllFields: string;
  operationSuccess: string;

  // Payment
  proceedToPayment: string;
  paymentMethod: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  payNow: string;

  // Time
  today: string;
  tomorrow: string;
  yesterday: string;
  thisWeek: string;
  thisMonth: string;

  // Stats
  from: string;
  to: string;
  lastMonth: string;
  foundResults: string;
  results: string;

  // Locations
  dubai: string;
  riyadh: string;
  cairo: string;
  doha: string;
  amman: string;
  abuDhabi: string;

  // Additional translations
  backToHome: string;
  eventNotFound: string;
  goHome: string;
  freeEntry: string;
  paidEntry: string;
  privateEvent: string;

  scheduleAnnouncedSoon: string;
  participantListUpdatedSoon: string;
  galleryAvailableAfter: string;
  pleaseFillDetails: string;
  linkCopied: string;
  bookmarkRemoved: string;
  completePayment: string;
  enterPaymentDetails: string;
  paymentSecure: string;
  creditDebitCard: string;
  nameOnCard: string;
  orderSummary: string;
  subtotal: string;
  tax: string;
  total: string;
  byClickingPay: string;
  processing: string;
  readyToDiscover: string;
  joinThousands: string;
  browseEvents: string;
  createAccount: string;
  connectingPeople: string;
  aboutUsDescription: string;
  activeUsers: string;
  eventsHosted: string;
  successRate: string;
  industryAwards: string;
  ourMission: string;
  ourMissionDesc: string;
  ourVision: string;
  ourVisionDesc: string;
  ourValues: string;
  ourValuesDesc: string;
  whatDrivesUs: string;
  whatDrivesUsDesc: string;
  ourStory: string;
  buildingBridges: string;
  ourStoryDesc1: string;
  ourStoryDesc2: string;
  ourStoryDesc3: string;
  meetOurTeam: string;
  teamDescription: string;
  readyToGetStarted: string;
  joinThousandsToday: string;
  exploreEventsAcross: string;
  dontMissOut: string;
  freeForever: string;
  eventsAccess: string;
  pointsToNextReward: string;
  readyToScan: string;
  positionQRCode: string;
  startScanning: string;
  totalPoints: string;
  scanHistory: string;
  scans: string;
  booth: string;
  tipsEarnMorePoints: string;
  scanQRAtBooth: string;
  answerInteractiveQuestions: string;
  viewPromotionalMaterials: string;
  everyPointBringsCloser: string;
  meetingDetails: string;
  recipientType: string;
  recipientName: string;
  enterCompanyName: string;
  time: string;
  durationMinutes: string;
  minutes: string;
  meetingType: string;
  inPerson: string;
  virtual: string;
  meetingLink: string;
  meetingRoom: string;
  addNotes: string;
  scheduledMeetings: string;
  tipsEffectiveMeetings: string;
  defineAgenda: string;
  bePunctual: string;
  prepareQuestions: string;
  manageYourEvents: string;
  qrScansToday: string;
  fillRequiredFields: string;
  eventCreatedSuccess: string;
  exhibitor: string;
  visitor: string;
 
  openInGoogleMaps: string;
  eventName: string;
  status: string;
  actions: string;
  upcoming: string;
  completed: string;
  viewAndManage: string;
  eventPerformance: string;
  topPerformingEvents: string;
  engagementMetrics: string;
  keyEngagementIndicators: string;
  averageVisitDuration: string;
  boothsVisited: string;
  returnVisitors: string;
  manageAttendees: string;

  qrScanActivity: string;
  realTimeBoothEngagement: string;

  hourlyDistribution: string;
  qrScansByHour: string;
  generateDetailedReports: string;
  visitorReport: string;
  demographicsDurationEngagement: string;
  exhibitorReport: string;
  boothPerformanceLeads: string;
  financialReport: string;
  revenueExpensesROI: string;
  engagementReport: string;
  qrScansMeetingsInteractions: string;
  generateReport: string;
  fillDetailsToCreate: string;
  eventTitle: string;
  fromLastMonth: string;
  allMyEvents: string;
  viewAndManageRegistrations: string;
  registered: string;
  choosePlanFitsNeeds: string;
  current: string;
  additionalContactPackages: string;
  boostNetworkingCapabilities: string;
  contacts: string;
  purchase: string;

  scanQRCodesEarnPoints: string;
  totalPointsEarned: string;
  qrCodeScans: string;
  eventAttendance: string;

  redeemPointsForRewards: string;
  freeEventPass: string;
  vipLoungeAccess: string;
  premiumUpgrade: string;
  redeem: string;
  locked: string;
  points: string;
  [key: string]: string | Record<string, string>;
}

type Translations = {
  [key in Language]: TranslationKeys;
};

export const translations: Translations = {
  en: {
    // Navigation
    home: 'Home',
    events: 'Events',
    upcomingEvents: 'Upcoming Events',
    documentedEvents: 'Documented Events',
    organizers: 'Organizers',
    about: 'About Us',
    login: 'Login',
    logout: 'Logout',
    dashboard: 'Dashboard',
    profile: 'Profile',
    settings: 'Settings',

    // Hero Section
    heroTitle: 'Discover Amazing Events & Exhibitions',
    heroSubtitle: 'Connect with world-class events, exhibitions, and conferences',
    searchPlaceholder: 'Search for events, locations, or categories...',
    exploreEvents: 'Explore Events',
    getStarted: 'Get Started',
    learnMore: 'Learn More',

    // Event Categories
    categories: 'Categories',
    industrial: 'Industrial',
    agricultural: 'Agricultural',
    food: 'Food & Beverage',
    government: 'Government',
    employment: 'Employment',
    educational: 'Educational',
    commercial: 'Commercial',
    technical: 'Technical',
    realEstate: 'Real Estate',

    // Filters
    filterBy: 'Filter By',
    location: 'Location',
    date: 'Date',
    category: 'Category',
    eventType: 'Event Type',
    allLocations: 'All Locations',
    allCategories: 'All Categories',
    clearFilters: 'Clear Filters',
    applyFilters: 'Apply Filters',
    view: 'View',
    viewMode: 'View Mode',

    // Event Card
    viewDetails: 'View Details',
    register: 'Register',
    addToCalendar: 'Add to Calendar',
    share: 'Share',
    bookmarked: 'Bookmarked',
    bookmark: 'Bookmark',
    free: 'Free',
    paid: 'Paid',
    private: 'Private',
    featured: 'Featured',

    // Event Details
    eventDetails: 'Event Details',

    venue: 'Venue',
    duration: 'Duration',
    schedule: 'Schedule',
    participants: 'Participants',
    gallery: 'Gallery',
    registerNow: 'Register Now',
    backToEvents: 'Back to Events',
    eventOrganizer: 'Event Organizer',
    visitWebsite: 'Visit Website',
    targetAudience: 'Target Audience',

    // Subscription Plans
    subscriptionPlans: 'Subscription Plans',
    choosePlan: 'Choose Your Plan',

    threeMonths: '3 Months',
    oneYear: '1 Year',
    lifetime: 'Lifetime',
    selectPlan: 'Select Plan',
    currentPlan: 'Current Plan',
    upgradePlan: 'Upgrade Plan',

    // Plan Details
    freePlanTitle: 'Free Trial',
    freePlanFeatures: '1 event • 5 contact attempts',
    threeMonthsPlanTitle: '3 Months Pro',
    threeMonthsPlanPrice: '$29',
    threeMonthsPlanFeatures: '15 events • 100 contacts',
    oneYearPlanTitle: 'Annual Pro',
    oneYearPlanPrice: '$99',
    oneYearPlanFeatures: '50 events • 500 contacts',
    lifetimePlanTitle: 'Lifetime Access',
    lifetimePlanPrice: '$299',
    lifetimePlanFeatures: 'Unlimited events • Unlimited contacts',

    // Plan Features
    unlimitedEvents: 'Unlimited Events',
    unlimitedContacts: 'Unlimited Contacts',
    eventsCount: 'events',
    contactsCount: 'contact attempts',
    qrScanning: 'QR Code Scanning',
    analyticsReports: 'Analytics & Reports',
    meetingRequests: 'Meeting Requests',
    prioritySupport: 'Priority Support',

    // Visitor Dashboard
    visitorDashboard: 'Visitor Dashboard',
    myEvents: 'My Events',
    upcomingBookings: 'Upcoming Bookings',
    pastEvents: 'Past Events',
    myBookmarks: 'My Bookmarks',
    accountSettings: 'Account Settings',
    welcomeBack: 'Welcome back',
    overview: 'Overview',

    // Admin/Organizer Dashboard
    adminDashboard: 'Organizer Dashboard',
    createEvent: 'Create Event',
    manageEvents: 'Manage Events',
    viewAnalytics: 'View Analytics',
    attendees: 'Attendees',
    qrScans: 'QR Scans',

    reports: 'Reports',
    totalEvents: 'Total Events',
    totalAttendees: 'Total Attendees',

    // Loyalty Program
    loyaltyProgram: 'Loyalty Program',
    yourPoints: 'Your Points',
    scanQR: 'Scan QR Code',
    earnPoints: 'Earn Points',
    prizes: 'Distinguished Visitor Prizes',
    pointsEarned: 'Points Earned',
    redeemPoints: 'Redeem Points',

    // Meetings
    requestMeeting: 'Request Meeting',
    scheduleMeeting: 'Schedule Meeting',
    meetingWith: 'Meeting with',
    selectTimeSlot: 'Select Time Slot',
    confirmMeeting: 'Confirm Meeting',
    meetingRequested: 'Meeting requested successfully!',
    viewMeetings: 'View Meetings',
    upcomingMeetings: 'Upcoming Meetings',

    // Chat Bot
    chatWithUs: 'Chat with Us',
    howCanWeHelp: 'How can we help you today?',
    askQuestion: 'Ask a question...',
    onlineNow: 'Online now',
    eventiumAssistant: 'Eventium Assistant',

    // Common

    cancel: 'Cancel',
    submit: 'Submit',
    delete: 'Delete',
    edit: 'Edit',

    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    confirm: 'Confirm',
    back: 'Back',
    next: 'Next',
    previous: 'Previous',
    search: 'Search',

    // Form Fields
    fullName: 'Full Name',
    email: 'Email',
    phone: 'Phone Number',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    message: 'Message',
    description: 'Description',
    title: 'Title',

    // Messages
    loginSuccess: 'Login successful!',
    registerSuccess: 'Registration successful!',
    eventBookmarked: 'Event bookmarked!',
    eventRegistered: 'Successfully registered for event!',
    fillAllFields: 'Please fill in all fields',
    operationSuccess: 'Operation completed successfully!',

    // Payment
    proceedToPayment: 'Proceed to Payment',
    paymentMethod: 'Payment Method',
    cardNumber: 'Card Number',
    expiryDate: 'Expiry Date',
    cvv: 'CVV',
    payNow: 'Pay Now',

    // Time
    today: 'Today',
    tomorrow: 'Tomorrow',
    yesterday: 'Yesterday',
    thisWeek: 'This Week',
    thisMonth: 'This Month',

    // Stats
    from: 'from',
    to: 'to',
    lastMonth: 'last month',
    foundResults: 'Found',
    results: 'results',

    // Locations
    dubai: 'Dubai, UAE',
    riyadh: 'Riyadh, Saudi Arabia',
    cairo: 'Cairo, Egypt',
    doha: 'Doha, Qatar',
    amman: 'Amman, Jordan',
    abuDhabi: 'Abu Dhabi, UAE',

    // Additional translations
    backToHome: 'Back to Home',
    eventNotFound: 'Event not found',
    goHome: 'Go Home',
    freeEntry: 'Free Entry',
    paidEntry: 'Paid Entry',
    privateEvent: 'Private Event',

    scheduleAnnouncedSoon: 'Schedule will be announced soon',
    participantListUpdatedSoon: 'Participant list will be updated soon',
    galleryAvailableAfter: 'Gallery will be available after the event',
    pleaseFillDetails: 'Please fill in your details to register for this event',
    linkCopied: 'Link copied to clipboard!',
    bookmarkRemoved: 'Bookmark removed',
    completePayment: 'Complete Payment',
    enterPaymentDetails: 'Enter your payment details to complete your subscription',
    paymentSecure: 'All payment information is secure and encrypted. We don\'t store your card details.',
    creditDebitCard: 'Credit/Debit Card',
    nameOnCard: 'Name on Card',
    orderSummary: 'Order Summary',
    subtotal: 'Subtotal',
    tax: 'Tax',
    total: 'Total',
    byClickingPay: 'By clicking "Pay Now", you agree to our Terms of Service and Privacy Policy',
    processing: 'Processing...',
    readyToDiscover: 'Ready to Discover Amazing Events?',
    joinThousands: 'Join thousands of visitors and organizers on Eventium',
    browseEvents: 'Browse Events',
    createAccount: 'Create Account',
    connectingPeople: 'Connecting People Through Events',
    aboutUsDescription: 'Eventium is the premier platform for discovering and managing world-class events, exhibitions, and conferences across the Middle East and beyond.',
    activeUsers: 'Active Users',
    eventsHosted: 'Events Hosted',
    successRate: 'Success Rate',
    industryAwards: 'Industry Awards',
    ourMission: 'Our Mission',
    ourMissionDesc: 'To connect people with world-class events and exhibitions, fostering meaningful business relationships and cultural exchange.',
    ourVision: 'Our Vision',
    ourVisionDesc: 'To become the leading global platform for event discovery and management in the Middle East and beyond.',
    ourValues: 'Our Values',
    ourValuesDesc: 'Excellence, Innovation, Integrity, and Customer-Centricity guide everything we do.',
    whatDrivesUs: 'What Drives Us',
    whatDrivesUsDesc: 'Our mission, vision, and values shape everything we do',
    ourStory: 'Our Story',
    buildingBridges: 'Building Bridges Through Events',
    ourStoryDesc1: 'Founded in 2020, Eventium emerged from a simple idea: make it easier for people to discover and participate in amazing events and exhibitions.',
    ourStoryDesc2: 'What started as a small platform has grown into the region\'s leading event discovery and management solution, serving thousands of visitors and hundreds of event organizers.',
    ourStoryDesc3: 'Today, we\'re proud to facilitate connections between attendees, exhibitors, and organizers across industries ranging from technology and manufacturing to food and real estate.',
    meetOurTeam: 'Meet Our Team',
    teamDescription: 'The passionate people behind Eventium',
    readyToGetStarted: 'Ready to Get Started?',
    joinThousandsToday: 'Join thousands of event enthusiasts on Eventium today',
    exploreEventsAcross: 'Explore events across various industries and interests',
    dontMissOut: 'Don\'t miss out on these amazing upcoming events',
    freeForever: 'Free Forever',
    eventsAccess: 'Events Access',
    pointsToNextReward: 'points to next reward',
    readyToScan: 'Ready to Scan',
    positionQRCode: 'Position the QR code within the frame',
    startScanning: 'Start Scanning',
    totalPoints: 'Total Points',
    scanHistory: 'Scan History',
    scans: 'scans',
    booth: 'Booth',
    tipsEarnMorePoints: 'Tips to Earn More Points',
    scanQRAtBooth: 'Scan the QR code at every booth you visit',
    answerInteractiveQuestions: 'Answer interactive questions on landing pages',
    viewPromotionalMaterials: 'View complete promotional materials from exhibitors',
    everyPointBringsCloser: 'Every point brings you closer to winning valuable prizes!',
    meetingDetails: 'Meeting Details',
    recipientType: 'Recipient Type',
    recipientName: 'Recipient Name',
    enterCompanyName: 'Enter company or person name',
    time: 'Time',
    durationMinutes: 'Duration (minutes)',
    minutes: 'minutes',
    meetingType: 'Meeting Type',
    inPerson: 'In-Person',
    virtual: 'Virtual',
    meetingLink: 'Meeting link (Zoom, Teams, etc.)',
    meetingRoom: 'Meeting room or booth number',
    addNotes: 'Add notes or meeting topics...',
    scheduledMeetings: 'scheduled meetings',
    tipsEffectiveMeetings: 'Tips for Effective Meetings',
    defineAgenda: 'Define meeting agenda in advance',
    bePunctual: 'Be punctual',
    prepareQuestions: 'Prepare questions and presentation materials',
    manageYourEvents: 'Manage your events and exhibitors',
    qrScansToday: 'QR Scans Today',
    fillRequiredFields: 'Please fill in all required fields',
    eventCreatedSuccess: 'Event created successfully!',
    exhibitor: 'Exhibitor',
    visitor: 'Visitor',
    organizer: 'Organizer',
    openInGoogleMaps: 'Open in Google Maps',
    eventName: 'Event Name',
    status: 'Status',
    actions: 'Actions',
    upcoming: 'Upcoming',
    completed: 'Completed',
    viewAndManage: 'View and manage all your events',
    eventPerformance: 'Event Performance',
    topPerformingEvents: 'Top performing events this month',
    engagementMetrics: 'Engagement Metrics',
    keyEngagementIndicators: 'Key engagement indicators',
    averageVisitDuration: 'Average Visit Duration',
    boothsVisited: 'Booths Visited (Avg)',
    returnVisitors: 'Return Visitors',
    manageAttendees: 'Manage event attendees and registrations',

    qrScanActivity: 'QR Scan Activity',
    realTimeBoothEngagement: 'Real-time booth engagement',

    hourlyDistribution: 'Hourly Distribution',
    qrScansByHour: 'QR scans by hour',
    generateDetailedReports: 'Generate detailed event reports',
    visitorReport: 'Visitor Report',
    demographicsDurationEngagement: 'Demographics, duration, engagement',
    exhibitorReport: 'Exhibitor Report',
    boothPerformanceLeads: 'Booth performance, leads generated',
    financialReport: 'Financial Report',
    revenueExpensesROI: 'Revenue, expenses, ROI',
    engagementReport: 'Engagement Report',
    qrScansMeetingsInteractions: 'QR scans, meetings, interactions',
    generateReport: 'Generate Report',
    fillDetailsToCreate: 'Fill in the details to create a new event',
    eventTitle: 'Event Title',
    fromLastMonth: 'from last month',
    allMyEvents: 'All My Events',
    viewAndManageRegistrations: 'View and manage your event registrations',
    registered: 'Registered',
    choosePlanFitsNeeds: 'Choose the plan that fits your needs',
    current: 'Current',
    additionalContactPackages: 'Additional Contact Packages',
    boostNetworkingCapabilities: 'Boost your networking capabilities',
    contacts: 'Contacts',
    purchase: 'Purchase',
    save: 'Save',
    scanQRCodesEarnPoints: 'Scan QR codes and earn points',
    totalPointsEarned: 'Total Points Earned',
    qrCodeScans: 'QR Code scans',
    eventAttendance: 'Event attendance',

    redeemPointsForRewards: 'Redeem your points for amazing rewards',
    freeEventPass: 'Free Event Pass',
    vipLoungeAccess: 'VIP Lounge Access',
    premiumUpgrade: 'Premium Upgrade',
    redeem: 'Redeem',
    locked: 'Locked',
    points: 'points',
  },

  ar: {
    // Navigation
    home: 'الرئيسية',
    events: 'الفعاليات',
    upcomingEvents: 'الفعاليات القادمة',
    documentedEvents: 'الفعاليات الموثقة',
    organizers: 'الشركات المنظمة',
    about: 'من نحن',
    login: 'تسجيل الدخول',
    logout: 'تسجيل الخروج',
    dashboard: 'لوحة التحكم',
    profile: 'الملف الشخصي',
    settings: 'الإعدادات',

    // Hero Section
    heroTitle: 'اكتشف فعاليات ومعارض مذهلة',
    heroSubtitle: 'تواصل مع فعاليات ومعارض ومؤتمرات عالمية المستوى',
    searchPlaceholder: 'ابحث عن الفعاليات أو المواقع أو الفئات...',
    exploreEvents: 'استكشف الفعاليات',
    getStarted: 'ابدأ الآن',
    learnMore: 'اعرف المزيد',

    // Event Categories
    categories: 'الفئات',
    industrial: 'صناعي',
    agricultural: 'زراعي',
    food: 'غذائي',
    government: 'حكومي',
    employment: 'توظيف',
    educational: 'تعليمي',
    commercial: 'تجاري',
    technical: 'تقني',
    realEstate: 'عقاري',

    // Filters
    filterBy: 'تصفية حسب',
    location: 'الموقع',
    date: 'التاريخ',
    category: 'الفئة',
    eventType: 'نوع الفعالية',
    allLocations: 'جميع المواقع',
    allCategories: 'جميع الفئات',
    clearFilters: 'مسح الفلاتر',
    applyFilters: 'تطبيق الفلاتر',
    view: 'عرض',
    viewMode: 'طريقة العرض',

    // Event Card
    viewDetails: 'عرض التفاصيل',
    register: 'التسجيل',
    addToCalendar: 'أضف للتقويم',
    share: 'مشاركة',
    bookmarked: 'محفوظ',
    bookmark: 'حفظ',
    free: 'مجاني',
    paid: 'مدفوع',
    private: 'خاص',
    featured: 'مميز',

    // Event Details
    eventDetails: 'تفاصيل الفعالية',
    organizer: 'الجهة المنظمة',
    venue: 'المكان',
    duration: 'المدة',
    schedule: 'الجدول الزمني',
    participants: 'المشاركون',
    gallery: 'معرض الصور',
    registerNow: 'سجل الآن',
    backToEvents: 'العودة للفعاليات',
    eventOrganizer: 'منظم الفعالية',
    visitWebsite: 'زيارة الموقع',
    targetAudience: 'الجمهور المستهدف',

    // Subscription Plans
    subscriptionPlans: 'باقات الاشتراك',
    choosePlan: 'اختر باقتك',

    threeMonths: '3 أشهر',
    oneYear: 'سنة',
    lifetime: 'مدى الحياة',
    selectPlan: 'اختر الباقة',
    currentPlan: 'الباقة الحالية',
    upgradePlan: 'ترقية الباقة',

    // Plan Details
    freePlanTitle: 'تجربة مجانية',
    freePlanFeatures: 'فعالية واحدة • 5 عمليات اتصال',
    threeMonthsPlanTitle: 'احترافي 3 أشهر',
    threeMonthsPlanPrice: '29$',
    threeMonthsPlanFeatures: '15 فعالية • 100 جهة اتصال',
    oneYearPlanTitle: 'احترافي سنوي',
    oneYearPlanPrice: '99$',
    oneYearPlanFeatures: '50 فعالية • 500 جهة اتصال',
    lifetimePlanTitle: 'وصول مدى الحياة',
    lifetimePlanPrice: '299$',
    lifetimePlanFeatures: 'فعاليات غير محدودة • جهات اتصال غير محدودة',

    // Plan Features
    unlimitedEvents: 'فعاليات غير محدودة',
    unlimitedContacts: 'جهات اتصال غير محدودة',
    eventsCount: 'فعالية',
    contactsCount: 'عملية اتصال',
    qrScanning: 'مسح رموز QR',
    analyticsReports: 'التحليلات والتقارير',
    meetingRequests: 'طلبات الاجتماع',
    prioritySupport: 'دعم أولوية',

    // Visitor Dashboard
    visitorDashboard: 'لوحة الزائر',
    myEvents: 'فعالياتي',
    upcomingBookings: 'الحجوزات القادمة',
    pastEvents: 'الفعاليات السابقة',
    myBookmarks: 'المحفوظات',
    accountSettings: 'إعدادات الحساب',
    welcomeBack: 'مرحباً بعودتك',
    overview: 'نظرة عامة',

    // Admin/Organizer Dashboard
    adminDashboard: 'لوحة الشركة المنظمة',
    createEvent: 'إنشاء فعالية',
    manageEvents: 'إدارة الفعاليات',
    viewAnalytics: 'عرض التحليلات',
    attendees: 'الحضور',
    qrScans: 'مسح الأكواد',

    reports: 'التقارير',
    totalEvents: 'إجمالي الفعاليات',
    totalAttendees: 'إجمالي الحضور',

    // Loyalty Program
    loyaltyProgram: 'برنامج الولاء',
    yourPoints: 'نقاطك',
    scanQR: 'مسح رمز QR',
    earnPoints: 'اكسب نقاط',
    prizes: 'جوائز الزوار المميزين',
    pointsEarned: 'النقاط المكتسبة',
    redeemPoints: 'استبدال النقاط',

    // Meetings
    requestMeeting: 'طلب اجتماع',
    scheduleMeeting: 'جدولة اجتماع',
    meetingWith: 'اجتماع مع',
    selectTimeSlot: 'اختر الوقت',
    confirmMeeting: 'تأكيد الاجتماع',
    meetingRequested: 'تم طلب الاجتماع بنجاح!',
    viewMeetings: 'عرض الاجتماعات',
    upcomingMeetings: 'الاجتماعات القادمة',

    // Chat Bot
    chatWithUs: 'تحدث معنا',
    howCanWeHelp: 'كيف يمكننا مساعدتك اليوم؟',
    askQuestion: 'اسأل سؤالاً...',
    onlineNow: 'متصل الآن',
    eventiumAssistant: 'مساعد Eventium',

    // Common
    save: 'حفظ',
    cancel: 'إلغاء',
    submit: 'إرسال',
    delete: 'حذف',
    edit: 'تعديل',

    loading: 'جاري التحميل...',
    error: 'خطأ',
    success: 'نجاح',
    confirm: 'تأكيد',
    back: 'رجوع',
    next: 'التالي',
    previous: 'السابق',
    search: 'بحث',

    // Form Fields
    fullName: 'الاسم الكامل',
    email: 'البريد الإلكتروني',
    phone: 'رقم الهاتف',
    password: 'كلمة المرور',
    confirmPassword: 'تأكيد كلمة المرور',
    message: 'الرسالة',
    description: 'الوصف',
    title: 'العنوان',

    // Messages
    loginSuccess: 'تم تسجيل الدخول بنجاح!',
    registerSuccess: 'تم التسجيل بنجاح!',
    eventBookmarked: 'تم حفظ الفعالية!',
    eventRegistered: 'تم التسجيل في الفعالية بنجاح!',
    fillAllFields: 'الرجاء ملء جميع الحقول',
    operationSuccess: 'تمت العملية بنجاح!',

    // Payment
    proceedToPayment: 'المتابعة للدفع',
    paymentMethod: 'طريقة الدفع',
    cardNumber: 'رقم البطاقة',
    expiryDate: 'تاريخ الانتهاء',
    cvv: 'رمز الأمان',
    payNow: 'ادفع الآن',

    // Time
    today: 'اليوم',
    tomorrow: 'غداً',
    yesterday: 'أمس',
    thisWeek: 'هذا الأسبوع',
    thisMonth: 'هذا الشهر',

    // Stats
    from: 'من',
    to: 'إلى',
    lastMonth: 'الشهر الماضي',
    foundResults: 'تم العثور على',
    results: 'نتيجة',

    // Locations
    dubai: 'دبي، الإمارات',
    riyadh: 'الرياض، السعودية',
    cairo: 'القاهرة، مصر',
    doha: 'الدوحة، قطر',
    amman: 'عمان، الأردن',
    abuDhabi: 'أبو ظبي، الإمارات',

    // Additional translations
    backToHome: 'العودة للرئيسية',
    eventNotFound: 'الفعالية غير موجودة',
    goHome: 'العودة للرئيسية',
    freeEntry: 'دخول مجاني',
    paidEntry: 'دخول مدفوع',
    privateEvent: 'فعالية خاصة',

    scheduleAnnouncedSoon: 'سيتم الإعلان عن الجدول قريباً',
    participantListUpdatedSoon: 'سيتم تحديث قائمة المشاركين قريباً',
    galleryAvailableAfter: 'سيكون المعرض متاحاً بعد الفعالية',
    pleaseFillDetails: 'الرجاء ملء بياناتك للتسجيل في هذه الفعالية',
    linkCopied: 'تم نسخ الرابط!',
    bookmarkRemoved: 'تم إزالة الحفظ',
    completePayment: 'إتمام الدفع',
    enterPaymentDetails: 'أدخل تفاصيل الدفع لإكمال اشتراكك',
    paymentSecure: 'جميع معلومات الدفع محمية ومشفرة. نحن لا نخزن تفاصيل بطاقتك.',
    creditDebitCard: 'بطاقة ائتمان/خصم',
    nameOnCard: 'الاسم على البطاقة',
    orderSummary: 'ملخص الطلب',
    subtotal: 'المجموع الفرعي',
    tax: 'الضريبة',
    total: 'الإجمالي',
    byClickingPay: 'بالضغط على "ادفع الآن"، أنت توافق على شروط الخدمة وسياسة الخصوصية',
    processing: 'جاري المعالجة...',
    readyToDiscover: 'هل أنت مستعد لاكتشاف فعاليات مذهلة؟',
    joinThousands: 'انضم إلى آلاف الزوار والمنظمين على Eventium',
    browseEvents: 'تصفح الفعاليات',
    createAccount: 'إنشاء حساب',
    connectingPeople: 'ربط الناس من خلال الفعاليات',
    aboutUsDescription: 'Eventium هي المنصة الرائدة لاكتشاف وإدارة الفعاليات والمعارض والمؤتمرات ذات المستوى العالمي في الشرق الأوسط وما بعده.',
    activeUsers: 'المستخدمون النشطون',
    eventsHosted: 'الفعاليات المستضافة',
    successRate: 'معدل النجاح',
    industryAwards: 'جوائز الصناعة',
    ourMission: 'مهمتنا',
    ourMissionDesc: 'ربط الناس بالفعاليات والمعارض ذات المستوى العالمي، وتعزيز العلاقات التجارية والتبادل الثقافي الهادف.',
    ourVision: 'رؤيتنا',
    ourVisionDesc: 'أن نصبح المنصة العالمية الرائدة لاكتشاف وإدارة الفعاليات في الشرق الأوسط وما بعده.',
    ourValues: 'قيمنا',
    ourValuesDesc: 'التميز والابتكار والنزاهة ومركزية العملاء توجه كل ما نقوم به.',
    whatDrivesUs: 'ما يدفعنا',
    whatDrivesUsDesc: 'مهمتنا ورؤيتنا وقيمنا تشكل كل ما نقوم به',
    ourStory: 'قصتنا',
    buildingBridges: 'بناء الجسور من خلال الفعاليات',
    ourStoryDesc1: 'تأسست Eventium في عام 2020 من فكرة بسيطة: تسهيل اكتشاف والمشاركة في الفعاليات والمعارض المذهلة.',
    ourStoryDesc2: 'ما بدأ كمنصة صغيرة نما ليصبح الحل الرائد في المنطقة لاكتشاف وإدارة الفعاليات، حيث يخدم آلاف الزوار ومئات منظمي الفعاليات.',
    ourStoryDesc3: 'اليوم، نفخر بتسهيل الاتصالات بين الحضور والعارضين والمنظمين عبر الصناعات التي تتراوح من التكنولوجيا والتصنيع إلى الغذاء والعقارات.',
    meetOurTeam: 'تعرف على فريقنا',
    teamDescription: 'الأشخاص المتحمسون وراء Eventium',
    readyToGetStarted: 'هل أنت مستعد للبدء؟',
    joinThousandsToday: 'انضم إلى آلاف عشاق الفعاليات على Eventium اليوم',
    exploreEventsAcross: 'استكشف الفعاليات عبر مختلف الصناعات والاهتمامات',
    dontMissOut: 'لا تفوت هذه الفعاليات القادمة المذهلة',
    freeForever: 'مجاني للأبد',
    eventsAccess: 'الوصول للفعاليات',
    pointsToNextReward: 'نقطة للجائزة التالية',
    readyToScan: 'جاهز للمسح',
    positionQRCode: 'ضع رمز QR داخل الإطار',
    startScanning: 'ابدأ المسح',
    totalPoints: 'إجمالي النقاط',
    scanHistory: 'سجل المسح',
    scans: 'عملية مسح',
    booth: 'الجناح',
    tipsEarnMorePoints: 'نصائح للحصول على المزيد من النقاط',
    scanQRAtBooth: 'امسح رمز QR في كل جناح تزوره',
    answerInteractiveQuestions: 'أجب على الأسئلة التفاعلية في صفحة الهبوط',
    viewPromotionalMaterials: 'استعرض المواد الإعلانية الكاملة للعارضين',
    everyPointBringsCloser: 'كل نقطة تقربك من الفوز بجوائز قيمة!',
    meetingDetails: 'تفاصيل الاجتماع',
    recipientType: 'نوع المستلم',
    recipientName: 'اسم المستلم',
    enterCompanyName: 'أدخل اسم الشركة أو الشخص',
    time: 'الوقت',
    durationMinutes: 'المدة (دقائق)',
    minutes: 'دقيقة',
    meetingType: 'نوع الاجتماع',
    inPerson: 'حضوري',
    virtual: 'افتراضي',
    meetingLink: 'رابط الاجتماع (Zoom, Teams, إلخ)',
    meetingRoom: 'قاعة الاجتماعات أو رقم الجناح',
    addNotes: 'أضف ملاحظات أو موضوعات الاجتماع...',
    scheduledMeetings: 'اجتماع مجدول',
    tipsEffectiveMeetings: 'نصائح للاجتماعات الفعالة',
    defineAgenda: 'حدد موضوع الاجتماع مسبقاً',
    bePunctual: 'كن في الوقت المحدد',
    prepareQuestions: 'جهز أسئلتك ومواد العرض',
    manageYourEvents: 'إدارة فعالياتك والعارضين',
    qrScansToday: 'مسح الأكواد اليوم',
    fillRequiredFields: 'الرجاء ملء جميع الحقول المطلوبة',
    eventCreatedSuccess: 'تم إنشاء الفعالية بنجاح!',
    exhibitor: 'عارض',
    visitor: 'زائر',

    openInGoogleMaps: 'افتح في خرائط Google',
    eventName: 'اسم الفعالية',
    status: 'الحالة',
    actions: 'الإجراءات',
    upcoming: 'قادمة',
    completed: 'مكتملة',
    viewAndManage: 'عرض وإدارة جميع فعالياتك',
    eventPerformance: 'أداء الفعالية',
    topPerformingEvents: 'أفضل الفعاليات أداءً هذا الشهر',
    engagementMetrics: 'مقاييس التفاعل',
    keyEngagementIndicators: 'مؤشرات التفاعل الرئيسية',
    averageVisitDuration: 'متوسط مدة الزيارة',
    boothsVisited: 'الأجنحة المزارة (متوسط)',
    returnVisitors: 'الزوار العائدون',
    manageAttendees: 'إدارة الحضور وتسجيلات الفعاليات',

    qrScanActivity: 'نشاط مسح QR',
    realTimeBoothEngagement: 'تفاعل الأجنحة في الوقت الفعلي',

    hourlyDistribution: 'التوزيع بالساعة',
    qrScansByHour: 'مسح الأكواد حسب الساعة',
    generateDetailedReports: 'إنشاء تقارير مفصلة للفعاليات',
    visitorReport: 'تقرير الزوار',
    demographicsDurationEngagement: 'البيانات الديموغرافية، المدة، التفاعل',
    exhibitorReport: 'تقرير العارضين',
    boothPerformanceLeads: 'أداء الأجنحة، العملاء المحتملين',
    financialReport: 'التقرير المالي',
    revenueExpensesROI: 'الإيرادات، المصروفات، عائد الاستثمار',
    engagementReport: 'تقرير التفاعل',
    qrScansMeetingsInteractions: 'مسح الأكواد، الاجتماعات، التفاعلات',
    generateReport: 'إنشاء تقرير',
    fillDetailsToCreate: 'املأ التفاصيل لإنشاء فعالية جديدة',
    eventTitle: 'عنوان الفعالية',
    fromLastMonth: 'من الشهر الماضي',
    allMyEvents: 'جميع فعالياتي',
    viewAndManageRegistrations: 'عرض وإدارة تسجيلات الفعاليات',
    registered: 'مسجل',
    choosePlanFitsNeeds: 'اختر الباقة التي تناسب احتياجاتك',
    current: 'الحالية',
    additionalContactPackages: 'باقات الاتصال الإضافية',
    boostNetworkingCapabilities: 'عزز قدراتك في التواصل',
    contacts: 'جهات اتصال',
    purchase: 'شراء',

    scanQRCodesEarnPoints: 'امسح رموز QR واكسب نقاط',
    totalPointsEarned: 'إجمالي النقاط المكتسبة',
    qrCodeScans: 'مسح رموز QR',
    eventAttendance: 'حضور الفعاليات',

    redeemPointsForRewards: 'استبدل نقاطك بجوائز رائعة',
    freeEventPass: 'تذكرة فعالية مجانية',
    vipLoungeAccess: 'وصول صالة VIP',
    premiumUpgrade: 'ترقية مميزة',
    redeem: 'استبدال',
    locked: 'مقفل',
    points: 'نقاط',
  },

  // Placeholder for future languages
  zh: {} as typeof translations.en,
  ru: {} as typeof translations.en,
  hi: {} as typeof translations.en,
  fr: {} as typeof translations.en,
};

export const getTranslation = (lang: Language, key: string): string => {
  const translation = (translations[lang] as any)?.[key] || (translations.en as any)[key];
  return typeof translation === 'string' ? translation : key;
};

export const t = getTranslation;

// Helper to format numbers based on language
export const formatNumber = (num: number, lang: Language): string => {
  if (lang === 'ar') {
    // Arabic numerals
    const arabicNumerals = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    return num.toString().split('').map(digit => arabicNumerals[parseInt(digit)] || digit).join('');
  }
  return num.toString();
};

// Helper for RTL/LTR direction
export const getDirection = (lang: Language): 'rtl' | 'ltr' => {
  return lang === 'ar' ? 'rtl' : 'ltr';
};

// Helper for text alignment
export const getTextAlign = (lang: Language): 'left' | 'right' => {
  return lang === 'ar' ? 'right' : 'left';
};
