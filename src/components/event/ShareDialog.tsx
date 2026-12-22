import { useEffect, useState } from 'react';
import { Copy, Mail, MessageCircle, Send, Share2, Smartphone, Facebook, Twitter } from 'lucide-react';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import type { Language } from '../../lib/i18n';

interface ShareDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  language: Language;
  eventTitle: string;
  eventDates: string;
  venue: string;
  url: string;
}

export function ShareDialog({ open, onOpenChange, language, eventTitle, eventDates, venue, url }: ShareDialogProps) {
  const isAr = language === 'ar';
  const defaultMessage = isAr
    ? `أدعوك لحضور «${eventTitle}» 🌸\n📅 ${eventDates}\n📍 ${venue}\nسجّل مجاناً عبر إيفينتيوم:`
    : `I'd love to see you at "${eventTitle}" 🌸\n📅 ${eventDates}\n📍 ${venue}\nRegister on Eventium:`;
  const [message, setMessage] = useState(defaultMessage);
  const [friendEmail, setFriendEmail] = useState('');

  useEffect(() => {
    if (open) setMessage(defaultMessage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, language, eventTitle]);

  const full = `${message}\n${url}`;
  const enc = encodeURIComponent;
  const canNativeShare = typeof navigator !== 'undefined' && !!navigator.share;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success(isAr ? 'تم نسخ الرابط' : 'Link copied');
    } catch {
      toast.error(isAr ? 'تعذّر النسخ' : 'Could not copy');
    }
  };

  const open_ = (href: string) => window.open(href, '_blank', 'noopener,noreferrer');

  const channels = [
    { key: 'wa', label: 'WhatsApp', icon: MessageCircle, color: 'bg-[#25D366]', href: `https://wa.me/?text=${enc(full)}` },
    { key: 'tg', label: 'Telegram', icon: Send, color: 'bg-[#229ED9]', href: `https://t.me/share/url?url=${enc(url)}&text=${enc(message)}` },
    { key: 'fb', label: 'Facebook', icon: Facebook, color: 'bg-[#1877F2]', href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}` },
    { key: 'x', label: 'X', icon: Twitter, color: 'bg-black', href: `https://twitter.com/intent/tweet?text=${enc(message)}&url=${enc(url)}` },
    { key: 'sms', label: isAr ? 'رسالة' : 'SMS', icon: Smartphone, color: 'bg-emerald-600', href: `sms:?&body=${enc(full)}` },
    { key: 'mail', label: isAr ? 'بريد' : 'Email', icon: Mail, color: 'bg-gray-700', href: `mailto:?subject=${enc(eventTitle)}&body=${enc(full)}` },
  ];

  const inviteFriend = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(friendEmail.trim())) {
      toast.error(isAr ? 'أدخل بريداً إلكترونياً صالحاً' : 'Enter a valid email');
      return;
    }
    window.location.href = `mailto:${friendEmail.trim()}?subject=${enc(eventTitle)}&body=${enc(full)}`;
  };

  const nativeShare = async () => {
    try {
      await navigator.share({ title: eventTitle, text: message, url });
    } catch {
      /* ألغى المستخدم المشاركة */
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[calc(100%-20px)] sm:max-w-lg p-4 sm:p-6 max-h-[92vh] overflow-y-auto"
        onOpenAutoFocus={(e) => e.preventDefault()} dir={isAr ? 'rtl' : 'ltr'}>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-primary" />
            {isAr ? 'شارك الفعالية مع الزوار' : 'Share this event'}
          </DialogTitle>
          <DialogDescription>
            {isAr ? 'ادعُ أصدقاءك وزملاءك لحضور الفعالية معك.' : 'Invite friends and colleagues to join you.'}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-2">
          <Label htmlFor="share-message">{isAr ? 'رسالة الدعوة' : 'Invitation message'}</Label>
          <Textarea id="share-message" rows={5} value={message} onChange={(e) => setMessage(e.target.value)} />
        </div>

        <div className="grid grid-cols-3 gap-2">
          {channels.map((c) => (
            <button
              key={c.key}
              onClick={() => open_(c.href)}
              className="flex flex-col items-center gap-2 rounded-xl border p-3 hover:bg-secondary/50 transition-colors"
            >
              <span className={`w-10 h-10 rounded-full ${c.color} text-white flex items-center justify-center`}>
                <c.icon className="w-5 h-5" />
              </span>
              <span className="text-xs">{c.label}</span>
            </button>
          ))}
        </div>

        {canNativeShare && (
          <Button variant="outline" onClick={nativeShare} className="w-full">
            <Share2 className={`w-4 h-4 ${isAr ? 'ml-2' : 'mr-2'}`} />
            {isAr ? 'مشاركة عبر تطبيقات الجهاز' : 'Share via device apps'}
          </Button>
        )}

        <div className="space-y-2">
          <Label>{isAr ? 'رابط الفعالية' : 'Event link'}</Label>
          <div className="flex gap-2">
            <Input readOnly value={url} dir="ltr" onFocus={(e) => e.currentTarget.select()} />
            <Button variant="outline" onClick={copy} aria-label={isAr ? 'نسخ' : 'Copy'}>
              <Copy className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="friend-email">{isAr ? 'أرسل دعوة إلى صديق' : 'Invite a friend by email'}</Label>
          <div className="flex gap-2">
            <Input
              id="friend-email"
              type="email"
              dir="ltr"
              placeholder="friend@example.com"
              value={friendEmail}
              onChange={(e) => setFriendEmail(e.target.value)}
            />
            <Button onClick={inviteFriend} className="bg-primary hover:bg-primary/90">
              <Mail className={`w-4 h-4 ${isAr ? 'ml-2' : 'mr-2'}`} />
              {isAr ? 'إرسال' : 'Send'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
