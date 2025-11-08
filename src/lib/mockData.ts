export interface Event {
  id: string;
  title: string;
  titleAr?: string;
  description: string;
  descriptionAr?: string;
  category: string;
  location: string;
  venue: string;
  startDate: string;
  endDate: string;
  image: string;
  organizer: {
    id: string;
    name: string;
    logo: string;
    website?: string;
  };
  isUpcoming: boolean;
  isFeatured: boolean;
  entryType: 'free' | 'paid' | 'private';
  targetAudience: string[];
  schedule?: {
    time: string;
    activity: string;
  }[];
  participants?: {
    id: string;
    name: string;
    logo: string;
    booth: string;
    description: string;
  }[];
  gallery?: string[];
}

export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Global Tech Summit 2025',
    titleAr: 'قمة التقنية العالمية 2025',
    description: 'The largest technology conference bringing together industry leaders and innovators',
    descriptionAr: 'أكبر مؤتمر تقني يجمع قادة الصناعة والمبتكرين',
    category: 'technical',
    location: 'Dubai, UAE',
    venue: 'Dubai World Trade Centre',
    startDate: '2025-12-01',
    endDate: '2025-12-03',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=500&fit=crop',
    organizer: {
      id: 'org1',
      name: 'TechEvents International',
      logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop',
      website: 'https://techevents.com',
    },
    isUpcoming: true,
    isFeatured: true,
    entryType: 'paid',
    targetAudience: ['Business Professionals', 'Tech Enthusiasts'],
    schedule: [
      { time: '09:00 AM', activity: 'Registration & Welcome Coffee' },
      { time: '10:00 AM', activity: 'Keynote: Future of AI' },
      { time: '12:00 PM', activity: 'Networking Lunch' },
      { time: '02:00 PM', activity: 'Panel Discussion: Cloud Computing' },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&h=300&fit=crop',
    ],
  },
  {
    id: '2',
    title: 'International Food & Hospitality Expo',
    titleAr: 'معرض الأغذية والضيافة الدولي',
    description: 'Discover the latest trends in food, beverage, and hospitality industry',
    descriptionAr: 'اكتشف أحدث الاتجاهات في صناعة الأغذية والمشروبات والضيافة',
    category: 'food',
    location: 'Riyadh, Saudi Arabia',
    venue: 'Riyadh International Convention Centre',
    startDate: '2025-11-15',
    endDate: '2025-11-18',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=500&fit=crop',
    organizer: {
      id: 'org2',
      name: 'Food Expo Arabia',
      logo: 'https://images.unsplash.com/photo-1567306301408-9b74779a11af?w=100&h=100&fit=crop',
    },
    isUpcoming: true,
    isFeatured: true,
    entryType: 'free',
    targetAudience: ['Families', 'Food Industry Professionals'],
    participants: [
      {
        id: 'p1',
        name: 'Premium Foods Co.',
        logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=80&h=80&fit=crop',
        booth: 'A-101',
        description: 'Leading supplier of premium organic foods',
      },
      {
        id: 'p2',
        name: 'Global Beverages Ltd.',
        logo: 'https://images.unsplash.com/photo-1567306301408-9b74779a11af?w=80&h=80&fit=crop',
        booth: 'B-205',
        description: 'International beverage distributor',
      },
    ],
  },
  {
    id: '3',
    title: 'Smart Agriculture Conference',
    titleAr: 'مؤتمر الزراعة الذكية',
    description: 'Exploring innovations in sustainable farming and agri-tech',
    descriptionAr: 'استكشاف الابتكارات في الزراعة المستدامة والتكنولوجيا الزراعية',
    category: 'agricultural',
    location: 'Cairo, Egypt',
    venue: 'Cairo International Convention Center',
    startDate: '2025-10-20',
    endDate: '2025-10-22',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=500&fit=crop',
    organizer: {
      id: 'org3',
      name: 'AgriTech Middle East',
      logo: 'https://images.unsplash.com/photo-1598214886806-c87b84b7078b?w=100&h=100&fit=crop',
    },
    isUpcoming: true,
    isFeatured: false,
    entryType: 'paid',
    targetAudience: ['Farmers', 'Business Professionals'],
  },
  {
    id: '4',
    title: 'Industrial Manufacturing Expo 2024',
    titleAr: 'معرض التصنيع الصناعي 2024',
    description: 'Showcasing the latest in industrial machinery and manufacturing solutions',
    descriptionAr: 'عرض أحدث الآلات الصناعية وحلول التصنيع',
    category: 'industrial',
    location: 'Abu Dhabi, UAE',
    venue: 'ADNEC',
    startDate: '2024-09-10',
    endDate: '2024-09-13',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=500&fit=crop',
    organizer: {
      id: 'org4',
      name: 'Industrial Events Group',
      logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop',
    },
    isUpcoming: false,
    isFeatured: false,
    entryType: 'paid',
    targetAudience: ['Business Professionals'],
    gallery: [
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=300&fit=crop',
    ],
  },
  {
    id: '5',
    title: 'Real Estate Investment Forum',
    titleAr: 'منتدى الاستثمار العقاري',
    description: 'Connect with leading real estate developers and investors',
    descriptionAr: 'تواصل مع المطورين العقاريين والمستثمرين الرائدين',
    category: 'realEstate',
    location: 'Doha, Qatar',
    venue: 'Doha Exhibition & Convention Center',
    startDate: '2025-11-01',
    endDate: '2025-11-02',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=500&fit=crop',
    organizer: {
      id: 'org5',
      name: 'Gulf Real Estate Association',
      logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
    },
    isUpcoming: true,
    isFeatured: true,
    entryType: 'private',
    targetAudience: ['Business Professionals'],
  },
  {
    id: '6',
    title: 'Education & Career Fair',
    titleAr: 'معرض التعليم والتوظيف',
    description: 'Discover educational opportunities and career paths',
    descriptionAr: 'اكتشف الفرص التعليمية والمسارات المهنية',
    category: 'educational',
    location: 'Amman, Jordan',
    venue: 'Amman International Exhibition Center',
    startDate: '2025-10-05',
    endDate: '2025-10-07',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=500&fit=crop',
    organizer: {
      id: 'org6',
      name: 'Education Network',
      logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop',
    },
    isUpcoming: true,
    isFeatured: false,
    entryType: 'free',
    targetAudience: ['Students', 'Job Seekers'],
  },
];

export interface SubscriptionPlan {
  id: string;
  name: string;
  nameAr: string;
  price: number;
  duration: string;
  features: {
    events: number | 'unlimited';
    contacts: number | 'unlimited';
    qrScans: boolean;
    analytics: boolean;
    meetings: boolean;
    priority: boolean;
  };
}

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'free',
    name: 'Free Trial',
    nameAr: 'تجربة مجانية',
    price: 0,
    duration: 'forever',
    features: {
      events: 1,
      contacts: 5,
      qrScans: false,
      analytics: false,
      meetings: false,
      priority: false,
    },
  },
  {
    id: '3months',
    name: '3 Months Pro',
    nameAr: 'احترافي 3 أشهر',
    price: 29,
    duration: '3 months',
    features: {
      events: 15,
      contacts: 100,
      qrScans: true,
      analytics: true,
      meetings: true,
      priority: false,
    },
  },
  {
    id: '1year',
    name: 'Annual Pro',
    nameAr: 'احترافي سنوي',
    price: 99,
    duration: '1 year',
    features: {
      events: 50,
      contacts: 500,
      qrScans: true,
      analytics: true,
      meetings: true,
      priority: true,
    },
  },
  {
    id: 'lifetime',
    name: 'Lifetime Access',
    nameAr: 'وصول مدى الحياة',
    price: 299,
    duration: 'lifetime',
    features: {
      events: 'unlimited',
      contacts: 'unlimited',
      qrScans: true,
      analytics: true,
      meetings: true,
      priority: true,
    },
  },
];

export const eventCategories = [
  { id: 'industrial', name: 'Industrial', nameAr: 'صناعي', color: '#1a4d2e' },
  { id: 'agricultural', name: 'Agricultural', nameAr: 'زراعي', color: '#2d6a4f' },
  { id: 'food', name: 'Food & Beverage', nameAr: 'غذائي', color: '#52b788' },
  { id: 'government', name: 'Government', nameAr: 'حكومي', color: '#d4af37' },
  { id: 'employment', name: 'Employment', nameAr: 'توظيف', color: '#f4d03f' },
  { id: 'educational', name: 'Educational', nameAr: 'تعليمي', color: '#74c69d' },
  { id: 'commercial', name: 'Commercial', nameAr: 'تجاري', color: '#b8941e' },
  { id: 'technical', name: 'Technical', nameAr: 'تقني', color: '#0f2818' },
  { id: 'realEstate', name: 'Real Estate', nameAr: 'عقاري', color: '#40916c' },
];
