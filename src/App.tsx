import { useEffect, useState } from 'react';
import { HomePage } from './components/HomePage';
import { VisitorDashboard } from './components/VisitorDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { EventDetails } from './components/EventDetails';
import { EventsPage } from './components/EventsPage';
import { AboutPage } from './components/AboutPage';
import { ChatBot } from './components/ChatBot';
import { LoginDialog } from './components/LoginDialog';
import { Toaster } from './components/ui/sonner';
import { Language, getDirection } from './lib/i18n';
import { mockEvents, getEventSlug, findEventBySlug } from './lib/mockData';
import { pageSeo, eventSeo } from './lib/seoContent';
import { applySeo, SITE_URL } from './lib/seo';

type Page = 'home' | 'visitor' | 'admin' | 'event' | 'events' | 'about';

const PAGE_PATHS: Record<Exclude<Page, 'event'>, string> = {
  home: '/',
  events: '/events',
  about: '/about',
  admin: '/admin',
  visitor: '/visitor',
};

// تحويل الرابط الحالي إلى صفحة (وفعالية إن وُجدت)
function parsePath(pathname: string): { page: Page; eventId: string | null } {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const entry = Object.entries(PAGE_PATHS).find(([, path]) => path === clean);
  if (entry) return { page: entry[0] as Page, eventId: null };
  const event = findEventBySlug(clean.slice(1));
  if (event) return { page: 'event', eventId: event.id };
  return { page: 'home', eventId: null };
}

export default function App() {
  const initial = parsePath(window.location.pathname);
  const [currentPage, setCurrentPage] = useState<Page>(initial.page);
  const [language, setLanguage] = useState<Language>('ar');
  const [selectedEventId, setSelectedEventId] = useState<string | null>(initial.eventId);
  const [_isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoginDialogOpen, setIsLoginDialogOpen] = useState(false);
  const [userProfile, setUserProfile] = useState<{
    name: string;
    email: string;
    phone?: string;
    avatar?: string;
  } | null>(null);

  // مزامنة الرابط مع الصفحة الحالية
  useEffect(() => {
    const event = mockEvents.find((e) => e.id === selectedEventId);
    const path =
      currentPage === 'event' && event ? '/' + getEventSlug(event) : PAGE_PATHS[currentPage as Exclude<Page, 'event'>] ?? '/';
    if (window.location.pathname !== path) {
      window.history.pushState(null, '', path);
    }
    window.scrollTo(0, 0);
  }, [currentPage, selectedEventId]);

  // عنوان التاب ووصف البحث ومعاينة المشاركة لكل صفحة
  useEffect(() => {
    const event = mockEvents.find((e) => e.id === selectedEventId);
    const seoLang = language === 'ar' ? 'ar' : 'en'; // نصوص SEO متوفرة بالعربية والإنكليزية
    if (currentPage === 'event' && event) {
      const { title, description } = eventSeo(event, seoLang);
      applySeo(
        {
          title,
          description,
          path: '/' + getEventSlug(event),
          image: event.image.startsWith('http')
            ? event.image
            : event.image.startsWith('/')
              ? SITE_URL + event.image
              : undefined,
        },
        language
      );
    } else {
      const page = currentPage === 'event' ? 'home' : currentPage;
      applySeo({ ...pageSeo[page][seoLang], path: PAGE_PATHS[page] }, language);
    }
  }, [currentPage, selectedEventId, language]);

  // زر الرجوع/التقدم في المتصفح
  useEffect(() => {
    const onPopState = () => {
      const { page, eventId } = parsePath(window.location.pathname);
      setSelectedEventId(eventId);
      setCurrentPage(page);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const navigateToEvent = (eventId: string) => {
    setSelectedEventId(eventId);
    setCurrentPage('event');
  };

  const handleLoginClick = () => {
    setIsLoginDialogOpen(true);
  };

  const handleLoginSuccess = (user: { name: string; email: string; phone: string }) => {
    setIsLoggedIn(true);
    setUserProfile(user);
    setCurrentPage('visitor');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserProfile(null);
    setCurrentPage('home');
  };

  const direction = getDirection(language);

  return (
    <div dir={direction} className="min-h-screen bg-background">
      {currentPage === 'home' && (
        <HomePage
          language={language}
          onToggleLanguage={toggleLanguage}
          onNavigateHome={() => setCurrentPage('home')}
          onNavigateToEvents={() => setCurrentPage('events')}
          onNavigateToAdmin={() => setCurrentPage('admin')}
          onNavigateToAbout={() => setCurrentPage('about')}
          onNavigateToEvent={navigateToEvent}
          onNavigateToVisitor={handleLoginClick}
          userProfile={userProfile}
          onLogout={handleLogout}
        />
      )}

      {currentPage === 'events' && (
        <EventsPage
          language={language}
          onToggleLanguage={toggleLanguage}
          onNavigateHome={() => setCurrentPage('home')}
          onNavigateToEvents={() => setCurrentPage('events')}
          onNavigateToAdmin={() => setCurrentPage('admin')}
          onNavigateToAbout={() => setCurrentPage('about')}
          onNavigateToEvent={navigateToEvent}
          onNavigateToVisitor={handleLoginClick}
          userProfile={userProfile}
          onLogout={handleLogout}
        />
      )}

      {currentPage === 'about' && (
        <AboutPage
          language={language}
          onToggleLanguage={toggleLanguage}
          onNavigateHome={() => setCurrentPage('home')}
          onNavigateToEvents={() => setCurrentPage('events')}
          onNavigateToAdmin={() => setCurrentPage('admin')}
          onNavigateToAbout={() => setCurrentPage('about')}
          onNavigateToVisitor={handleLoginClick}
          userProfile={userProfile}
          onLogout={handleLogout}
        />
      )}

      {currentPage === 'visitor' && (
        <VisitorDashboard
          language={language}
          onToggleLanguage={toggleLanguage}
          onNavigateHome={() => setCurrentPage('home')}
          onNavigateToEvent={navigateToEvent}
          userProfile={userProfile}
          onLogout={handleLogout}
        />
      )}

      {currentPage === 'admin' && (
        <AdminDashboard
          language={language}
          onToggleLanguage={toggleLanguage}
          onNavigateHome={() => setCurrentPage('home')}
          onNavigateToEvents={() => setCurrentPage('events')}
          onNavigateToAdmin={() => setCurrentPage('admin')}
        />
      )}

      {currentPage === 'event' && selectedEventId && (
        <EventDetails
          eventId={selectedEventId}
          language={language}
          onToggleLanguage={toggleLanguage}
          onNavigateHome={() => setCurrentPage('home')}
          onNavigateToVisitor={handleLoginClick}
          userProfile={userProfile}
          onLogout={handleLogout}
        />
      )}

      <ChatBot language={language} />
      
      <LoginDialog
        language={language}
        isOpen={isLoginDialogOpen}
        onClose={() => setIsLoginDialogOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
      
      <Toaster 
        position={direction === 'rtl' ? 'top-left' : 'top-right'}
        dir={direction}
      />
    </div>
  );
}