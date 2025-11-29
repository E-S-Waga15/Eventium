import { useState, useEffect, useRef } from 'react';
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
} from 'lucide-react';
import { motion } from 'motion/react';
import { Navbar } from './Navbar';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner';
import { t, Language, getDirection } from '../lib/i18n';
import { mockEvents } from '../lib/mockData';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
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

export function EventDetails({
  eventId,
  language,
  onToggleLanguage,
  onNavigateHome,
  onNavigateToVisitor,
  userProfile,
  onLogout,
}: EventDetailsProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isRegisterDialogOpen, setIsRegisterDialogOpen] = useState(false);
  const [registrationData, setRegistrationData] = useState({
    fullName: '',
    email: '',
    phone: '',
  });
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  const event = mockEvents.find((e) => e.id === eventId);
  const direction = getDirection(language);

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

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    toast.success(isBookmarked ? t(language, 'bookmarkRemoved') : t(language, 'eventBookmarked'));
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: event.title,
        text: event.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success(t(language, 'linkCopied'));
    }
  };

  const handleRegister = () => {
    if (!registrationData.fullName || !registrationData.email || !registrationData.phone) {
      toast.error(t(language, 'fillAllFields'));
      return;
    }
    toast.success(t(language, 'eventRegistered'));
    setIsRegisterDialogOpen(false);
    setRegistrationData({ fullName: '', email: '', phone: '' });
  };

  const handleAddToCalendar = () => {
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      event.title
    )}&dates=${event.startDate.replace(/-/g, '')}/${event.endDate.replace(/-/g, '')}&details=${encodeURIComponent(
      event.description
    )}&location=${encodeURIComponent(event.venue + ', ' + event.location)}`;
    window.open(googleCalendarUrl, '_blank');
  };

  // Initialize Leaflet map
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

  return (
    <div className="min-h-screen bg-background" dir={direction}>
      <Navbar
        language={language}
        onToggleLanguage={onToggleLanguage}
        onNavigateHome={onNavigateHome}
        onNavigateToEvents={onNavigateHome}
        onNavigateToAdmin={onNavigateHome}
        onNavigateToAbout={onNavigateHome}
        onNavigateToVisitor={onNavigateToVisitor}
        userProfile={userProfile}
        onLogout={onLogout}
      />

      {/* Hero Section */}
      <section
        className="relative h-[400px] bg-cover bg-center"
        style={{ backgroundImage: `url(${event.image})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />
        <div className="relative h-full container mx-auto px-4 flex flex-col justify-end pb-12">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <Button
              variant="ghost"
              onClick={onNavigateHome}
              className="text-white hover:bg-white/10 mb-4"
            >
              <ArrowLeft className={`w-4 h-4 ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
              {t(language, 'back')}
            </Button>
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge className="bg-accent text-accent-foreground">
                {event.entryType === 'free' ? t(language, 'freeEntry') : event.entryType === 'paid' ? t(language, 'paidEntry') : t(language, 'privateEvent')}
              </Badge>
              {event.isFeatured && (
                <Badge className="bg-primary text-white">{t(language, 'featured')}</Badge>
              )}
            </div>
            <h1 className="text-4xl md:text-5xl text-white mb-4">
              {language === 'ar' && event.titleAr ? event.titleAr : event.title}
            </h1>
            <p className="text-xl text-white/90 max-w-3xl">
              {language === 'ar' && event.descriptionAr ? event.descriptionAr : event.description}
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Event Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>{t(language, 'eventDetails')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Calendar className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{t(language, 'date')}</p>
                        <p className="">
                          {new Date(event.startDate).toLocaleDateString()} - {new Date(event.endDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{t(language, 'venue')}</p>
                        <p className="">{event.venue}</p>
                        <p className="text-sm text-muted-foreground">{event.location}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Building2 className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{t(language, 'organizer')}</p>
                        <p className="">{event.organizer.name}</p>
                        {event.organizer.website && (
                          <a
                            href={event.organizer.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-primary hover:underline flex items-center gap-1"
                          >
                            {t(language, 'visitWebsite')}
                            <ExternalLink className={`w-3 h-3 ${language === 'ar' ? 'mr-1' : 'ml-1'}`} />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Users className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{t(language, 'targetAudience')}</p>
                        <p className="">{event.targetAudience?.join(', ') || t(language, 'allCategories')}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Tabs for Schedule, Participants, Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Tabs defaultValue="schedule" className="w-full" dir={direction}>
                <TabsList className="grid w-full grid-cols-3 gap-1">
                  <TabsTrigger value="schedule" className="text-xs sm:text-sm">{t(language, 'schedule')}</TabsTrigger>
                  <TabsTrigger value="participants" className="text-xs sm:text-sm">{t(language, 'participants')}</TabsTrigger>
                  <TabsTrigger value="gallery" className="text-xs sm:text-sm">{t(language, 'gallery')}</TabsTrigger>
                </TabsList>

                <TabsContent value="schedule">
                  <Card>
                    <CardContent className="pt-6">
                      {event.schedule && event.schedule.length > 0 ? (
                        <div className="space-y-4">
                          {event.schedule.map((item, index) => (
                            <div key={index} className="flex gap-4 items-start">
                              <div className="w-24 flex-shrink-0">
                                <Badge variant="outline">{item.time}</Badge>
                              </div>
                              <div className="flex-1">
                                <p className="">{item.activity}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-center text-muted-foreground py-8">
                          {t(language, 'scheduleAnnouncedSoon')}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="participants">
                  <Card>
                    <CardContent className="pt-6">
                      {event.participants && event.participants.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {event.participants.map((participant) => (
                            <div
                              key={participant.id}
                              className="flex gap-4 p-4 border rounded-lg hover:shadow-md transition-shadow"
                            >
                              <div
                                className="w-16 h-16 rounded-lg bg-cover bg-center flex-shrink-0"
                                style={{ backgroundImage: `url(${participant.logo})` }}
                              />
                              <div className="flex-1 min-w-0">
                                <h4 className="mb-1 truncate">{participant.name}</h4>
                                <p className="text-sm text-muted-foreground mb-1">
                                  {t(language, 'booth')}: {participant.booth}
                                </p>
                                <p className="text-sm text-muted-foreground line-clamp-2">
                                  {participant.description}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-center text-muted-foreground py-8">
                          {t(language, 'participantListUpdatedSoon')}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="gallery">
                  <Card>
                    <CardContent className="pt-6">
                      {event.gallery && event.gallery.length > 0 ? (
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          {event.gallery.map((image, index) => (
                            <div
                              key={index}
                              className="aspect-video bg-cover bg-center rounded-lg hover:scale-105 transition-transform cursor-pointer"
                              style={{ backgroundImage: `url(${image})` }}
                            />
                          ))}
                        </div>
                      ) : (
                        <p className="text-center text-muted-foreground py-8">
                          {t(language, 'galleryAvailableAfter')}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="sticky top-24 space-y-4"
            >
              {/* Registration Card */}
              <Card className="border-primary/20">
                <CardContent className="pt-6 space-y-3">
                  <Button
                    onClick={() => setIsRegisterDialogOpen(true)}
                    size="lg"
                    className="w-full bg-primary hover:bg-primary/90"
                  >
                    <CheckCircle2 className={`w-5 h-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    {t(language, 'registerNow')}
                  </Button>

                  <Button
                    onClick={handleAddToCalendar}
                    variant="outline"
                    size="lg"
                    className="w-full"
                  >
                    <Calendar className={`w-5 h-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    {t(language, 'addToCalendar')}
                  </Button>

                  <div className="flex gap-2">
                    <Button
                      onClick={handleBookmark}
                      variant="outline"
                      className="flex-1"
                    >
                      <Bookmark
                        className={`w-5 h-5 ${isBookmarked ? 'fill-primary' : ''}`}
                      />
                    </Button>
                    <Button onClick={handleShare} variant="outline" className="flex-1">
                      <Share2 className="w-5 h-5" />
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
                    <div
                      className="w-16 h-16 rounded-lg bg-cover bg-center"
                      style={{ backgroundImage: `url(${event.organizer.logo})` }}
                    />
                    <div>
                      <h4 className="">{event.organizer.name}</h4>
                      {event.organizer.website && (
                        <a
                            href={event.organizer.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-primary hover:underline flex items-center gap-1"
                          >
                            {t(language, 'visitWebsite')}
                            <ExternalLink className={`w-3 h-3 ${language === 'ar' ? 'mr-1' : 'ml-1'}`} />
                          </a>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Event Location Map */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    {t(language, 'location')}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{t(language, 'venue')}</p>
                    <p className="font-medium">{event.venue}</p>
                    <p className="text-sm text-muted-foreground mt-1">{event.location}</p>
                  </div>
                  <div className="w-full h-48 rounded-lg overflow-hidden border bg-secondary/30 relative">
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
                      window.open(mapsUrl, '_blank');
                    }}
                  >
                    <MapPin className={`w-4 h-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    {t(language, 'openInGoogleMaps')}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Registration Dialog */}
      <Dialog open={isRegisterDialogOpen} onOpenChange={setIsRegisterDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t(language, 'register')} - {event.title}</DialogTitle>
            <DialogDescription>
              {t(language, 'pleaseFillDetails')}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="fullName" className="mb-3">{t(language, 'fullName')}</Label>
              <Input
                id="fullName"
                value={registrationData.fullName}
                onChange={(e) =>
                  setRegistrationData({ ...registrationData, fullName: e.target.value })
                }
                placeholder={t(language, 'fullName')}
              />
            </div>
            <div>
              <Label htmlFor="email" className="mb-3">{t(language, 'email')}</Label>
              <Input
                id="email"
                type="email"
                value={registrationData.email}
                onChange={(e) =>
                  setRegistrationData({ ...registrationData, email: e.target.value })
                }
                placeholder={t(language, 'email')}
                className="dir-ltr"
              />
            </div>
            <div>
              <Label htmlFor="phone" className="mb-3">{t(language, 'phone')}</Label>
              <Input
                id="phone"
                type="tel"
                value={registrationData.phone}
                onChange={(e) =>
                  setRegistrationData({ ...registrationData, phone: e.target.value })
                }
                placeholder={t(language, 'phone')}
                className="dir-ltr"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsRegisterDialogOpen(false)}>
              {t(language, 'cancel')}
            </Button>
            <Button onClick={handleRegister} className="bg-primary hover:bg-primary/90">
              {t(language, 'submit')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
