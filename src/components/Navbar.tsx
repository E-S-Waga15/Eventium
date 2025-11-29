import { Menu, X, Globe, User, LogOut } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { motion, AnimatePresence } from 'motion/react';
import { t, Language, getDirection } from '../lib/i18n';
import logo from '../assets/logo.png';
import textLogo from '../assets/textLogo.png';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from './ui/dropdown-menu';

interface NavbarProps {
  language: Language;
  onToggleLanguage: () => void;
  onNavigateHome: () => void;
  onNavigateToEvents: () => void;
  onNavigateToAdmin: () => void;
  onNavigateToAbout: () => void;
  onNavigateToVisitor?: () => void;
  userProfile?: {
    name: string;
    email: string;
    avatar?: string;
  } | null;
  onLogout?: () => void;
  currentPage?: string;
}

export function Navbar({
  language,
  onToggleLanguage,
  onNavigateHome,
  onNavigateToEvents,
  onNavigateToAdmin,
  onNavigateToAbout,
  onNavigateToVisitor,
  userProfile,
  onLogout,
  currentPage = 'home',
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const direction = getDirection(language);

  const navItems = [
    { id: 'home', label: t(language, 'home'), onClick: onNavigateHome },
    { id: 'events', label: t(language, 'events'), onClick: onNavigateToEvents },
    { id: 'organizers', label: t(language, 'organizers'), onClick: onNavigateToAdmin },
    { id: 'about', label: t(language, 'about'), onClick: onNavigateToAbout },
  ];

  const handleNavClick = (onClick: () => void) => {
    onClick();
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white border-b border-border sticky top-0 z-50 shadow-sm" dir={direction}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: direction === 'rtl' ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 cursor-pointer flex-shrink-0"
            onClick={onNavigateHome}
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center">
              <img src={logo} alt="Eventium Logo" className="w-full h-full" />
            </div>
            <img src={textLogo} alt="Eventium" className="h-6 sm:h-7" />
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4 lg:gap-8">
            {navItems.map((item, index) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleNavClick(item.onClick)}
                className={`px-3 py-2 rounded-md transition-colors text-sm lg:text-base ${
                  currentPage === item.id
                    ? 'text-primary bg-primary/10'
                    : 'text-muted-foreground hover:text-primary hover:bg-primary/5'
                }`}
              >
                {item.label}
              </motion.button>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2 lg:gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleLanguage}
              className="gap-2"
            >
              <Globe className="w-4 h-4" />
              <span className="hidden lg:inline">{language === 'ar' ? 'العربية' : 'English'}</span>
              <span className="lg:hidden">{language === 'ar' ? 'ع' : 'EN'}</span>
            </Button>

            {userProfile ? (
              <DropdownMenu dir={direction}>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2">
                    <User className="w-4 h-4" />
                    <span className="max-w-[100px] truncate hidden lg:inline">{userProfile.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align={direction === 'rtl' ? 'start' : 'end'}>
                  <DropdownMenuItem onClick={onNavigateToVisitor}>
                    <User className="w-4 h-4 mr-2 ml-2" />
                    {t(language, 'dashboard')}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={onLogout}>
                    <LogOut className="w-4 h-4 mr-2 ml-2" />
                    {t(language, 'logout')}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button 
                onClick={onNavigateToVisitor} 
                size="sm"
                className="bg-primary hover:bg-primary/90"
              >
                {t(language, 'login')}
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleLanguage}
              className="w-9 h-9"
            >
              <Globe className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-9 h-9"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border bg-white"
          >
            <div className="container mx-auto px-4 py-4 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.onClick)}
                  className={`w-full text-${direction === 'rtl' ? 'right' : 'left'} px-4 py-3 rounded-md transition-colors ${
                    currentPage === item.id
                      ? 'text-primary bg-primary/10'
                      : 'text-muted-foreground hover:text-primary hover:bg-primary/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              
              <div className="pt-2 border-t">
                {userProfile ? (
                  <>
                    <button
                      onClick={() => {
                        handleNavClick(onNavigateToVisitor || (() => {}));
                      }}
                      className="w-full text-${direction === 'rtl' ? 'right' : 'left'} px-4 py-3 rounded-md flex items-center gap-2 text-muted-foreground hover:text-primary hover:bg-primary/5"
                    >
                      <User className="w-4 h-4" />
                      {t(language, 'dashboard')}
                    </button>
                    <button
                      onClick={() => {
                        handleNavClick(onLogout || (() => {}));
                      }}
                      className="w-full text-${direction === 'rtl' ? 'right' : 'left'} px-4 py-3 rounded-md flex items-center gap-2 text-muted-foreground hover:text-primary hover:bg-primary/5"
                    >
                      <LogOut className="w-4 h-4" />
                      {t(language, 'logout')}
                    </button>
                  </>
                ) : (
                  <Button
                    onClick={() => handleNavClick(onNavigateToVisitor || (() => {}))}
                    className="w-full bg-primary hover:bg-primary/90"
                    size="lg"
                  >
                    {t(language, 'login')}
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}