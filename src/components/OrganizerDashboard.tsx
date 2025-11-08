import { Plus, Calendar, Users, BarChart3, Edit, Trash2, Eye, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Navbar } from './Navbar';
import { getDirection } from '../lib/i18n';

type OrganizerDashboardProps = {
  language: 'ar' | 'en';
  onToggleLanguage: () => void;
  onNavigateHome: () => void;
};

const translations = {
  ar: {
    companyDashboard: 'لوحة شركة',
    addNewEvent: 'إضافة فعالية جديدة',
    currentEvents: 'قائمة الفعاليات الحالية',
    eventName: 'اسم الفعالية',
    date: 'التاريخ',
    registrations: 'عدد المسجلين',
    status: 'الحالة',
    actions: 'إجراءات',
    edit: 'تحرير',
    delete: 'حذف',
    view: 'عرض',
    reportsAnalytics: 'التقارير والإحصائيات',
    dailyAttendance: 'الحضور اليومي',
    ticketsSold: 'التذاكر المباعة',
    revenue: 'الإيرادات',
    backHome: 'العودة للرئيسية',
    active: 'نشط',
    upcoming: 'قادم',
    completed: 'منتهي',
    createEvent: 'إنشاء فعالية',
    eventTitle: 'عنوان الفعالية',
    description: 'الوصف',
    location: 'الموقع',
    startDate: 'تاريخ البداية',
    endDate: 'تاريخ النهاية',
    capacity: 'السعة',
    create: 'إنشاء',
    cancel: 'إلغاء',
  },
  en: {
    companyDashboard: 'Company Dashboard',
    addNewEvent: 'Add New Event',
    currentEvents: 'Current Events List',
    eventName: 'Event Name',
    date: 'Date',
    registrations: 'Registrations',
    status: 'Status',
    actions: 'Actions',
    edit: 'Edit',
    delete: 'Delete',
    view: 'View',
    reportsAnalytics: 'Reports & Analytics',
    dailyAttendance: 'Daily Attendance',
    ticketsSold: 'Tickets Sold',
    revenue: 'Revenue',
    backHome: 'Back to Home',
    active: 'Active',
    upcoming: 'Upcoming',
    completed: 'Completed',
    createEvent: 'Create Event',
    eventTitle: 'Event Title',
    description: 'Description',
    location: 'Location',
    startDate: 'Start Date',
    endDate: 'End Date',
    capacity: 'Capacity',
    create: 'Create',
    cancel: 'Cancel',
  }
};

const events = [
  {
    id: 1,
    nameAr: 'معرض دمشق الصناعي الدولي',
    nameEn: 'Damascus International Industrial Fair',
    date: '15-20 مايو 2025',
    dateEn: 'May 15-20, 2025',
    registrations: 4850,
    capacity: 5000,
    status: 'active'
  },
  {
    id: 2,
    nameAr: 'مؤتمر التجارة الإلكترونية',
    nameEn: 'E-Commerce Conference',
    date: '5-7 يونيو 2025',
    dateEn: 'June 5-7, 2025',
    registrations: 320,
    capacity: 500,
    status: 'upcoming'
  },
  {
    id: 3,
    nameAr: 'معرض الأثاث المنزلي',
    nameEn: 'Home Furniture Exhibition',
    date: '1-10 مارس 2025',
    dateEn: 'March 1-10, 2025',
    registrations: 8200,
    capacity: 10000,
    status: 'completed'
  }
];

const stats = [
  { labelAr: 'الحضور اليومي', labelEn: 'Daily Attendance', value: '1,250', icon: Users, color: 'text-blue-600' },
  { labelAr: 'التذاكر المباعة', labelEn: 'Tickets Sold', value: '4,850', icon: Calendar, color: 'text-emerald-600' },
  { labelAr: 'الإيرادات', labelEn: 'Revenue', value: '$125,000', icon: BarChart3, color: 'text-amber-600' },
];

export function OrganizerDashboard({ language, onToggleLanguage, onNavigateHome }: OrganizerDashboardProps) {
  const t = translations[language];
  const direction = getDirection(language);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700';
      case 'upcoming': return 'bg-blue-100 text-blue-700';
      case 'completed': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return t.active;
      case 'upcoming': return t.upcoming;
      case 'completed': return t.completed;
      default: return status;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50" dir={direction}>
      {/* Header */}
      <Navbar
        language={language}
        onToggleLanguage={onToggleLanguage}
        currentPage="organizer"
        onNavigateHome={onNavigateHome}
        onNavigateToEvents={onNavigateHome}
        onNavigateToAdmin={onNavigateHome}
        onNavigateToAbout={onNavigateHome}
      />

      <div className="container mx-auto px-4 py-4 sm:py-8">
        {/* Company Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <div>
              <h1 className="text-2xl sm:text-3xl text-emerald-700 mb-2">{t.companyDashboard}: Marvelous Events</h1>
              <p className="text-sm sm:text-base text-gray-600">
                {language === 'ar' ? 'إدارة وتنظيم الفعاليات والمعارض' : 'Manage and organize events and exhibitions'}
              </p>
            </div>
            <Button
              variant="ghost"
              onClick={onNavigateHome}
              className="text-emerald-700 hover:bg-emerald-50"
            >
              <ArrowLeft className={`w-4 h-4 ${language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
              {t.backHome}
            </Button>
          </div>
        </div>
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {stats.map((stat, idx) => (
            <Card key={idx}>
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm text-gray-600 mb-1 truncate">{language === 'ar' ? stat.labelAr : stat.labelEn}</p>
                    <p className={`text-lg sm:text-xl font-semibold ${stat.color}`}>{stat.value}</p>
                  </div>
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gray-50 flex items-center justify-center flex-shrink-0 ${stat.color}`}>
                    <stat.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <CardTitle className="text-lg sm:text-xl">{t.currentEvents}</CardTitle>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-emerald-600 hover:bg-emerald-700 w-full sm:w-auto">
                    <Plus className={`w-4 h-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    {t.addNewEvent}
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" dir={direction}>
                  <DialogHeader>
                    <DialogTitle>{t.createEvent}</DialogTitle>
                    <DialogDescription>
                      {language === 'ar' ? 'نموذج إنشاء فعالية جديدة' : 'Form to create a new event'}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="title" className="mb-3">{t.eventTitle}</Label>
                      <Input id="title" placeholder={t.eventTitle} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="description" className="mb-3">{t.description}</Label>
                      <Textarea id="description" placeholder={t.description} rows={4} />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="location" className="mb-3">{t.location}</Label>
                        <Input id="location" placeholder={t.location} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="capacity" className="mb-3">{t.capacity}</Label>
                        <Input id="capacity" type="number" placeholder="1000" className="dir-ltr" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="startDate" className="mb-3">{t.startDate}</Label>
                        <Input id="startDate" type="date" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="endDate" className="mb-3">{t.endDate}</Label>
                        <Input id="endDate" type="date" />
                      </div>
                    </div>
                  </div>
                  <DialogFooter className="flex-col sm:flex-row gap-2">
                    <Button variant="outline" className="w-full sm:w-auto">
                      {t.cancel}
                    </Button>
                    <Button className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700">
                      {t.create}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t.eventName}</TableHead>
                    <TableHead>{t.date}</TableHead>
                    <TableHead>{t.registrations}</TableHead>
                    <TableHead>{t.status}</TableHead>
                    <TableHead className={language === 'ar' ? 'text-left' : 'text-center'}>{t.actions}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {events.map((event) => (
                    <TableRow key={event.id}>
                      <TableCell className="font-medium">{language === 'ar' ? event.nameAr : event.nameEn}</TableCell>
                      <TableCell>{language === 'ar' ? event.date : event.dateEn}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span>{event.registrations.toLocaleString()}</span>
                          <span className="text-gray-400">/ {event.capacity.toLocaleString()}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(event.status)}>
                          {getStatusText(event.status)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className={`flex items-center ${language === 'ar' ? 'justify-start' : 'justify-center'} gap-2`}>
                          <Button size="sm" variant="ghost">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="ghost">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-4">
              {events.map((event) => (
                <Card key={event.id} className="border">
                  <CardContent className="p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-base mb-1">{language === 'ar' ? event.nameAr : event.nameEn}</h3>
                        <p className="text-sm text-gray-600 mb-2">{language === 'ar' ? event.date : event.dateEn}</p>
                      </div>
                      <Badge className={getStatusColor(event.status)}>
                        {getStatusText(event.status)}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">{t.registrations}:</span>
                      <span className="font-medium">
                        {event.registrations.toLocaleString()} / {event.capacity.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 pt-2 border-t">
                      <Button size="sm" variant="outline" className="flex-1">
                        <Eye className={`w-4 h-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        {t.view}
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        <Edit className={`w-4 h-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        {t.edit}
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 text-red-600 hover:text-red-700">
                        <Trash2 className={`w-4 h-4 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                        {t.delete}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Analytics Section */}
        <Card className="mt-6 sm:mt-8">
          <CardHeader>
            <CardTitle className="text-lg sm:text-xl">{t.reportsAnalytics}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-blue-600">
                  <Users className="w-5 h-5" />
                  <span>{t.dailyAttendance}</span>
                </div>
                <div className="h-32 bg-blue-50 rounded-lg flex items-end p-4 gap-2">
                  <div className="flex-1 bg-blue-300 rounded" style={{ height: '60%' }}></div>
                  <div className="flex-1 bg-blue-400 rounded" style={{ height: '80%' }}></div>
                  <div className="flex-1 bg-blue-500 rounded" style={{ height: '70%' }}></div>
                  <div className="flex-1 bg-blue-600 rounded" style={{ height: '90%' }}></div>
                  <div className="flex-1 bg-blue-700 rounded" style={{ height: '75%' }}></div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-emerald-600">
                  <Calendar className="w-5 h-5" />
                  <span>{t.ticketsSold}</span>
                </div>
                <div className="h-32 bg-emerald-50 rounded-lg flex items-end p-4 gap-2">
                  <div className="flex-1 bg-emerald-300 rounded" style={{ height: '50%' }}></div>
                  <div className="flex-1 bg-emerald-400 rounded" style={{ height: '65%' }}></div>
                  <div className="flex-1 bg-emerald-500 rounded" style={{ height: '85%' }}></div>
                  <div className="flex-1 bg-emerald-600 rounded" style={{ height: '95%' }}></div>
                  <div className="flex-1 bg-emerald-700 rounded" style={{ height: '88%' }}></div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-amber-600">
                  <BarChart3 className="w-5 h-5" />
                  <span>{t.revenue}</span>
                </div>
                <div className="h-32 bg-amber-50 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-amber-600">$125,000</div>
                    <div className="text-gray-500">Total Revenue</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
