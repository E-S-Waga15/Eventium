import { useState } from 'react';
import {
  Calendar,
  Settings,
  Crown,
  Check,
  ArrowLeft,
  Trophy,
  QrCode,
  Clock,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { toast } from 'sonner';
import { t, Language, getDirection } from '../lib/i18n';
import { mockEvents, subscriptionPlans } from '../lib/mockData';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { QRScanner } from './QRScanner';
import { MeetingRequest } from './MeetingRequest';
import { PaymentDialog } from './PaymentDialog';

interface VisitorDashboardProps {
  language: Language;
  onToggleLanguage: () => void;
  onNavigateHome: () => void;
  onNavigateToEvent: (eventId: string) => void;
  userProfile?: {
    name: string;
    email: string;
    avatar?: string;
  } | null;
  onLogout?: () => void;
}

export function VisitorDashboard({
  language,
  onToggleLanguage,
  onNavigateHome,
  onNavigateToEvent,
  userProfile,
  onLogout,
}: VisitorDashboardProps) {
  const [currentPlan, setCurrentPlan] = useState('free');
  const [usageStats, setUsageStats] = useState({
    eventsUsed: 0,
    contactsUsed: 2,
    loyaltyPoints: 150,
  });
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);
  const [selectedPlanForPayment, setSelectedPlanForPayment] = useState<any>(null);

  const upcomingEvents = mockEvents.filter(e => e.isUpcoming).slice(0, 3);
  const bookmarkedEvents = mockEvents.slice(0, 2);

  const handleSelectPlan = (planId: string) => {
    if (planId === currentPlan) {
      toast.info(language === 'ar' ? 'هذه هي باقتك الحالية' : 'This is your current plan');
      return;
    }
    
    const plan = subscriptionPlans.find(p => p.id === planId);
    if (plan) {
      if (plan.price === 0) {
        toast.success(`Successfully switched to ${plan.name}!`);
        setCurrentPlan(planId);
      } else {
        // Open payment dialog for paid plans
        setSelectedPlanForPayment({
          id: plan.id,
          name: language === 'ar' ? plan.nameAr : plan.name,
          price: plan.price,
          features: [
            `${plan.features.events === 'unlimited' ? (language === 'ar' ? 'فعاليات غير محدودة' : 'Unlimited events') : `${plan.features.events} ${language === 'ar' ? 'فعالية' : 'events'}`}`,
            `${plan.features.contacts === 'unlimited' ? (language === 'ar' ? 'جهات اتصال غير محدودة' : 'Unlimited contacts') : `${plan.features.contacts} ${language === 'ar' ? 'جهة اتصال' : 'contacts'}`}`,
            plan.features.qrScans ? (language === 'ar' ? 'مسح رموز QR' : 'QR Code scanning') : '',
            plan.features.analytics ? (language === 'ar' ? 'التحليلات والتقارير' : 'Analytics & Reports') : '',
          ].filter(Boolean),
        });
        setIsPaymentDialogOpen(true);
      }
    }
  };

  const handlePaymentSuccess = () => {
    if (selectedPlanForPayment) {
      setCurrentPlan(selectedPlanForPayment.id);
      toast.success(
        language === 'ar' 
          ? `تم الترقية إلى ${selectedPlanForPayment.name} بنجاح!`
          : `Successfully upgraded to ${selectedPlanForPayment.name}!`
      );
    }
  };

  const handleQRScanSuccess = (data: { boothId: string; exhibitorName: string; points: number }) => {
    setUsageStats(prev => ({
      ...prev,
      loyaltyPoints: prev.loyaltyPoints + data.points,
    }));
  };

  const activePlan = subscriptionPlans.find(p => p.id === currentPlan);
  const direction = getDirection(language);

  return (
    <div className="min-h-screen bg-secondary/30" dir={direction}>
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary-light text-white">
        <div className="container mx-auto px-4 py-4 sm:py-8">
          <Button
            variant="ghost"
            onClick={onNavigateHome}
            className="text-white hover:bg-white/10 mb-4"
          >
            <ArrowLeft className={`w-4 h-4 ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
            {t(language, 'backToHome')}
          </Button>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl sm:text-3xl md:text-4xl mb-2">
                {t(language, 'visitorDashboard')}
              </h1>
              <p className="text-base sm:text-xl opacity-90 truncate">
                {t(language, 'welcomeBack')}, {userProfile?.name || 'Guest'}!
              </p>
            </div>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              <QRScanner language={language} onScanSuccess={handleQRScanSuccess} />
              <MeetingRequest language={language} />
              <Button variant="outline" size="sm" className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 text-xs sm:text-sm">
                <Settings className={`w-4 h-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                <span className="hidden sm:inline">{t(language, 'settings')}</span>
              </Button>
              <Button onClick={onLogout} variant="outline" size="sm" className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 text-xs sm:text-sm">
                <span className="hidden sm:inline">{t(language, 'logout')}</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-4 sm:py-8">
        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8"
        >
          {/* Current Plan */}
          <Card className="border-primary/20">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm">{t(language, 'currentPlan')}</CardTitle>
              <Crown className="w-4 h-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl mb-1">{language === 'ar' ? activePlan?.nameAr : activePlan?.name}</div>
              <p className="text-xs text-muted-foreground">
                {activePlan?.price === 0 ? t(language, 'freeForever') : <span className="dir-ltr">${activePlan?.price}</span>}
              </p>
            </CardContent>
          </Card>

          {/* Events Usage */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm">{t(language, 'eventsAccess')}</CardTitle>
              <Calendar className="w-4 h-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl mb-1">
                {usageStats.eventsUsed} / {activePlan?.features.events === 'unlimited' ? '∞' : activePlan?.features.events}
              </div>
              <Progress 
                value={activePlan?.features.events === 'unlimited' ? 0 : (usageStats.eventsUsed / Number(activePlan?.features.events || 1)) * 100} 
                className="mt-2"
              />
            </CardContent>
          </Card>

          {/* Loyalty Points */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm">{t(language, 'yourPoints')}</CardTitle>
              <Trophy className="w-4 h-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl mb-1">{usageStats.loyaltyPoints}</div>
              <p className="text-xs text-muted-foreground">
                {500 - usageStats.loyaltyPoints} {t(language, 'pointsToNextReward')}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="w-full" dir={direction}>
          <TabsList className="grid w-full max-w-2xl grid-cols-2 sm:grid-cols-4 mb-6 sm:mb-8 h-auto gap-1">
            <TabsTrigger value="overview" className="text-xs sm:text-sm py-2">{t(language, 'overview')}</TabsTrigger>
            <TabsTrigger value="events" className="text-xs sm:text-sm py-2">{t(language, 'myEvents')}</TabsTrigger>
            <TabsTrigger value="plans" className="text-xs sm:text-sm py-2">{t(language, 'subscriptionPlans')}</TabsTrigger>
            <TabsTrigger value="loyalty" className="text-xs sm:text-sm py-2">{t(language, 'loyaltyProgram')}</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Upcoming Bookings */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>{t(language, 'upcomingBookings')}</CardTitle>
                    <CardDescription>{t(language, 'upcomingBookings')}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {upcomingEvents.length > 0 ? (
                      upcomingEvents.map((event) => (
                        <div
                          key={event.id}
                          className="flex gap-4 p-3 border rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                          onClick={() => onNavigateToEvent(event.id)}
                        >
                          <div
                            className="w-20 h-20 rounded-lg bg-cover bg-center flex-shrink-0"
                            style={{ backgroundImage: `url(${event.image})` }}
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="mb-1 truncate">{language === 'ar' && event.titleAr ? event.titleAr : event.title}</h4>
                            <p className="text-sm text-muted-foreground mb-1">
                              <Calendar className={`w-3 h-3 inline ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                              {new Date(event.startDate).toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US')}
                            </p>
                            <Badge variant="outline" className="text-xs">
                              {event.location}
                            </Badge>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-center text-muted-foreground py-8">
                        {t(language, 'upcomingEvents')}
                      </p>
                    )}
                  </CardContent>
                </Card>
              </motion.div>

              {/* Bookmarked Events */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>{t(language, 'myBookmarks')}</CardTitle>
                    <CardDescription>{t(language, 'myBookmarks')}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {bookmarkedEvents.length > 0 ? (
                      bookmarkedEvents.map((event) => (
                        <div
                          key={event.id}
                          className="flex gap-4 p-3 border rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                          onClick={() => onNavigateToEvent(event.id)}
                        >
                          <div
                            className="w-20 h-20 rounded-lg bg-cover bg-center flex-shrink-0"
                            style={{ backgroundImage: `url(${event.image})` }}
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="mb-1 truncate">{language === 'ar' && event.titleAr ? event.titleAr : event.title}</h4>
                            <p className="text-sm text-muted-foreground mb-1">
                              <Calendar className={`w-3 h-3 inline ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                              {new Date(event.startDate).toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US')}
                            </p>
                            <Badge variant="outline" className="text-xs">
                              {event.location}
                            </Badge>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-center text-muted-foreground py-8">
                        {t(language, 'myBookmarks')}
                      </p>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </TabsContent>

          {/* Events Tab */}
          <TabsContent value="events">
            <Card>
              <CardHeader>
                <CardTitle>{t(language, 'allMyEvents')}</CardTitle>
                <CardDescription>{t(language, 'viewAndManageRegistrations')}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingEvents.map((event) => (
                    <div
                      key={event.id}
                      className="flex flex-col md:flex-row gap-4 p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                      onClick={() => onNavigateToEvent(event.id)}
                    >
                      <div
                        className="w-full md:w-32 h-32 rounded-lg bg-cover bg-center"
                        style={{ backgroundImage: `url(${event.image})` }}
                      />
                      <div className="flex-1">
                        <h3 className="text-xl mb-2">{language === 'ar' && event.titleAr ? event.titleAr : event.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                          {language === 'ar' && event.descriptionAr ? event.descriptionAr : event.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline">
                            <Calendar className={`w-3 h-3 ${language === 'ar' ? 'ml-1' : 'mr-1'}`} />
                            {new Date(event.startDate).toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US')}
                          </Badge>
                          <Badge variant="outline">{event.location}</Badge>
                          <Badge className="bg-accent text-accent-foreground">
                            {t(language, 'registered')}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Plans Tab */}
          <TabsContent value="plans">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>{t(language, 'subscriptionPlans')}</CardTitle>
                  <CardDescription>{t(language, 'choosePlanFitsNeeds')}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    {subscriptionPlans.map((plan) => (
                      <Card
                        key={plan.id}
                        className={`relative overflow-hidden transition-all ${
                          currentPlan === plan.id
                            ? 'border-primary shadow-lg'
                            : 'hover:shadow-md'
                        }`}
                      >
                        {currentPlan === plan.id && (
                          <div className={`absolute top-0 ${language === 'ar' ? 'left-0' : 'right-0'} bg-primary text-white px-3 py-1 text-xs ${language === 'ar' ? 'rounded-br-lg' : 'rounded-bl-lg'}`}>
                            {t(language, 'current')}
                          </div>
                        )}
                        <CardHeader>
                          <CardTitle className="flex items-center justify-between">
                            <span>{language === 'ar' ? plan.nameAr : plan.name}</span>
                            {plan.id !== 'free' && <Crown className="w-5 h-5 text-accent" />}
                          </CardTitle>
                          <div className="text-3xl">
                            {plan.price === 0 ? (
                              <span className="text-primary">{t(language, 'free')}</span>
                            ) : (
                              <>
                                <span className="text-primary dir-ltr">${plan.price}</span>
                                <span className="text-sm text-muted-foreground">/{plan.duration}</span>
                              </>
                            )}
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="space-y-2 text-sm">
                            <div className="flex items-center gap-2">
                              <Check className="w-4 h-4 text-primary" />
                              <span>
                                {plan.features.events === 'unlimited'
                                  ? t(language, 'unlimitedEvents')
                                  : `${plan.features.events} ${t(language, 'eventsCount')}`}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Check className="w-4 h-4 text-primary" />
                              <span>
                                {plan.features.contacts === 'unlimited'
                                  ? t(language, 'unlimitedContacts')
                                  : `${plan.features.contacts} ${t(language, 'contactsCount')}`}
                              </span>
                            </div>
                            {plan.features.qrScans && (
                              <div className="flex items-center gap-2">
                                <Check className="w-4 h-4 text-primary" />
                                <span>{t(language, 'qrScanning')}</span>
                              </div>
                            )}
                            {plan.features.analytics && (
                              <div className="flex items-center gap-2">
                                <Check className="w-4 h-4 text-primary" />
                                <span>{t(language, 'analyticsReports')}</span>
                              </div>
                            )}
                            {plan.features.meetings && (
                              <div className="flex items-center gap-2">
                                <Check className="w-4 h-4 text-primary" />
                                <span>{t(language, 'meetingRequests')}</span>
                              </div>
                            )}
                            {plan.features.priority && (
                              <div className="flex items-center gap-2">
                                <Check className="w-4 h-4 text-primary" />
                                <span>{t(language, 'prioritySupport')}</span>
                              </div>
                            )}
                          </div>
                          <Button
                            onClick={() => handleSelectPlan(plan.id)}
                            className={`w-full ${
                              currentPlan === plan.id
                                ? 'bg-secondary text-secondary-foreground'
                                : 'bg-primary hover:bg-primary/90'
                            }`}
                            disabled={currentPlan === plan.id}
                          >
                            {currentPlan === plan.id ? t(language, 'currentPlan') : t(language, 'selectPlan')}
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Additional Contact Packages */}
              <Card>
                <CardHeader>
                  <CardTitle>{t(language, 'additionalContactPackages')}</CardTitle>
                  <CardDescription>{t(language, 'boostNetworkingCapabilities')}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Card className="border-primary/20">
                      <CardContent className="pt-6 text-center">
                        <div className="text-2xl mb-2">100 {t(language, 'contacts')}</div>
                        <div className="text-3xl text-primary mb-4 dir-ltr">$10</div>
                        <Button className="w-full bg-primary hover:bg-primary/90">
                          {t(language, 'purchase')}
                        </Button>
                      </CardContent>
                    </Card>
                    <Card className="border-primary/20">
                      <CardContent className="pt-6 text-center">
                        <div className="text-2xl mb-2">250 {t(language, 'contacts')}</div>
                        <div className="text-3xl text-primary mb-4 dir-ltr">$20</div>
                        <Badge className="mb-2 bg-accent text-accent-foreground">{t(language, 'save')} 20%</Badge>
                        <Button className="w-full bg-primary hover:bg-primary/90">
                          {t(language, 'purchase')}
                        </Button>
                      </CardContent>
                    </Card>
                    <Card className="border-primary/20">
                      <CardContent className="pt-6 text-center">
                        <div className="text-2xl mb-2">500 {t(language, 'contacts')}</div>
                        <div className="text-3xl text-primary mb-4 dir-ltr">$35</div>
                        <Badge className="mb-2 bg-accent text-accent-foreground">{t(language, 'save')} 30%</Badge>
                        <Button className="w-full bg-primary hover:bg-primary/90">
                          {t(language, 'purchase')}
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Loyalty Tab */}
          <TabsContent value="loyalty">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>{t(language, 'loyaltyProgram')}</CardTitle>
                  <CardDescription>{t(language, 'scanQRCodesEarnPoints')}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center">
                    <div className="text-5xl mb-2 text-primary">{usageStats.loyaltyPoints}</div>
                    <p className="text-muted-foreground">{t(language, 'totalPointsEarned')}</p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                      <div className="flex items-center gap-3">
                        <QrCode className="w-5 h-5 text-primary" />
                        <span>{t(language, 'qrCodeScans')}</span>
                      </div>
                      <Badge>12 {t(language, 'scans')}</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                      <div className="flex items-center gap-3">
                        <Clock className="w-5 h-5 text-primary" />
                        <span>{t(language, 'eventAttendance')}</span>
                      </div>
                      <Badge>5 {t(language, 'events')}</Badge>
                    </div>
                  </div>

                  <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                    <QrCode className={`w-5 h-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    {t(language, 'scanQR')}
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>{t(language, 'prizes')}</CardTitle>
                  <CardDescription>{t(language, 'redeemPointsForRewards')}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { name: t(language, 'freeEventPass'), points: 500, available: usageStats.loyaltyPoints >= 500 },
                    { name: t(language, 'vipLoungeAccess'), points: 1000, available: false },
                    { name: t(language, 'premiumUpgrade'), points: 2000, available: false },
                  ].map((prize, index) => (
                    <div
                      key={index}
                      className={`p-4 border rounded-lg flex items-center justify-between ${
                        prize.available ? 'bg-accent/10 border-accent' : 'opacity-60'
                      }`}
                    >
                      <div>
                        <h4 className="mb-1">{prize.name}</h4>
                        <p className="text-sm text-muted-foreground">{prize.points} {t(language, 'points')}</p>
                      </div>
                      <Button
                        size="sm"
                        disabled={!prize.available}
                        className={prize.available ? 'bg-accent hover:bg-accent/90 text-accent-foreground' : ''}
                      >
                        {prize.available ? t(language, 'redeem') : t(language, 'locked')}
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Payment Dialog */}
      {selectedPlanForPayment && (
        <PaymentDialog
          language={language}
          isOpen={isPaymentDialogOpen}
          onClose={() => {
            setIsPaymentDialogOpen(false);
            setSelectedPlanForPayment(null);
          }}
          planDetails={selectedPlanForPayment}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
}