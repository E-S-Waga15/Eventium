import { useState, useEffect, useRef, useMemo } from 'react';
import {
  Calendar,
  MapPin,
  Users,
  Bookmark,
  Share2,
  ExternalLink,
  Building2,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Ticket,
  Phone,
  Mail,
  Flower2,
  Leaf,
  Camera,
  Award,
  Search,
  Car,
  Accessibility,
  Shirt,
  Timer,
  BadgeCheck,
  Globe,
  Info,
  CalendarDays,
  Store,
  Images,
  CircleHelp,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { toast } from 'sonner';
import { t, Language, getDirection } from '../lib/i18n';
import { mockEvents, getEventSlug, Event } from '../lib/mockData';
import { RegistrationDialog, Ticket as RegTicket, loadTicket } from './event/RegistrationDialog';
import { ShareDialog } from './event/ShareDialog';
import { VisitorGallery } from './event/VisitorGallery';
import L from 'leaflet';

interface EventDetailsProps {
  eventId: string;
  language: Language;
  onToggleLanguage: () => void;
  onNavigateHome: () => void;
  onNavigateToVisitor?: () => void;
  userProfile?: {
    name: string;
    email: string;
    avatar?: string;
  } | null;
  onLogout?: () => void;
}

const HIGHLIGHT_ICONS = { flower: Flower2, users: Users, camera: Camera, leaf: Leaf, award: Award, ticket: Ticket };

const PARTICIPANT_TYPES: { id: 'all' | 'ministry' | 'company' | 'bank' | 'authority'; ar: string; en: string }[] = [
  { id: 'all', ar: 'الكل', en: 'All' },
  { id: 'ministry', ar: 'وزارات', en: 'Ministries' },
  { id: 'company', ar: 'شركات', en: 'Companies' },
  { id: 'bank', ar: 'مصارف', en: 'Banks' },
  { id: 'authority', ar: 'هيئات', en: 'Authorities' },
];

type TabId = 'overview' | 'schedule' | 'participants' | 'gallery' | 'info';
const TAB_IDS: TabId[] = ['overview', 'schedule', 'participants', 'gallery', 'info'];

function formatRange(event: Event, language: Language) {
  const locale = language === 'ar' ? 'ar-u-nu-latn' : 'en-GB';
  const start = new Date(event.startDate + 'T00:00:00');
  const end = new Date(event.endDate + 'T00:00:00');
  const full = (d: Date) => d.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
  if (event.startDate === event.endDate) return full(start);
  if (start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear()) {
    return `${start.getDate()} – ${full(end)}`;
  }
  return `${full(start)} – ${full(end)}`;
}

function formatDay(dateStr: string, language: Language) {
  const locale = language === 'ar' ? 'ar-u-nu-latn' : 'en-GB';
  return new Date(dateStr + 'T00:00:00').toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' });
}

export function EventDetails({
  eventId,
  language,
  onToggleLanguage,
  onNavigateHome,
  userProfile,
}: EventDetailsProps) {
  const isAr = language === 'ar';
  const tr = (ar: string, en: string) => (isAr ? ar : en);

  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isRegisterDialogOpen, setIsRegisterDialogOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [ticket, setTicket] = useState<RegTicket | null>(() => loadTicket(eventId));
  const [dayIndex, setDayIndex] = useState(0);
  const [participantFilter, setParticipantFilter] = useState<(typeof PARTICIPANT_TYPES)[number]['id']>('all');
  const [participantQuery, setParticipantQuery] = useState('');
  const [activeTab, setActiveTab] = useState<TabId>(() => {
    const h = typeof window !== 'undefined' ? window.location.hash.slice(1) : '';
    return (TAB_IDS as string[]).includes(h) ? (h as TabId) : 'overview';
  });
  const tabsRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  const event = mockEvents.find((e) => e.id === eventId);
  const direction = getDirection(language);

  useEffect(() => {
    setTicket(loadTicket(eventId));
    setActiveTab('overview');
    setDayIndex(0);
    setParticipantFilter('all');
    setParticipantQuery('');
  }, [eventId]);

  // الانتقال بين الأقسام: يحدّث الرابط (#participants) ويمرّر الصفحة عند الحاجة
  const changeTab = (id: TabId, force = false) => {
    setActiveTab(id);
    try {
      window.history.replaceState(null, '', window.location.pathname + (id === 'overview' ? '' : `#${id}`));
    } catch {
      /* تجاهل */
    }
    requestAnimationFrame(() => {
      document
        .querySelector(`[data-tab="${id}"]`)
        ?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
      const section = tabsRef.current;
      if (!section) return;
      const top = section.getBoundingClientRect().top;
      // نعود لبداية الأقسام إذا نزل المستخدم عنها (أو طُلب الانتقال صراحة)
      if (force || top < -4) {
        window.scrollTo({ top: window.scrollY + top - 12, behavior: 'smooth' });
      }
    });
  };

  // فتح الرابط مع #gallery مثلاً ينقل المستخدم مباشرة إلى القسم
  useEffect(() => {
    if (window.location.hash && (TAB_IDS as string[]).includes(window.location.hash.slice(1))) {
      setTimeout(() => {
        const section = tabsRef.current;
        if (section) window.scrollTo({ top: window.scrollY + section.getBoundingClientRect().top - 12 });
      }, 150);
    }
  }, []);

  const filteredParticipants = useMemo(() => {
    if (!event?.participants) return [];
    const q = participantQuery.trim().toLowerCase();
    return event.participants.filter((p) => {
      if (participantFilter !== 'all' && p.type !== participantFilter) return false;
      if (!q) return true;
      return [p.name, p.nameAr ?? '', p.booth, p.description].some((v) => v.toLowerCase().includes(q));
    });
  }, [event, participantFilter, participantQuery]);

  // Get coordinates for major cities
  const getLocationCoordinates = (location: string): [number, number] => {
    if (location.includes('Dubai')) return [25.2048, 55.2708];
    if (location.includes('Riyadh')) return [24.7136, 46.6753];
    if (location.includes('Cairo')) return [30.0444, 31.2357];
    if (location.includes('Doha')) return [25.2854, 51.5310];
    if (location.includes('Amman')) return [31.9539, 35.9106];
    if (location.includes('Abu Dhabi')) return [24.4539, 54.3773];
    // إحداثيات مدينة دمشق الدولية للمعارض (Damascus Fairground) على طريق المطار
if (location.includes('Damascus')) return [33.4299, 36.3916];
    return [25.2048, 55.2708]; // Default to Dubai
  };

  const eventUrl = event ? `${window.location.origin}/${getEventSlug(event)}` : '';

  // Initialize Leaflet map (قبل أي return مبكر للحفاظ على ترتيب الـ hooks)
  useEffect(() => {
    if (!event || !mapRef.current || mapInstanceRef.current) return;

    const coordinates = getLocationCoordinates(event.location);
    
    // Initialize map
    const map = L.map(mapRef.current, {
      center: coordinates,
      zoom: 13,
      zoomControl: true,
      attributionControl: false,
    });

    // Add OpenStreetMap tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    // Create custom icon with primary color (Dark Green #1a4d2e)
    const iconSvg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" fill="#1a4d2e" stroke="white" stroke-width="2"/>
        <circle cx="12" cy="10" r="3" fill="white"/>
      </svg>
    `;
    const iconUrl = 'data:image/svg+xml;base64,' + btoa(iconSvg);
    
    const customIcon = L.icon({
      iconUrl: iconUrl,
      iconSize: [40, 40],
      iconAnchor: [20, 40],
      popupAnchor: [0, -40],
    });

    // Add marker
    const marker = L.marker(coordinates, { icon: customIcon }).addTo(map);
    marker.bindPopup(`<b>${event.venue}</b><br>${event.location}`).openPopup();

    mapInstanceRef.current = map;

    // Cleanup
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [event]);

  if (!event) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center" dir={direction}>
        <div className="text-center">
          <h2 className="text-2xl mb-4">{t(language, 'eventNotFound')}</h2>
          <Button onClick={onNavigateHome}>{t(language, 'goHome')}</Button>
        </div>
      </div>
    );
  }

  const title = isAr && event.titleAr ? event.titleAr : event.title;
  const description = isAr && event.descriptionAr ? event.descriptionAr : event.description;
  const dates = formatRange(event, language);
  const aboutParagraphs = (isAr ? event.aboutAr : event.about) ?? [description];
  const organizerName = isAr && event.organizer.nameAr ? event.organizer.nameAr : event.organizer.name;
  const organizerDescription = isAr ? event.organizer.descriptionAr : event.organizer.description;
  const info = event.practicalInfo;

  const msPerDay = 86400000;
  const today = new Date(new Date().toDateString()).getTime();
  const startMs = new Date(event.startDate + 'T00:00:00').getTime();
  const endMs = new Date(event.endDate + 'T00:00:00').getTime();
  const countdown =
    today < startMs
      ? tr(`يبدأ بعد ${Math.round((startMs - today) / msPerDay)} يوم`, `Starts in ${Math.round((startMs - today) / msPerDay)} days`)
      : today <= endMs
        ? tr('الفعالية جارية الآن', 'Happening now')
        : tr('انتهت الفعالية', 'Event ended');

  const TABS: { id: TabId; icon: typeof Info; label: string; hint: string; count?: number }[] = [
    { id: 'overview', icon: Info, label: tr('نظرة عامة', 'Overview'), hint: tr('تعريف بالفعالية وأبرز ما ينتظرك فيها', 'What the event is about and its highlights') },
    { id: 'schedule', icon: CalendarDays, label: t(language, 'schedule'), hint: tr('جدول كل يوم بالتفصيل: الوقت والنشاط والمكان', 'Day-by-day programme: time, activity and place') },
    { id: 'participants', icon: Store, label: tr('العارضون', 'Exhibitors'), hint: tr('الجهات المشاركة وأرقام أجنحتها، ابحث عن جناح محدد', 'Participating organisations and their booths. Search for a specific booth'), count: event.participants?.length },
    { id: 'gallery', icon: Images, label: tr('الصور', 'Photos'), hint: tr('صور المعرض وصور الزوار، ويمكنك إضافة صورتك', 'Event and visitor photos. You can add your own'), count: event.gallery?.length },
    { id: 'info', icon: CircleHelp, label: tr('معلومات', 'Info & FAQ'), hint: tr('ساعات العمل والتذاكر والمواقف وأسئلة شائعة', 'Opening hours, tickets, parking and FAQ') },
  ];
  const activeIndex = TABS.findIndex((x) => x.id === activeTab);
  const prevTab = activeIndex > 0 ? TABS[activeIndex - 1] : null;
  const nextTab = activeIndex < TABS.length - 1 ? TABS[activeIndex + 1] : null;
  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    toast.success(isBookmarked ? t(language, 'bookmarkRemoved') : t(language, 'eventBookmarked'));
  };

  const handleAddToCalendar = () => {
    const pad = (d: Date) => d.toISOString().slice(0, 10).replace(/-/g, '');
    const endExclusive = new Date(endMs + msPerDay); // نهاية الحدث في تقويم جوجل حصرية
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      title
    )}&dates=${event.startDate.replace(/-/g, '')}/${pad(endExclusive)}&details=${encodeURIComponent(
      description + '\n' + eventUrl
    )}&location=${encodeURIComponent(event.venue + ', ' + event.location)}`;
    window.open(googleCalendarUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-background" dir={direction}>
      {/* Hero Section */}
      <section
        className="relative min-h-[460px] bg-cover bg-center"
        style={{ backgroundImage: `url(${event.image})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />
        <div className="absolute top-0 inset-x-0 z-10">
          <div className="container mx-auto px-4 pt-4 flex items-center justify-between">
            <Button
              variant="ghost"
              size="icon"
              onClick={onNavigateHome}
              aria-label={t(language, 'back')}
              title={t(language, 'back')}
              className="h-9 w-9 rounded-full bg-black/30 text-white backdrop-blur hover:bg-black/50 hover:text-white"
            >
              <ArrowLeft className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleLanguage}
              aria-label={tr('Switch to English', 'التبديل إلى العربية')}
              title={tr('English', 'العربية')}
              className="h-9 w-9 rounded-full bg-black/30 text-white backdrop-blur hover:bg-black/50 hover:text-white"
            >
              <Globe className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <div className="relative container mx-auto px-4 flex flex-col justify-end min-h-[460px] pb-10 pt-20">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge className="bg-accent text-accent-foreground">
                {event.entryType === 'free' ? t(language, 'freeEntry') : event.entryType === 'paid' ? t(language, 'paidEntry') : t(language, 'privateEvent')}
              </Badge>
              {event.isFeatured && <Badge className="bg-primary text-white">{t(language, 'featured')}</Badge>}
              <Badge variant="outline" className="border-white/60 text-white">
                <Timer className={`w-3 h-3 ${isAr ? 'ml-1' : 'mr-1'}`} />
                {countdown}
              </Badge>
            </div>
            <h1 className="text-4xl md:text-5xl text-white mb-3">{title}</h1>
            <p className="text-lg md:text-xl text-white/90 max-w-3xl mb-5">{description}</p>
            <div className="flex flex-wrap gap-1.5 text-white">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-xs backdrop-blur"><Calendar className="w-3.5 h-3.5" />{dates}</span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-xs backdrop-blur"><MapPin className="w-3.5 h-3.5" />{event.venue}، {event.location}</span>
              {info && <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-xs backdrop-blur"><Clock className="w-3.5 h-3.5" />{(isAr ? info.hoursAr : info.hours).split(' (')[0]}</span>}
            </div>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {TABS.filter((x) => x.id !== 'overview' && x.id !== 'info').map((x) => (
                <button
                  key={x.id}
                  onClick={() => changeTab(x.id, true)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-2.5 py-1 text-xs text-white backdrop-blur hover:bg-white/25 transition-colors"
                >
                  <x.icon className="w-3.5 h-3.5" />
                  {x.label}
                  {x.count !== undefined && <span className="rounded-full bg-white/25 px-1.5 text-[10px]">{x.count}</span>}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats strip */}
      {event.stats && (
        <section className="border-b bg-white">
          <div className="container mx-auto px-4 py-5 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {event.stats.map((s) => (
              <div key={s.label}>
                <p className="text-3xl text-primary">{s.value}</p>
                <p className="text-sm text-muted-foreground">{isAr ? s.labelAr : s.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="container mx-auto px-4 pt-6 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div ref={tabsRef}>
            <Tabs value={activeTab} onValueChange={(v) => changeTab(v as TabId)} className="w-full gap-0" dir={direction}>
              {/* شريط الأقسام: ثابت أعلى الصفحة أثناء التمرير، بأيقونات وعدّادات */}
              <div className="sticky top-3 z-40">
                <div className="relative rounded-2xl border border-black/5 bg-white/85 p-1.5 shadow-xl shadow-black/10 ring-1 ring-black/5 backdrop-blur-xl">
                  <TabsList className="flex flex-nowrap justify-start overflow-x-auto bg-transparent p-0 min-h-0 gap-1 sm:gap-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {TABS.map((x) => (
                      <TabsTrigger
                        key={x.id}
                        value={x.id}
                        data-tab={x.id}
                        className="group flex-none sm:flex-1 h-auto flex-col sm:flex-row min-w-[78px] sm:min-w-0 gap-1 sm:gap-2 rounded-xl px-3 py-2 text-xs sm:text-sm border border-transparent hover:bg-secondary hover:text-foreground data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:border-primary data-[state=active]:shadow-md"
                      >
                        <x.icon className="w-5 h-5 sm:w-4 sm:h-4" />
                        <span>{x.label}</span>
                        {x.count !== undefined && (
                          <span className="rounded-full bg-primary/10 px-1.5 text-[10px] sm:text-xs text-primary group-data-[state=active]:bg-white/25 group-data-[state=active]:text-white">
                            {x.count}
                          </span>
                        )}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                  {/* تلميح بوجود المزيد من الأقسام عند التمرير أفقياً على الجوال */}
                  <div className="pointer-events-none absolute inset-y-1.5 end-1.5 w-8 rounded-e-xl sm:hidden ltr:bg-gradient-to-l rtl:bg-gradient-to-r from-white to-transparent" />
                </div>
              </div>

              <p className="mt-4 mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                {(() => {
                  const Active = TABS[activeIndex].icon;
                  return <Active className="w-4 h-4 text-primary flex-shrink-0" />;
                })()}
                {TABS[activeIndex].hint}
              </p>

              {/* نظرة عامة */}
              <TabsContent value="overview" className="space-y-6 mt-2">
                <Card>
                  <CardHeader>
                    <CardTitle>{tr('عن الفعالية', 'About the event')}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 leading-relaxed text-muted-foreground">
                    {aboutParagraphs.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </CardContent>
                </Card>

                {event.highlights && (
                  <div>
                    <h3 className="text-xl mb-4">{tr('أبرز ما ينتظرك', 'Event highlights')}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {event.highlights.map((h) => {
                        const Icon = HIGHLIGHT_ICONS[h.icon];
                        return (
                          <Card key={h.title}>
                            <CardContent className="pt-6 flex gap-4">
                              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                                <Icon className="w-5 h-5 text-primary" />
                              </div>
                              <div>
                                <h4 className="mb-1">{isAr ? h.titleAr : h.title}</h4>
                                <p className="text-sm text-muted-foreground">{isAr ? h.textAr : h.text}</p>
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  </div>
                )}

                <Card>
                  <CardHeader>
                    <CardTitle>{t(language, 'eventDetails')}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Calendar className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">{t(language, 'date')}</p>
                          <p>{dates}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">{t(language, 'venue')}</p>
                          <p>{event.venue}</p>
                          <p className="text-sm text-muted-foreground">{event.location}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Building2 className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">{t(language, 'organizer')}</p>
                          <p>{organizerName}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Users className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">{t(language, 'targetAudience')}</p>
                          <p>{event.targetAudience?.join('، ') || t(language, 'allCategories')}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* البرنامج */}
              <TabsContent value="schedule" className="mt-2">
                <Card>
                  <CardContent className="pt-6">
                    {event.scheduleDays && event.scheduleDays.length > 0 ? (
                      <div className="space-y-5">
                        <div className="flex gap-2 flex-wrap">
                          {event.scheduleDays.map((d, i) => (
                            <Button
                              key={d.date}
                              variant={i === dayIndex ? 'default' : 'outline'}
                              onClick={() => setDayIndex(i)}
                              className={i === dayIndex ? 'bg-primary hover:bg-primary/90' : ''}
                            >
                              {formatDay(d.date, language)}
                            </Button>
                          ))}
                        </div>
                        <h3 className="text-lg">{isAr ? event.scheduleDays[dayIndex].titleAr : event.scheduleDays[dayIndex].title}</h3>
                        <ol className="relative border-s-2 border-primary/20 ms-2 space-y-6">
                          {event.scheduleDays[dayIndex].items.map((item, i) => (
                            <li key={i} className="ms-6 relative">
                              <span className="absolute -start-[34px] top-1 w-4 h-4 rounded-full bg-primary border-4 border-background" />
                              <Badge variant="outline" className="mb-1">{item.time}</Badge>
                              <p>{isAr ? item.activityAr : item.activity}</p>
                              {(item.location || item.locationAr) && (
                                <p className="text-sm text-muted-foreground flex items-center gap-1 mt-0.5">
                                  <MapPin className="w-3 h-3" />
                                  {isAr ? item.locationAr : item.location}
                                </p>
                              )}
                            </li>
                          ))}
                        </ol>
                      </div>
                    ) : event.schedule && event.schedule.length > 0 ? (
                      <div className="space-y-4">
                        {event.schedule.map((item, index) => (
                          <div key={index} className="flex gap-4 items-start">
                            <div className="w-24 flex-shrink-0">
                              <Badge variant="outline">{item.time}</Badge>
                            </div>
                            <div className="flex-1">
                              <p>{item.activity}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-center text-muted-foreground py-8">{t(language, 'scheduleAnnouncedSoon')}</p>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* العارضون */}
              <TabsContent value="participants" className="mt-2">
                <Card>
                  <CardContent className="pt-6">
                    {event.participants && event.participants.length > 0 ? (
                      <div className="space-y-4">
                        <div className="flex flex-col sm:flex-row gap-3">
                          <div className="relative flex-1">
                            <Search className="w-4 h-4 absolute top-1/2 -translate-y-1/2 start-3 text-muted-foreground" />
                            <Input
                              value={participantQuery}
                              onChange={(e) => setParticipantQuery(e.target.value)}
                              placeholder={tr('ابحث باسم الجهة أو رقم الجناح (مثل A3)', 'Search by name or booth number (e.g. A3)')}
                              className="ps-9"
                            />
                          </div>
                        </div>
                        <div className="flex gap-2 flex-wrap">
                          {PARTICIPANT_TYPES.map((pt) => (
                            <Button
                              key={pt.id}
                              size="sm"
                              variant={participantFilter === pt.id ? 'default' : 'outline'}
                              className={participantFilter === pt.id ? 'bg-primary hover:bg-primary/90' : ''}
                              onClick={() => setParticipantFilter(pt.id)}
                            >
                              {isAr ? pt.ar : pt.en}
                            </Button>
                          ))}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {tr(`${filteredParticipants.length} من ${event.participants.length} جهة`, `${filteredParticipants.length} of ${event.participants.length} exhibitors`)}
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {filteredParticipants.map((participant) => (
                            <div key={participant.id} className="flex gap-4 p-4 border rounded-xl hover:shadow-md transition-shadow bg-white">
                              <img
                                src={participant.logo}
                                alt={isAr && participant.nameAr ? participant.nameAr : participant.name}
                                loading="lazy"
                                className="w-16 h-16 rounded-xl flex-shrink-0 object-contain bg-white border p-1.5"
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-2 mb-1">
                                  <h4 className="leading-snug">{isAr && participant.nameAr ? participant.nameAr : participant.name}</h4>
                                  <Badge className="bg-primary text-white flex-shrink-0">{participant.booth}</Badge>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                  {isAr && participant.descriptionAr ? participant.descriptionAr : participant.description}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                        {filteredParticipants.length === 0 && (
                          <p className="text-center text-muted-foreground py-6">{tr('لا توجد نتائج مطابقة', 'No matching exhibitors')}</p>
                        )}
                      </div>
                    ) : (
                      <p className="text-center text-muted-foreground py-8">{t(language, 'participantListUpdatedSoon')}</p>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* الصور */}
              <TabsContent value="gallery" className="mt-2">
                <Card>
                  <CardContent className="pt-6">
                    <VisitorGallery
                      eventId={event.id}
                      images={event.gallery ?? []}
                      language={language}
                      defaultAuthor={ticket?.fullName ?? userProfile?.name ?? ''}
                    />
                  </CardContent>
                </Card>
              </TabsContent>

              {/* معلومات + أسئلة شائعة */}
              <TabsContent value="info" className="space-y-6 mt-2">
                {info && (
                  <Card>
                    <CardHeader>
                      <CardTitle>{tr('معلومات الزيارة', 'Visitor information')}</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {[
                        { icon: Clock, label: tr('ساعات العمل', 'Opening hours'), value: isAr ? info.hoursAr : info.hours },
                        { icon: Ticket, label: tr('التذاكر والدخول', 'Tickets & entry'), value: isAr ? info.ticketAr : info.ticket },
                        { icon: Car, label: tr('المواقف والمواصلات', 'Parking & transport'), value: isAr ? info.parkingAr : info.parking },
                        { icon: Accessibility, label: tr('سهولة الوصول', 'Accessibility'), value: isAr ? info.accessibilityAr : info.accessibility },
                        ...(info.dressCode ? [{ icon: Shirt, label: tr('الملابس', 'Dress code'), value: isAr ? info.dressCodeAr ?? '' : info.dressCode }] : []),
                      ].map((row) => (
                        <div key={row.label} className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <row.icon className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">{row.label}</p>
                            <p>{row.value}</p>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                )}

                {event.faq && event.faq.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>{tr('الأسئلة الشائعة', 'Frequently asked questions')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Accordion type="single" collapsible>
                        {event.faq.map((f, i) => (
                          <AccordionItem key={i} value={`faq-${i}`}>
                            <AccordionTrigger className="text-start">{isAr ? f.qAr : f.q}</AccordionTrigger>
                            <AccordionContent className="text-muted-foreground">{isAr ? f.aAr : f.a}</AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </CardContent>
                  </Card>
                )}

                {!info && !event.faq && (
                  <p className="text-center text-muted-foreground py-8">{tr('ستُضاف المعلومات قريباً', 'Information will be added soon')}</p>
                )}
              </TabsContent>

              {/* التنقل بين الأقسام */}
              <nav className="flex items-center justify-between gap-3 pt-6 mt-8 border-t" aria-label={tr('التنقل بين الأقسام', 'Section navigation')}>
                {prevTab ? (
                  <Button variant="outline" onClick={() => changeTab(prevTab.id, true)} className="gap-2">
                    <PrevIcon className="w-4 h-4" />
                    <span className="text-muted-foreground hidden sm:inline">{tr('السابق:', 'Previous:')}</span>
                    {prevTab.label}
                  </Button>
                ) : (
                  <span />
                )}
                {nextTab && (
                  <Button onClick={() => changeTab(nextTab.id, true)} className="gap-2 bg-primary hover:bg-primary/90">
                    <span className="opacity-80 hidden sm:inline">{tr('التالي:', 'Next:')}</span>
                    {nextTab.label}
                    <NextIcon className="w-4 h-4" />
                  </Button>
                )}
              </nav>
            </Tabs>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="sticky top-24 space-y-4">
              {/* Registration Card */}
              <Card className="border-primary/20">
                <CardContent className="pt-6 space-y-3">
                  <div className="text-center pb-1">
                    <p className="text-2xl text-primary">
                      {event.entryType === 'free' ? t(language, 'freeEntry') : event.entryType === 'paid' ? t(language, 'paidEntry') : t(language, 'privateEvent')}
                    </p>
                    <p className="text-sm text-muted-foreground">{dates}</p>
                  </div>

                  {ticket ? (
                    <>
                      <div className="flex items-center gap-2 rounded-lg bg-primary/10 text-primary px-3 py-2 text-sm">
                        <BadgeCheck className="w-4 h-4 flex-shrink-0" />
                        <span className="truncate">{tr(`أنت مسجّل: ${ticket.fullName}`, `Registered: ${ticket.fullName}`)}</span>
                      </div>
                      <Button onClick={() => setIsRegisterDialogOpen(true)} size="lg" className="w-full rounded-full bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25">
                        <Ticket className={`w-5 h-5 ${isAr ? 'ml-2' : 'mr-2'}`} />
                        {tr('عرض بطاقتي', 'View my badge')}
                      </Button>
                    </>
                  ) : (
                    <Button onClick={() => setIsRegisterDialogOpen(true)} size="lg" className="w-full rounded-full bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25">
                      <CheckCircle2 className={`w-5 h-5 ${isAr ? 'ml-2' : 'mr-2'}`} />
                      {t(language, 'registerNow')}
                    </Button>
                  )}

                  <Button onClick={handleAddToCalendar} variant="outline" size="lg" className="w-full rounded-full">
                    <Calendar className={`w-5 h-5 ${isAr ? 'ml-2' : 'mr-2'}`} />
                    {t(language, 'addToCalendar')}
                  </Button>

                  <div className="flex gap-2">
                    <Button onClick={handleBookmark} variant="outline" className="flex-1" aria-label={tr('حفظ', 'Save')}>
                      <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-primary' : ''}`} />
                    </Button>
                    <Button onClick={() => setIsShareOpen(true)} variant="outline" className="flex-[3]">
                      <Share2 className={`w-5 h-5 ${isAr ? 'ml-2' : 'mr-2'}`} />
                      {tr('شارك مع الزوار', 'Share with visitors')}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Organizer Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">{t(language, 'eventOrganizer')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={event.organizer.logo}
                      alt={organizerName}
                      className="w-16 h-16 rounded-xl object-cover border bg-white flex-shrink-0"
                    />
                    <h4 className="leading-snug">{organizerName}</h4>
                  </div>
                  {organizerDescription && <p className="text-sm text-muted-foreground">{organizerDescription}</p>}
                  <div className="space-y-2 text-sm">
                    {event.organizer.email && (
                      <a href={`mailto:${event.organizer.email}`} className="flex items-center gap-2 text-primary hover:underline" dir="ltr">
                        <Mail className="w-4 h-4" />
                        {event.organizer.email}
                      </a>
                    )}
                    {event.organizer.phone && (
                      <a href={`tel:${event.organizer.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 text-primary hover:underline" dir="ltr">
                        <Phone className="w-4 h-4" />
                        {event.organizer.phone}
                      </a>
                    )}
                    {event.organizer.website && (
                      <a
                        href={event.organizer.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-primary hover:underline"
                      >
                        <ExternalLink className="w-4 h-4" />
                        {t(language, 'visitWebsite')}
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Event Location Map */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    {t(language, 'location')}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{t(language, 'venue')}</p>
                    <p className="text-sm font-medium">{event.venue}</p>
                    <p className="text-xs text-muted-foreground">{event.location}</p>
                  </div>
                  <div className="w-full h-32 rounded-lg overflow-hidden border bg-secondary/30 relative">
                    <div ref={mapRef} className="w-full h-full z-0" />
                    <style>{`
                      .leaflet-container {
                        height: 100%;
                        width: 100%;
                        z-index: 0;
                      }
                      .leaflet-control-zoom {
                        border: none !important;
                        box-shadow: 0 2px 8px rgba(0,0,0,0.15) !important;
                      }
                      .leaflet-control-zoom a {
                        background-color: white !important;
                        color: hsl(var(--primary)) !important;
                        border: 1px solid hsl(var(--border)) !important;
                      }
                      .leaflet-control-zoom a:hover {
                        background-color: hsl(var(--primary)) !important;
                        color: white !important;
                      }
                      .leaflet-popup-content-wrapper {
                        border-radius: 8px !important;
                      }
                      .leaflet-popup-content {
                        margin: 12px !important;
                        font-size: 14px !important;
                      }
                    `}</style>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full"
                    size="sm"
                    onClick={() => {
                      const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.venue + ', ' + event.location)}`;
                      window.open(mapsUrl, '_blank', 'noopener,noreferrer');
                    }}
                  >
                    <MapPin className={`w-4 h-4 ${isAr ? 'ml-2' : 'mr-2'}`} />
                    {t(language, 'openInGoogleMaps')}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>

      {/* زر التسجيل العائم */}
      <div className="pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] sm:bottom-6 z-40 flex justify-center px-[10px]">
        <button
          onClick={() => setIsRegisterDialogOpen(true)}
          className="pointer-events-auto group flex items-center gap-3 rounded-full bg-primary py-2.5 ps-3 pe-6 text-white shadow-2xl shadow-primary/40 ring-4 ring-white/70 transition-all hover:-translate-y-0.5 hover:shadow-primary/60 active:translate-y-0 focus:outline-none focus-visible:ring-primary/50"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20 transition-transform group-hover:scale-110">
            {ticket ? <BadgeCheck className="h-6 w-6" /> : <CheckCircle2 className="h-6 w-6" />}
          </span>
          <span className="flex flex-col items-start leading-tight">
            <span className="text-base font-semibold">
              {ticket ? tr('عرض بطاقتي', 'View my badge') : t(language, 'registerNow')}
            </span>
            <span className="text-xs text-white/80">
              {ticket
                ? tr('بطاقة الدخول مع رمز QR', 'Entry badge with QR code')
                : event.entryType === 'free'
                  ? tr(`الدخول مجاني · ${dates}`, `Free entry · ${dates}`)
                  : dates}
            </span>
          </span>
        </button>
      </div>

      <RegistrationDialog
        open={isRegisterDialogOpen}
        onOpenChange={setIsRegisterDialogOpen}
        language={language}
        eventId={event.id}
        eventTitle={title}
        eventDates={dates}
        venue={event.venue}
        eventUrl={eventUrl}
        defaultName={userProfile?.name}
        defaultEmail={userProfile?.email}
        onRegistered={setTicket}
        onAddToCalendar={handleAddToCalendar}
      />

      <ShareDialog
        open={isShareOpen}
        onOpenChange={setIsShareOpen}
        language={language}
        eventTitle={title}
        eventDates={dates}
        venue={event.venue}
        url={eventUrl}
      />
    </div>
  );
}
