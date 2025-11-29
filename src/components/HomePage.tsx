import { useState, useEffect } from 'react';
import { Search, Calendar, MapPin, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Navbar } from './Navbar';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { t, Language, getDirection } from '../lib/i18n';
import { mockEvents, eventCategories } from '../lib/mockData';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

interface HomePageProps {
  language: Language;
  onToggleLanguage: () => void;
  onNavigateHome: () => void;
  onNavigateToEvents: () => void;
  onNavigateToAdmin: () => void;
  onNavigateToAbout: () => void;
  onNavigateToEvent: (eventId: string) => void;
  onNavigateToVisitor?: () => void;
  userProfile?: {
    name: string;
    email: string;
    avatar?: string;
  } | null;
  onLogout?: () => void;
}

export function HomePage({
  language,
  onToggleLanguage,
  onNavigateHome,
  onNavigateToEvents,
  onNavigateToAdmin,
  onNavigateToAbout,
  onNavigateToEvent,
  onNavigateToVisitor,
  userProfile,
  onLogout,
}: HomePageProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedLocation, setSelectedLocation] = useState<string>('all');

  const featuredEvents = mockEvents.filter(event => event.isFeatured && event.isUpcoming);
  const upcomingEvents = mockEvents.filter(event => event.isUpcoming).slice(0, 6);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredEvents.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [featuredEvents.length]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const direction = getDirection(language);

  return (
    <div className="min-h-screen bg-background" dir={direction}>
      <Navbar
        language={language}
        onToggleLanguage={onToggleLanguage}
        onNavigateHome={onNavigateHome}
        onNavigateToEvents={onNavigateToEvents}
        onNavigateToAdmin={onNavigateToAdmin}
        onNavigateToAbout={onNavigateToAbout}
        onNavigateToVisitor={onNavigateToVisitor}
        userProfile={userProfile}
        onLogout={onLogout}
        currentPage="home"
      />

      {/* Hero Banner Carousel */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden">
        {featuredEvents.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0 }}
            animate={{
              opacity: currentSlide === index ? 1 : 0,
              scale: currentSlide === index ? 1 : 1.1,
            }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0"
            style={{ pointerEvents: currentSlide === index ? 'auto' : 'none' }}
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${event.image})`,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
            </div>

            <div className="relative h-full container mx-auto px-4 flex items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: currentSlide === index ? 1 : 0, x: currentSlide === index ? 0 : -50 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="max-w-2xl text-white"
              >
                <Badge className="mb-4 bg-accent text-accent-foreground">
                  <Sparkles className={`w-3 h-3 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                  {t(language, 'categories')}
                </Badge>
                <h1 className="text-4xl md:text-6xl mb-4">
                  {language === 'ar' && event.titleAr ? event.titleAr : event.title}
                </h1>
                <p className="text-xl mb-6 text-gray-200">
                  {language === 'ar' && event.descriptionAr ? event.descriptionAr : event.description}
                </p>
                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    <span>{ new Date(event.startDate).toLocaleDateString('en-GB', { 
                          year: 'numeric', 
                          month: 'numeric', 
                          day: 'numeric' 
                        }).replace(/\//g, '/')
                    }</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    <span>{event.location}</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button
                    onClick={() => onNavigateToEvent(event.id)}
                    size="lg"
                    className="bg-accent hover:bg-accent/90 text-accent-foreground"
                  >
                    {t(language, 'viewDetails')}
                    <ArrowRight className={`w-4 h-4 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} />
                  </Button>
                  <Button
                    onClick={onNavigateToEvents}
                    variant="outline"
                    size="lg"
                    className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
                  >
                    {t(language, 'exploreEvents')}
                  </Button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        ))}

        {/* Carousel Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
          {featuredEvents.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              aria-label={language === 'ar' ? `انتقل إلى الشريحة ${index + 1}` : `Go to slide ${index + 1}`}
              className={`h-3 rounded-full transition-all ${
                currentSlide === index ? 'bg-accent w-8' : 'bg-white/50 w-3'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Search & Filters */}
      <section className="container mx-auto px-4 -mt-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-xl p-6 md:p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className={`absolute ${language === 'ar' ? 'right-3' : 'left-3'} top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5`} />
                <Input
                  type="text"
                  placeholder={t(language, 'searchPlaceholder')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`${language === 'ar' ? 'pr-10' : 'pl-10'} bg-input-background`}
                />
              </div>
            </div>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="bg-input-background" dir={direction}>
                <SelectValue placeholder={t(language, 'allCategories')} />
              </SelectTrigger>
              <SelectContent dir={direction}>
                <SelectItem value="all" dir={direction}>{t(language, 'allCategories')}</SelectItem>
                {eventCategories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id} dir={direction}>
                    {language === 'ar' ? cat.nameAr : cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

                <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger className="bg-input-background" dir={direction}>
                <SelectValue placeholder={t(language, 'allLocations')} />
              </SelectTrigger>
              <SelectContent dir={direction}>
                <SelectItem value="all" dir={direction}>{t(language, 'allLocations')}</SelectItem>
                <SelectItem value="dubai" dir={direction}>{t(language, 'dubai')}</SelectItem>
                <SelectItem value="riyadh" dir={direction}>{t(language, 'riyadh')}</SelectItem>
                <SelectItem value="cairo" dir={direction}>{t(language, 'cairo')}</SelectItem>
                <SelectItem value="doha" dir={direction}>{t(language, 'doha')}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </motion.div>
      </section>

      {/* Event Categories */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl mb-4 text-primary">
            {t(language, 'categories')}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t(language, 'exploreEventsAcross')}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
        >
          {eventCategories.map((category) => (
            <motion.div key={category.id} variants={itemVariants}>
              <Card
                className="cursor-pointer hover:shadow-lg transition-all group overflow-hidden"
                onClick={() => {
                  setSelectedCategory(category.id);
                  onNavigateToEvents();
                }}
              >
                <CardContent className="p-6 text-center">
                  <div
                    className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: `${category.color}20` }}
                  >
                    <div
                      className="w-8 h-8 rounded-full"
                      style={{ backgroundColor: category.color }}
                    />
                  </div>
                  <h3 className="text-sm">
                    {language === 'ar' ? category.nameAr : category.name}
                  </h3>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Upcoming Events */}
      <section className="container mx-auto px-4 py-16 bg-secondary/30">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl mb-4 text-primary">
            {t(language, 'upcomingEvents')}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t(language, 'dontMissOut')}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
        >
          {upcomingEvents.map((event) => (
            <motion.div key={event.id} variants={itemVariants}>
              <Card className="overflow-hidden hover:shadow-xl transition-all group cursor-pointer">
                <div
                  className="h-48 bg-cover bg-center relative overflow-hidden"
                  style={{ backgroundImage: `url(${event.image})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <Badge className={`absolute top-4 ${language === 'ar' ? 'left-4' : 'right-4'} bg-accent text-accent-foreground`}>
                    {event.entryType === 'free' ? t(language, 'free') : event.entryType === 'paid' ? t(language, 'paid') : t(language, 'private')}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl mb-2 group-hover:text-primary transition-colors">
                    {language === 'ar' && event.titleAr ? event.titleAr : event.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {language === 'ar' && event.descriptionAr ? event.descriptionAr : event.description}
                  </p>
                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(event.startDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <Button
                    onClick={() => onNavigateToEvent(event.id)}
                    className="w-full bg-primary hover:bg-primary/90"
                  >
                    {t(language, 'viewDetails')}
                    <ArrowRight className={`w-4 h-4 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center">
          <Button
            onClick={onNavigateToEvents}
            variant="outline"
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-white"
          >
            {t(language, 'exploreEvents')}
            <ArrowRight className={`w-4 h-4 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} />
          </Button>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary to-primary-light rounded-2xl p-12 text-center text-white relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-64 h-64 bg-accent rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full translate-x-1/2 translate-y-1/2" />
          </div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl mb-4">{t(language, 'readyToDiscover')}</h2>
            <p className="text-xl mb-8 opacity-90">
              {t(language, 'joinThousands')}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                onClick={onNavigateToVisitor}
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                {t(language, 'getStarted')}
                <ArrowRight className={`w-4 h-4 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} />
              </Button>
              <Button
                onClick={onNavigateToEvents}
                variant="outline"
                size="lg"
                className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
              >
                {t(language, 'browseEvents')}
              </Button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                  <span className="text-primary text-xl">E</span>
                </div>
                <span className="text-xl">Eventium</span>
              </div>
              <p className="text-white/80">
                {t(language, 'aboutUsDescription')}
              </p>
            </div>
            <div>
              <h4 className="mb-4">{t(language, 'home')}</h4>
              <ul className="space-y-2 text-white/80">
                <li><button onClick={onNavigateHome} className="hover:text-white transition-colors">{t(language, 'home')}</button></li>
                <li><button onClick={onNavigateToEvents} className="hover:text-white transition-colors">{t(language, 'events')}</button></li>
                <li><button onClick={onNavigateToAdmin} className="hover:text-white transition-colors">{t(language, 'organizers')}</button></li>
                <li><button onClick={onNavigateToAbout} className="hover:text-white transition-colors">{t(language, 'about')}</button></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">{t(language, 'categories')}</h4>
              <ul className="space-y-2 text-white/80">
                {eventCategories.slice(0, 4).map((cat) => (
                  <li key={cat.id}>
                    <button className="hover:text-white transition-colors">
                      {language === 'ar' ? cat.nameAr : cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-4">{t(language, 'location')}</h4>
              <ul className="space-y-2 text-white/80">
                <li className="dir-ltr">info@eventium.com</li>
                <li className="dir-ltr">+1 234 567 890</li>
                <li>{t(language, 'dubai')}</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/60">
            <p>&copy; 2025 Eventium. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
