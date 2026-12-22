import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Calendar, MapPin } from 'lucide-react';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { EventBadge, BadgeData } from './EventBadge';
import type { Language } from '../../lib/i18n';

export interface Ticket {
  ticketId: string;
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  registeredAt: string;
}

const storageKey = (eventId: string) => `eventium:ticket:${eventId}`;

export function loadTicket(eventId: string): Ticket | null {
  try {
    const raw = localStorage.getItem(storageKey(eventId));
    return raw ? (JSON.parse(raw) as Ticket) : null;
  } catch {
    return null;
  }
}

function saveTicket(eventId: string, ticket: Ticket) {
  try {
    localStorage.setItem(storageKey(eventId), JSON.stringify(ticket));
  } catch {
    /* التخزين غير متاح */
  }
}

function clearTicket(eventId: string) {
  try {
    localStorage.removeItem(storageKey(eventId));
  } catch {
    /* تجاهل */
  }
}

const makeTicketId = (eventId: string) => {
  const rnd = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `EVT${eventId.padStart(2, '0')}-${rnd}`;
};

interface RegistrationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  language: Language;
  eventId: string;
  eventTitle: string;
  eventDates: string;
  venue: string;
  eventUrl: string;
  defaultName?: string;
  defaultEmail?: string;
  onRegistered: (ticket: Ticket) => void;
  onAddToCalendar: () => void;
}

export function RegistrationDialog({
  open,
  onOpenChange,
  language,
  eventId,
  eventTitle,
  eventDates,
  venue,
  eventUrl,
  defaultName = '',
  defaultEmail = '',
  onRegistered,
  onAddToCalendar,
}: RegistrationDialogProps) {
  const isAr = language === 'ar';
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [form, setForm] = useState({ fullName: '', jobTitle: '', email: '', phone: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // عند الفتح: إن كان المستخدم مسجّلاً سابقاً نعرض بطاقته مباشرة
  useEffect(() => {
    if (!open) return;
    const existing = loadTicket(eventId);
    setTicket(existing);
    setErrors({});
    if (!existing) setForm((f) => ({ ...f, fullName: f.fullName || defaultName, email: f.email || defaultEmail }));
  }, [open, eventId, defaultName, defaultEmail]);

  const previewId = useMemo(() => makeTicketId(eventId), [eventId, open]);

  const badge = (t: { fullName: string; jobTitle: string; ticketId: string }): BadgeData => ({
    fullName: t.fullName,
    jobTitle: t.jobTitle,
    eventTitle,
    eventDates,
    venue,
    ticketId: t.ticketId,
    qrValue: `${eventUrl}?ticket=${encodeURIComponent(t.ticketId)}`,
  });

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: '' }));
  };

  const validate = () => {
    const er: Record<string, string> = {};
    if (form.fullName.trim().length < 3) er.fullName = isAr ? 'أدخل الاسم الكامل' : 'Enter your full name';
    if (form.jobTitle.trim().length < 2) er.jobTitle = isAr ? 'أدخل المسمى الوظيفي' : 'Enter your job title';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) er.email = isAr ? 'بريد إلكتروني غير صالح' : 'Invalid email address';
    if (form.phone.replace(/\D/g, '').length < 7) er.phone = isAr ? 'رقم هاتف غير صالح' : 'Invalid phone number';
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const submit = () => {
    if (!validate()) {
      toast.error(isAr ? 'يرجى تصحيح الحقول المحددة' : 'Please fix the highlighted fields');
      return;
    }
    const t: Ticket = {
      ticketId: previewId,
      fullName: form.fullName.trim(),
      jobTitle: form.jobTitle.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      registeredAt: new Date().toISOString(),
    };
    saveTicket(eventId, t);
    setTicket(t);
    onRegistered(t);
    toast.success(isAr ? 'تم تسجيلك بنجاح! بطاقتك جاهزة.' : 'You are registered! Your badge is ready.');
  };

  const registerAnother = () => {
    clearTicket(eventId);
    setTicket(null);
    setForm({ fullName: '', jobTitle: '', email: '', phone: '' });
  };

  const field = (
    id: keyof typeof form,
    label: string,
    placeholder: string,
    extra?: { type?: string; ltr?: boolean; autoComplete?: string }
  ) => (
    <div>
      <Label htmlFor={`reg-${id}`} className="mb-2 block">
        {label} <span className="text-destructive">*</span>
      </Label>
      <Input
        id={`reg-${id}`}
        type={extra?.type}
        value={form[id]}
        onChange={set(id)}
        placeholder={placeholder}
        autoComplete={extra?.autoComplete}
        dir={extra?.ltr ? 'ltr' : undefined}
        aria-invalid={!!errors[id]}
        className={`h-11 rounded-xl ${errors[id] ? 'border-destructive' : ''}`}
      />
      {errors[id] && <p className="text-xs text-destructive mt-1">{errors[id]}</p>}
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[calc(100%-20px)] sm:max-w-lg p-4 sm:p-6 max-h-[92vh] overflow-y-auto"
        onOpenAutoFocus={(e) => e.preventDefault()} dir={isAr ? 'rtl' : 'ltr'}>
        {ticket ? (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                {isAr ? 'تم تأكيد تسجيلك' : 'Registration confirmed'}
              </DialogTitle>
              <DialogDescription>
                {isAr
                  ? 'هذه بطاقتك للفعالية. أحضرها مطبوعة أو على هاتفك وأظهر رمز QR عند الدخول.'
                  : 'This is your event badge. Bring it printed or on your phone and show the QR code at the entrance.'}
              </DialogDescription>
            </DialogHeader>

            <EventBadge data={badge(ticket)} language={language} showActions />

            <div className="flex flex-col sm:flex-row gap-2 justify-center print:hidden">
              <Button variant="outline" onClick={onAddToCalendar} className="rounded-full">
                <Calendar className={`w-4 h-4 ${isAr ? 'ml-2' : 'mr-2'}`} />
                {isAr ? 'أضف إلى التقويم' : 'Add to calendar'}
              </Button>
              <Button variant="ghost" onClick={registerAnother} className="rounded-full">
                {isAr ? 'تسجيل شخص آخر' : 'Register someone else'}
              </Button>
            </div>
            <p className="text-xs text-center text-muted-foreground">
              {isAr ? 'تم حفظ بطاقتك على هذا الجهاز، ويمكنك تحميلها أو طباعتها في أي وقت.' : 'Your badge is saved on this device. You can download or print it any time.'}
            </p>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>
                {isAr ? 'التسجيل في' : 'Register for'} {eventTitle}
              </DialogTitle>
              <DialogDescription>
                {isAr
                  ? 'املأ بياناتك وستظهر بطاقتك أدناه مباشرة أثناء الكتابة.'
                  : 'Fill in your details and your badge preview updates below as you type.'}
              </DialogDescription>
            </DialogHeader>

            <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1">
                <Calendar className="w-3.5 h-3.5 text-primary" />
                {eventDates}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                {venue}
              </span>
            </div>

            <div className="space-y-4">
              {field('fullName', isAr ? 'الاسم الكامل' : 'Full name', isAr ? 'مثال: إسماعيل أحمد' : 'e.g. Ismail Ahmad', { autoComplete: 'name' })}
              {field('jobTitle', isAr ? 'المسمى الوظيفي' : 'Job title', isAr ? 'مثال: CEO and Founder' : 'e.g. CEO and Founder')}
              {field('email', isAr ? 'البريد الإلكتروني' : 'Email', 'name@example.com', { type: 'email', ltr: true, autoComplete: 'email' })}
              {field('phone', isAr ? 'رقم الهاتف' : 'Phone number', '+963 9XX XXX XXX', { type: 'tel', ltr: true, autoComplete: 'tel' })}
            </div>

            <div className="rounded-2xl bg-secondary/40 border p-3 sm:p-4">
              <p className="text-sm text-muted-foreground text-center mb-3">
                {isAr ? 'معاينة بطاقتك' : 'Your badge preview'}
              </p>
              <EventBadge data={badge({ fullName: form.fullName, jobTitle: form.jobTitle, ticketId: previewId })} language={language} />
            </div>

            <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end">
              <Button variant="outline" onClick={() => onOpenChange(false)} className="rounded-full h-11 px-6">
                {isAr ? 'إلغاء' : 'Cancel'}
              </Button>
              <Button onClick={submit} className="bg-primary hover:bg-primary/90 rounded-full h-11 px-8 shadow-lg shadow-primary/30">
                <CheckCircle2 className={`w-4 h-4 ${isAr ? 'ml-2' : 'mr-2'}`} />
                {isAr ? 'تأكيد التسجيل' : 'Confirm registration'}
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
