import { useState } from 'react';
import { Search, Calendar, MapPin, Filter, Grid, List, ArrowRight } from 'lucide-react';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface EventsPageProps {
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

export function EventsPage({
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
}: EventsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedLocation, setSelectedLocation] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [eventType, setEventType] = useState<'upcoming' | 'documented'>('upcoming');
  const direction = getDirection(language);

  const filteredEvents = mockEvents.filter((event) => {
    const matchesType = eventType === 'upcoming' ? event.isUpcoming : !event.isUpcoming;
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          event.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
    const matchesLocation = selectedLocation === 'all' || 
                           event.location.toLowerCase().includes(selectedLocation.toLowerCase());
    
    return matchesType && matchesSearch && matchesCategory && matchesLocation;
  });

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
        currentPage="events"
      />

      {/* Page Header */}
      <section className="bg-gradient-to-r from-primary to-primary-light text-white py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl mb-4">
              {t(language, 'events')}
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              {language === 'ar' ? 'اكتشف وسجل في فعاليات ومعارض مذهلة' : 'Discover and register for amazing events and exhibitions'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="container mx-auto px-4 -mt-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-xl p-6"
        >
          {/* Event Type Tabs */}
          <Tabs value={eventType} onValueChange={(value) => setEventType(value as 'upcoming' | 'documented')} className="mb-6" dir={direction}>
            <TabsList className="grid w-full max-w-md grid-cols-2 mx-auto gap-1">
              <TabsTrigger value="upcoming" className="text-xs sm:text-sm data-[state=active]:bg-primary data-[state=active]:text-white [&[data-state=active]]:text-white [&[data-state=active]_*]:text-white">
                <Calendar className={`w-3 h-3 sm:w-4 sm:h-4 transition-colors ${language === 'ar' ? 'ml-1 sm:ml-2' : 'mr-1 sm:mr-2'}`} />
                <span className="hidden sm:inline">{t(language, 'upcomingEvents')}</span>
                <span className="sm:hidden">{t(language, 'upcoming')}</span>
              </TabsTrigger>
              <TabsTrigger value="documented" className="text-xs sm:text-sm data-[state=active]:bg-primary data-[state=active]:text-white [&[data-state=active]]:text-white [&[data-state=active]_*]:text-white">
                <List className={`w-3 h-3 sm:w-4 sm:h-4 transition-colors ${language === 'ar' ? 'ml-1 sm:ml-2' : 'mr-1 sm:mr-2'}`} />
                <span className="hidden sm:inline">{t(language, 'documentedEvents')}</span>
                <span className="sm:hidden">{t(language, 'documented')}</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Search and Filters */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-4">
              <label className="block text-sm mb-2 text-muted-foreground">{t(language, 'search')}</label>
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

            <div className="md:col-span-3">
              <label className="block text-sm mb-2 text-muted-foreground">{t(language, 'category')}</label>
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
            </div>

            <div className="md:col-span-3">
              <label className="block text-sm mb-2 text-muted-foreground">{t(language, 'location')}</label>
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
                  <SelectItem value="amman" dir={direction}>{t(language, 'amman')}</SelectItem>
                  <SelectItem value="abu dhabi" dir={direction}>{t(language, 'abuDhabi')}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm mb-2 text-muted-foreground">{t(language, 'viewMode')}</label>
              <div className="flex gap-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="icon"
                  onClick={() => setViewMode('grid')}
                  className={viewMode === 'grid' ? 'bg-primary' : ''}
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="icon"
                  onClick={() => setViewMode('list')}
                  className={viewMode === 'list' ? 'bg-primary' : ''}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-4 text-sm text-muted-foreground">
            {t(language, 'foundResults')} {filteredEvents.length} {filteredEvents.length !== 1 ? t(language, 'results') : (language === 'ar' ? 'نتيجة' : 'result')}
          </div>
        </motion.div>
      </section>

      {/* Events Grid/List */}
      <section className="container mx-auto px-4 py-12">
        {filteredEvents.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-12 h-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl mb-2">{language === 'ar' ? 'لم يتم العثور على فعاليات' : 'No events found'}</h3>
            <p className="text-muted-foreground mb-6">{language === 'ar' ? 'حاول تعديل الفلاتر أو استعلام البحث' : 'Try adjusting your filters or search query'}</p>
            <Button onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
              setSelectedLocation('all');
            }}>
              {t(language, 'clearFilters')}
            </Button>
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className={viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-4'
            }
          >
            {filteredEvents.map((event) => (
              <motion.div key={event.id} variants={itemVariants}>
                {viewMode === 'grid' ? (
                  <Card className="overflow-hidden hover:shadow-xl transition-all group cursor-pointer h-full flex flex-col">
                    <div
                      className="h-48 bg-cover bg-center relative overflow-hidden"
                      style={{ backgroundImage: `url(${event.image})` }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <Badge className={`absolute ${language === 'ar' ? 'left-4' : 'right-4'} top-4 bg-accent text-accent-foreground`}>
                        {event.entryType === 'free' ? t(language, 'free') : event.entryType === 'paid' ? t(language, 'paid') : t(language, 'private')}
                      </Badge>
                      {event.isFeatured && (
                        <Badge className={`absolute ${language === 'ar' ? 'right-4' : 'left-4'} top-4 bg-primary text-white`}>
                          {t(language, 'featured')}
                        </Badge>
                      )}
                    </div>
                    <CardContent className="p-6 flex-1 flex flex-col">
                      <div className="mb-2">
                        <Badge variant="outline" className="text-xs">
                          {eventCategories.find(c => c.id === event.category)?.name || event.category}
                        </Badge>
                      </div>
                      <h3 className="text-xl mb-2 group-hover:text-primary transition-colors">
                        {language === 'ar' && event.titleAr ? event.titleAr : event.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1">
                        {language === 'ar' && event.descriptionAr ? event.descriptionAr : event.description}
                      </p>
                      <div className="space-y-2 text-sm mb-4">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(event.startDate).toLocaleDateString()} - {new Date(event.endDate).toLocaleDateString()}</span>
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
                ) : (
                  <Card className="overflow-hidden hover:shadow-lg transition-all group cursor-pointer">
                    <div className="flex flex-col md:flex-row">
                      <div
                        className="w-full md:w-64 h-48 md:h-auto bg-cover bg-center relative"
                        style={{ backgroundImage: `url(${event.image})` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />
                        {event.isFeatured && (
                          <Badge className={`absolute top-4 ${language === 'ar' ? 'right-4' : 'left-4'} bg-primary text-white`}>
                            {t(language, 'featured')}
                          </Badge>
                        )}
                      </div>
                      <CardContent className="flex-1 p-6">
                        <div className="flex flex-col h-full">
                          <div className="flex flex-wrap gap-2 mb-3">
                            <Badge variant="outline" className="text-xs">
                              {eventCategories.find(c => c.id === event.category)?.name || event.category}
                            </Badge>
                            <Badge className="bg-accent text-accent-foreground text-xs">
                              {event.entryType === 'free' ? t(language, 'free') : event.entryType === 'paid' ? t(language, 'paid') : t(language, 'private')}
                            </Badge>
                          </div>
                          <h3 className="text-2xl mb-2 group-hover:text-primary transition-colors">
                            {language === 'ar' && event.titleAr ? event.titleAr : event.title}
                          </h3>
                          <p className="text-muted-foreground mb-4 line-clamp-2">
                            {language === 'ar' && event.descriptionAr ? event.descriptionAr : event.description}
                          </p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm mb-4">
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Calendar className="w-4 h-4" />
                              <span>{new Date(event.startDate).toLocaleDateString()} - {new Date(event.endDate).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <MapPin className="w-4 h-4" />
                              <span>{event.location}</span>
                            </div>
                          </div>
                          <div className="mt-auto">
                            <Button
                              onClick={() => onNavigateToEvent(event.id)}
                              className="bg-primary hover:bg-primary/90"
                            >
                              {t(language, 'viewDetails')}
                              <ArrowRight className={`w-4 h-4 ${language === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}
      </section>
    </div>
  );
}
