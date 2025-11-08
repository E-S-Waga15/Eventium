import { useState } from 'react';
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

type Page = 'home' | 'visitor' | 'admin' | 'event' | 'events' | 'about';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [language, setLanguage] = useState<Language>('en');
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [_isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoginDialogOpen, setIsLoginDialogOpen] = useState(false);
  const [userProfile, setUserProfile] = useState<{
    name: string;
    email: string;
    phone?: string;
    avatar?: string;
  } | null>(null);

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
          onNavigateToAbout={() => setCurrentPage('about')}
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