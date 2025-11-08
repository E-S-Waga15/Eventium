import { useState } from 'react';
import { Calendar, Clock, Video, MapPin, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { toast } from 'sonner';
import { t, Language, getDirection } from '../lib/i18n';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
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
import { RadioGroup, RadioGroupItem } from './ui/radio-group';

interface MeetingRequestProps {
  language: Language;
  recipientType?: 'exhibitor' | 'visitor' | 'organizer';
  recipientName?: string;
  eventId?: string;
}

interface Meeting {
  id: string;
  recipientName: string;
  recipientType: 'exhibitor' | 'visitor' | 'organizer';
  date: string;
  time: string;
  location: string;
  type: 'in-person' | 'virtual';
  status: 'pending' | 'confirmed' | 'rejected';
  notes?: string;
}

export function MeetingRequest({
  language,
  recipientType = 'exhibitor',
  recipientName,
  eventId, // eslint-disable-line @typescript-eslint/no-unused-vars
}: MeetingRequestProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [meetingData, setMeetingData] = useState({
    recipientName: recipientName || '',
    recipientType: recipientType,
    date: '',
    time: '',
    duration: '30',
    type: 'in-person' as 'in-person' | 'virtual',
    location: '',
    notes: '',
  });

  const [upcomingMeetings, setUpcomingMeetings] = useState<Meeting[]>([
    {
      id: '1',
      recipientName: 'Premium Foods Co.',
      recipientType: 'exhibitor',
      date: '2025-12-01',
      time: '10:00',
      location: 'Meeting Room A',
      type: 'in-person',
      status: 'confirmed',
      notes: 'Discuss partnership opportunities',
    },
    {
      id: '2',
      recipientName: 'John Smith',
      recipientType: 'visitor',
      date: '2025-12-02',
      time: '14:00',
      location: 'Virtual - Zoom',
      type: 'virtual',
      status: 'pending',
      notes: 'Product demonstration',
    },
  ]);

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30', '17:00',
  ];

  const handleSubmit = () => {
    if (!meetingData.recipientName || !meetingData.date || !meetingData.time) {
      toast.error(t(language, 'fillAllFields'));
      return;
    }

    const newMeeting: Meeting = {
      id: Date.now().toString(),
      ...meetingData,
      status: 'pending',
    };

    setUpcomingMeetings((prev) => [...prev, newMeeting]);
    toast.success(t(language, 'meetingRequested'));
    setIsOpen(false);
    setMeetingData({
      recipientName: '',
      recipientType: 'exhibitor',
      date: '',
      time: '',
      duration: '30',
      type: 'in-person',
      location: '',
      notes: '',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800 hover:bg-green-100';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100';
      case 'rejected':
        return 'bg-red-100 text-red-800 hover:bg-red-100';
      default:
        return '';
    }
  };

  const getStatusTranslation = (status: string) => {
    const statusMap = {
      en: {
        confirmed: 'Confirmed',
        pending: 'Pending',
        rejected: 'Rejected',
      },
      ar: {
        confirmed: 'مؤكد',
        pending: 'قيد الانتظار',
        rejected: 'مرفوض',
      },
      zh: {
        confirmed: '已确认',
        pending: '待处理',
        rejected: '已拒绝',
      },
      ru: {
        confirmed: 'Подтверждено',
        pending: 'В ожидании',
        rejected: 'Отклонено',
      },
      hi: {
        confirmed: 'पुष्टि की गई',
        pending: 'लंबित',
        rejected: 'अस्वीकृत',
      },
      fr: {
        confirmed: 'Confirmé',
        pending: 'En attente',
        rejected: 'Rejeté',
      },
    };
    
    // Fallback to English if the language is not found
    const langMap = statusMap[language] || statusMap.en;
    return langMap[status as keyof typeof statusMap.en] || status;
  };

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        variant="outline"
        className="border-primary text-primary hover:bg-primary hover:text-white"
      >
        <Calendar className="w-4 h-4 mr-2" />
        {t(language, 'requestMeeting')}
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Calendar className="w-6 h-6 text-primary" />
              {t(language, 'scheduleMeeting')}
            </DialogTitle>
            <DialogDescription>
              {language === 'ar'
                ? 'احجز اجتماعاً مع العارضين أو الزوار أو المنظمين'
                : 'Schedule a meeting with exhibitors, visitors, or organizers'}
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Meeting Form */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    {language === 'ar' ? 'تفاصيل الاجتماع' : 'Meeting Details'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="recipientType">
                      {language === 'ar' ? 'نوع المستلم' : 'Recipient Type'}
                    </Label>
                    <Select
                      value={meetingData.recipientType}
                      onValueChange={(value: 'exhibitor' | 'visitor' | 'organizer') =>
                        setMeetingData({ ...meetingData, recipientType: value })
                      }
                    >
                      <SelectTrigger dir={getDirection(language)}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent dir={getDirection(language)}>
                        <SelectItem value="exhibitor" dir={getDirection(language)}>
                          {language === 'ar' ? 'عارض' : 'Exhibitor'}
                        </SelectItem>
                        <SelectItem value="visitor" dir={getDirection(language)}>
                          {language === 'ar' ? 'زائر' : 'Visitor'}
                        </SelectItem>
                        <SelectItem value="organizer" dir={getDirection(language)}>
                          {language === 'ar' ? 'منظم' : 'Organizer'}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="recipientName">
                      {language === 'ar' ? 'اسم المستلم' : 'Recipient Name'}
                    </Label>
                    <Input
                      id="recipientName"
                      value={meetingData.recipientName}
                      onChange={(e) =>
                        setMeetingData({ ...meetingData, recipientName: e.target.value })
                      }
                      placeholder={
                        language === 'ar'
                          ? 'أدخل اسم الشركة أو الشخص'
                          : 'Enter company or person name'
                      }
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="date">
                        {language === 'ar' ? 'التاريخ' : 'Date'}
                      </Label>
                      <Input
                        id="date"
                        type="date"
                        value={meetingData.date}
                        onChange={(e) =>
                          setMeetingData({ ...meetingData, date: e.target.value })
                        }
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>

                    <div>
                      <Label htmlFor="time">
                        {language === 'ar' ? 'الوقت' : 'Time'}
                      </Label>
                      <Select
                        value={meetingData.time}
                        onValueChange={(value) =>
                          setMeetingData({ ...meetingData, time: value })
                        }
                      >
                        <SelectTrigger dir={getDirection(language)}>
                          <SelectValue placeholder={t(language, 'selectTimeSlot')} />
                        </SelectTrigger>
                        <SelectContent dir={getDirection(language)}>
                          {timeSlots.map((slot) => (
                            <SelectItem key={slot} value={slot} dir={getDirection(language)}>
                              {slot}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="duration">
                      {language === 'ar' ? 'المدة (دقائق)' : 'Duration (minutes)'}
                    </Label>
                    <Select
                      value={meetingData.duration}
                      onValueChange={(value) =>
                        setMeetingData({ ...meetingData, duration: value })
                      }
                    >
                      <SelectTrigger dir={getDirection(language)}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent dir={getDirection(language)}>
                        <SelectItem value="15" dir={getDirection(language)}>15 {language === 'ar' ? 'دقيقة' : 'min'}</SelectItem>
                        <SelectItem value="30" dir={getDirection(language)}>30 {language === 'ar' ? 'دقيقة' : 'min'}</SelectItem>
                        <SelectItem value="45" dir={getDirection(language)}>45 {language === 'ar' ? 'دقيقة' : 'min'}</SelectItem>
                        <SelectItem value="60" dir={getDirection(language)}>60 {language === 'ar' ? 'دقيقة' : 'min'}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>
                      {language === 'ar' ? 'نوع الاجتماع' : 'Meeting Type'}
                    </Label>
                    <RadioGroup
                      value={meetingData.type}
                      onValueChange={(value: 'in-person' | 'virtual') =>
                        setMeetingData({ ...meetingData, type: value })
                      }
                      className="flex gap-4 mt-2"
                    >
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <RadioGroupItem value="in-person" id="in-person" />
                        <Label htmlFor="in-person" className="cursor-pointer">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            <span>{language === 'ar' ? 'حضوري' : 'In-Person'}</span>
                          </div>
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <RadioGroupItem value="virtual" id="virtual" />
                        <Label htmlFor="virtual" className="cursor-pointer">
                          <div className="flex items-center gap-2">
                            <Video className="w-4 h-4" />
                            <span>{language === 'ar' ? 'افتراضي' : 'Virtual'}</span>
                          </div>
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div>
                    <Label htmlFor="location">
                      {language === 'ar' ? 'الموقع' : 'Location'}
                    </Label>
                    <Input
                      id="location"
                      value={meetingData.location}
                      onChange={(e) =>
                        setMeetingData({ ...meetingData, location: e.target.value })
                      }
                      placeholder={
                        meetingData.type === 'virtual'
                          ? language === 'ar'
                            ? 'رابط الاجتماع (Zoom, Teams, إلخ)'
                            : 'Meeting link (Zoom, Teams, etc.)'
                          : language === 'ar'
                          ? 'قاعة الاجتماعات أو رقم الجناح'
                          : 'Meeting room or booth number'
                      }
                    />
                  </div>

                  <div>
                    <Label htmlFor="notes">
                      {language === 'ar' ? 'ملاحظات' : 'Notes'}
                    </Label>
                    <Textarea
                      id="notes"
                      value={meetingData.notes}
                      onChange={(e) =>
                        setMeetingData({ ...meetingData, notes: e.target.value })
                      }
                      placeholder={
                        language === 'ar'
                          ? 'أضف ملاحظات أو موضوعات الاجتماع...'
                          : 'Add notes or meeting topics...'
                      }
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Upcoming Meetings */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    {t(language, 'upcomingMeetings')}
                  </CardTitle>
                  <CardDescription>
                    {upcomingMeetings.length}{' '}
                    {language === 'ar' ? 'اجتماع مجدول' : 'scheduled meetings'}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {upcomingMeetings.map((meeting) => (
                      <motion.div
                        key={meeting.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 border rounded-lg hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="">{meeting.recipientName}</h4>
                          <Badge className={getStatusColor(meeting.status)}>
                            {getStatusTranslation(meeting.status)}
                          </Badge>
                        </div>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-3 h-3" />
                            <span>
                              {new Date(meeting.date).toLocaleDateString(
                                language === 'ar' ? 'ar-SA' : 'en-US'
                              )}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-3 h-3" />
                            <span>{meeting.time}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            {meeting.type === 'virtual' ? (
                              <Video className="w-3 h-3" />
                            ) : (
                              <MapPin className="w-3 h-3" />
                            )}
                            <span>{meeting.location}</span>
                          </div>
                        </div>
                        {meeting.notes && (
                          <p className="mt-2 text-sm text-muted-foreground italic">
                            "{meeting.notes}"
                          </p>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Tips */}
              <Card className="bg-muted/50">
                <CardContent className="pt-6">
                  <h4 className="mb-3 flex items-center gap-2">
                    <span>💡</span>
                    <span>{language === 'ar' ? 'نصائح للاجتماعات الفعالة' : 'Tips for Effective Meetings'}</span>
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? 'حدد موضوع الاجتماع مسبقاً'
                          : 'Define meeting agenda in advance'}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? 'كن في الوقت المحدد'
                          : 'Be punctual'}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>
                        {language === 'ar'
                          ? 'جهز أسئلتك ومواد العرض'
                          : 'Prepare questions and presentation materials'}
                      </span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              {t(language, 'cancel')}
            </Button>
            <Button
              onClick={handleSubmit}
              className="bg-primary hover:bg-primary/90"
            >
              {t(language, 'confirmMeeting')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
