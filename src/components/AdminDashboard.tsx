import { useState } from 'react';
import {
  Plus,
  Calendar,
  Users,
  BarChart3,
  QrCode,
  MessageSquare,
  FileText,
  Settings,
  TrendingUp,
  Eye,
  Edit,
  Trash2,
  ArrowLeft,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { toast } from 'sonner';
import { t, Language, getDirection } from '../lib/i18n';
import { mockEvents } from '../lib/mockData';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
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
import { Textarea } from './ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

interface AdminDashboardProps {
  language: Language;
  onToggleLanguage: () => void;
  onNavigateHome: () => void;
  onNavigateToEvents: () => void;
  onNavigateToAdmin: () => void;
  onNavigateToAbout: () => void;
}

export function AdminDashboard({
  language,
  onToggleLanguage: _onToggleLanguage,
  onNavigateHome,
  onNavigateToEvents: _onNavigateToEvents,
  onNavigateToAdmin: _onNavigateToAdmin,
  onNavigateToAbout,
}: AdminDashboardProps) {
  const [isCreateEventDialogOpen, setIsCreateEventDialogOpen] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    venue: '',
    startDate: '',
    endDate: '',
    entryType: 'free',
  });

  const stats = [
    {
      label: t(language, 'totalEvents'),
      value: '24',
      change: '+12%',
      icon: Calendar,
      color: 'text-primary',
    },
    {
      label: t(language, 'totalAttendees'),
      value: '12,450',
      change: '+23%',
      icon: Users,
      color: 'text-accent',
    },
    {
      label: t(language, 'qrScansToday'),
      value: '1,240',
      change: '+8%',
      icon: QrCode,
      color: 'text-primary',
    },
    {
      label: t(language, 'meetingRequests'),
      value: '86',
      change: '+15%',
      icon: MessageSquare,
      color: 'text-accent',
    },
  ];

  const recentEvents = mockEvents.slice(0, 5);

  const handleCreateEvent = () => {
    if (!newEvent.title || !newEvent.startDate || !newEvent.location) {
      toast.error(t(language, 'fillRequiredFields'));
      return;
    }

    toast.success(t(language, 'eventCreatedSuccess'));
    setIsCreateEventDialogOpen(false);
    setNewEvent({
      title: '',
      description: '',
      category: '',
      location: '',
      venue: '',
      startDate: '',
      endDate: '',
      entryType: 'free',
    });
  };

  const direction = getDirection(language);

  return (
    <div className="min-h-screen bg-secondary/30" dir={direction}>
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary-light text-white">
        <div className="container mx-auto px-4 py-8">
          <Button
            variant="ghost"
            onClick={onNavigateHome}
            className="text-white hover:bg-white/10 mb-4"
          >
            <ArrowLeft className={`w-4 h-4 ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
            {t(language, 'backToHome')}
          </Button>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl mb-2">
                {t(language, 'adminDashboard')}
              </h1>
              <p className="text-xl opacity-90">
                {t(language, 'manageYourEvents')}
              </p>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={() => setIsCreateEventDialogOpen(true)}
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                <Plus className={`w-4 h-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                {t(language, 'createEvent')}
              </Button>
              <Button variant="outline" size="sm" className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20">
                <Settings className={`w-4 h-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                {t(language, 'settings')}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">{stat.label}</CardTitle>
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl mb-1">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">
                    <span className="text-green-600">{stat.change}</span> {t(language, 'fromLastMonth')}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="events" className="w-full" dir={direction}>
          <TabsList className="grid w-full max-w-3xl grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 mb-8 gap-1">
            <TabsTrigger value="events" className="text-xs sm:text-sm">{t(language, 'events')}</TabsTrigger>
            <TabsTrigger value="analytics" className="text-xs sm:text-sm">{t(language, 'viewAnalytics')}</TabsTrigger>
            <TabsTrigger value="attendees" className="text-xs sm:text-sm">{t(language, 'attendees')}</TabsTrigger>
            <TabsTrigger value="qr" className="text-xs sm:text-sm">{t(language, 'qrScans')}</TabsTrigger>
            <TabsTrigger value="reports" className="text-xs sm:text-sm">{t(language, 'reports')}</TabsTrigger>
          </TabsList>

          {/* Events Management */}
          <TabsContent value="events">
            <Card>
              <CardHeader>
                <CardTitle>{t(language, 'manageEvents')}</CardTitle>
                <CardDescription>{t(language, 'viewAndManage')}</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{t(language, 'eventName')}</TableHead>
                      <TableHead>{t(language, 'date')}</TableHead>
                      <TableHead>{t(language, 'location')}</TableHead>
                      <TableHead>{t(language, 'status')}</TableHead>
                      <TableHead>{t(language, 'attendees')}</TableHead>
                      <TableHead className={language === 'ar' ? 'text-left' : 'text-right'}>{t(language, 'actions')}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentEvents.map((event) => (
                      <TableRow key={event.id}>
                        <TableCell className="">
                          {language === 'ar' && event.titleAr ? event.titleAr : event.title}
                        </TableCell>
                        <TableCell>
                          {new Date(event.startDate).toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US')}
                        </TableCell>
                        <TableCell>{event.location}</TableCell>
                        <TableCell>
                          <Badge
                            variant={event.isUpcoming ? 'default' : 'secondary'}
                            className={event.isUpcoming ? 'bg-primary' : ''}
                          >
                            {event.isUpcoming ? t(language, 'upcoming') : t(language, 'completed')}
                          </Badge>
                        </TableCell>
                        <TableCell>{Math.floor(Math.random() * 500) + 100}</TableCell>
                        <TableCell className={language === 'ar' ? 'text-left' : 'text-right'}>
                          <div className={`flex ${language === 'ar' ? 'justify-start' : 'justify-end'} gap-2`}>
                            <Button variant="ghost" size="icon">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                              <Trash2 className="w-4 h-4 text-destructive" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics */}
          <TabsContent value="analytics">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>{t(language, 'eventPerformance')}</CardTitle>
                  <CardDescription>{t(language, 'topPerformingEvents')}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentEvents.slice(0, 3).map((event, index) => (
                    <div key={event.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">{event.title}</span>
                        <span className="text-sm text-muted-foreground">
                          {85 - index * 10}%
                        </span>
                      </div>
                      <Progress value={85 - index * 10} />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>{t(language, 'engagementMetrics')}</CardTitle>
                  <CardDescription>{t(language, 'keyEngagementIndicators')}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                    <div className="flex items-center gap-3">
                      <TrendingUp className="w-5 h-5 text-primary" />
                      <span>{t(language, 'averageVisitDuration')}</span>
                    </div>
                    <span className="">2.5 {language === 'ar' ? 'ساعة' : 'hours'}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                    <div className="flex items-center gap-3">
                      <QrCode className="w-5 h-5 text-primary" />
                      <span>{t(language, 'boothsVisited')}</span>
                    </div>
                    <span className="">12</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-primary" />
                      <span>{t(language, 'returnVisitors')}</span>
                    </div>
                    <span className="">68%</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Attendees */}
          <TabsContent value="attendees">
            <Card>
              <CardHeader>
                <CardTitle>{t(language, 'attendees')}</CardTitle>
                <CardDescription>{t(language, 'manageAttendees')}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[...Array(5)].map((_, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center"
                        >
                          <Users className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h4 className="">John Doe</h4>
                          <p className="text-sm text-muted-foreground">
                            john.doe@example.com
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge>{['VIP', 'Regular', 'Speaker'][index % 3]}</Badge>
                        <Button variant="outline" size="sm">
                          {t(language, 'viewDetails')}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* QR Scans */}
          <TabsContent value="qr">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>{t(language, 'qrScanActivity')}</CardTitle>
                  <CardDescription>{t(language, 'realTimeBoothEngagement')}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { booth: 'A-101', scans: 245, trend: '+15%' },
                      { booth: 'B-205', scans: 198, trend: '+8%' },
                      { booth: 'C-304', scans: 167, trend: '+12%' },
                      { booth: 'D-112', scans: 143, trend: '+5%' },
                      { booth: 'E-220', scans: 121, trend: '+3%' },
                    ].map((booth, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 border rounded-lg"
                      >
                        <div>
                          <p className="">{t(language, 'booth')} {booth.booth}</p>
                          <p className="text-sm text-muted-foreground">
                            {booth.scans} {t(language, 'scans')}
                          </p>
                        </div>
                        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                          {booth.trend}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>{t(language, 'hourlyDistribution')}</CardTitle>
                  <CardDescription>{t(language, 'qrScansByHour')}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { hour: '09:00 - 10:00', scans: 120 },
                      { hour: '10:00 - 11:00', scans: 245 },
                      { hour: '11:00 - 12:00', scans: 310 },
                      { hour: '12:00 - 13:00', scans: 180 },
                      { hour: '13:00 - 14:00', scans: 220 },
                    ].map((slot, index) => (
                      <div key={index} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>{slot.hour}</span>
                          <span className="text-muted-foreground">{slot.scans}</span>
                        </div>
                        <Progress value={(slot.scans / 310) * 100} />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Reports */}
          <TabsContent value="reports">
            <Card>
              <CardHeader>
                <CardTitle>{t(language, 'reports')}</CardTitle>
                <CardDescription>{t(language, 'generateDetailedReports')}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    {
                      title: t(language, 'visitorReport'),
                      description: t(language, 'demographicsDurationEngagement'),
                      icon: Users,
                    },
                    {
                      title: t(language, 'exhibitorReport'),
                      description: t(language, 'boothPerformanceLeads'),
                      icon: BarChart3,
                    },
                    {
                      title: t(language, 'financialReport'),
                      description: t(language, 'revenueExpensesROI'),
                      icon: TrendingUp,
                    },
                    {
                      title: t(language, 'engagementReport'),
                      description: t(language, 'qrScansMeetingsInteractions'),
                      icon: MessageSquare,
                    },
                  ].map((report, index) => (
                    <Card key={index} className="border-primary/20">
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                            <report.icon className="w-6 h-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h4 className="mb-1">{report.title}</h4>
                            <p className="text-sm text-muted-foreground mb-3">
                              {report.description}
                            </p>
                            <Button size="sm" variant="outline">
                              <FileText className={`w-4 h-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                              {t(language, 'generateReport')}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Create Event Dialog */}
      <Dialog open={isCreateEventDialogOpen} onOpenChange={setIsCreateEventDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" dir={direction}>
          <DialogHeader>
            <DialogTitle>{t(language, 'createEvent')}</DialogTitle>
            <DialogDescription>
              {t(language, 'fillDetailsToCreate')}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="title" className="mb-3">{t(language, 'eventTitle')} *</Label>
              <Input
                id="title"
                value={newEvent.title}
                onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                placeholder="Global Tech Summit 2025"
              />
            </div>
            <div>
              <Label htmlFor="description" className="mb-3">{t(language, 'description')}</Label>
              <Textarea
                id="description"
                value={newEvent.description}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, description: e.target.value })
                }
                placeholder={t(language, 'description')}
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="category" className="mb-3">{t(language, 'category')}</Label>
                <Select
                  value={newEvent.category}
                  onValueChange={(value) =>
                    setNewEvent({ ...newEvent, category: value })
                  }
                >
                  <SelectTrigger dir={direction}>
                    <SelectValue placeholder={t(language, 'allCategories')} />
                  </SelectTrigger>
                  <SelectContent dir={direction}>
                    <SelectItem value="industrial" dir={direction}>{t(language, 'industrial')}</SelectItem>
                    <SelectItem value="agricultural" dir={direction}>{t(language, 'agricultural')}</SelectItem>
                    <SelectItem value="food" dir={direction}>{t(language, 'food')}</SelectItem>
                    <SelectItem value="technical" dir={direction}>{t(language, 'technical')}</SelectItem>
                    <SelectItem value="realEstate" dir={direction}>{t(language, 'realEstate')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="entryType" className="mb-3">{t(language, 'eventType')}</Label>
                <Select
                  value={newEvent.entryType}
                  onValueChange={(value) =>
                    setNewEvent({ ...newEvent, entryType: value })
                  }
                >
                  <SelectTrigger dir={direction}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent dir={direction}>
                    <SelectItem value="free" dir={direction}>{t(language, 'free')}</SelectItem>
                    <SelectItem value="paid" dir={direction}>{t(language, 'paid')}</SelectItem>
                    <SelectItem value="private" dir={direction}>{t(language, 'private')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="location" className="mb-3">{t(language, 'location')} *</Label>
              <Input
                id="location"
                value={newEvent.location}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, location: e.target.value })
                }
                placeholder={t(language, 'location')}
              />
            </div>
            <div>
              <Label htmlFor="venue" className="mb-3">{t(language, 'venue')}</Label>
              <Input
                id="venue"
                value={newEvent.venue}
                onChange={(e) => setNewEvent({ ...newEvent, venue: e.target.value })}
                placeholder={t(language, 'venue')}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="startDate" className="mb-3">{t(language, 'date')} *</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={newEvent.startDate}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, startDate: e.target.value })
                  }
                />
              </div>
              <div>
                <Label htmlFor="endDate" className="mb-3">{t(language, 'date')}</Label>
                <Input
                  id="endDate"
                  type="date"
                  value={newEvent.endDate}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, endDate: e.target.value })
                  }
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsCreateEventDialogOpen(false)}
            >
              {t(language, 'cancel')}
            </Button>
            <Button
              onClick={handleCreateEvent}
              className="bg-primary hover:bg-primary/90"
            >
              {t(language, 'createEvent')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
