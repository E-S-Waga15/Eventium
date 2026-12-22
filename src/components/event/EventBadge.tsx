import { useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Download, Printer } from 'lucide-react';
import { Button } from '../ui/button';
import textLogo from '../../assets/textLogo.png';
import logo from '../../assets/logo.png';
import type { Language } from '../../lib/i18n';

export interface BadgeData {
  fullName: string;
  jobTitle: string;
  eventTitle: string;
  eventDates: string;
  venue: string;
  ticketId: string;
  qrValue: string;
}

interface EventBadgeProps {
  data: BadgeData;
  language: Language;
  /** إظهار أزرار التحميل والطباعة */
  showActions?: boolean;
}

const BRAND = '#04c6bd';
const BRAND_DARK = '#0f2818';

// بطاقة بادج (تُعلَّق بالرقبة): الاسم + المسمى الوظيفي + QR + اسم الفعالية
export function EventBadge({ data, language, showActions = false }: EventBadgeProps) {
  const qrRef = useRef<HTMLDivElement>(null);
  const isAr = language === 'ar';
  const name = data.fullName.trim() || (isAr ? 'اسمك الكامل' : 'Your full name');
  const job = data.jobTitle.trim() || (isAr ? 'المسمى الوظيفي' : 'Job title');
  const isPlaceholderName = !data.fullName.trim();
  const isPlaceholderJob = !data.jobTitle.trim();

  const downloadPng = async () => {
    const W = 720;
    const H = 1120;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const loadImg = (src: string) =>
      new Promise<HTMLImageElement>((res, rej) => {
        const i = new Image();
        i.onload = () => res(i);
        i.onerror = rej;
        i.src = src;
      });

    const roundRect = (x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    };

    // الخلفية والبطاقة
    ctx.fillStyle = '#e5e7eb';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#ffffff';
    roundRect(30, 30, W - 60, H - 60, 36);
    ctx.fill();

    // فتحة الحبل
    ctx.fillStyle = '#d1d5db';
    roundRect(W / 2 - 60, 56, 120, 22, 11);
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.direction = isAr ? 'rtl' : 'ltr';

    // شعار المنصة
    try {
      const tl = await loadImg(textLogo);
      const h = 120;
      const w = (tl.width / tl.height) * h;
      ctx.drawImage(tl, W / 2 - w / 2, 96, w, h);
    } catch {
      /* تجاهل */
    }

    // شريط الفعالية
    ctx.fillStyle = BRAND_DARK;
    roundRect(60, 240, W - 120, 170, 24);
    ctx.fill();
    ctx.fillStyle = BRAND;
    ctx.fillRect(60, 240, 14, 170);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 46px Tahoma, Arial, sans-serif';
    ctx.fillText(data.eventTitle, W / 2, 312, W - 180);
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.font = '26px Tahoma, Arial, sans-serif';
    ctx.fillText(data.eventDates, W / 2, 358, W - 180);
    ctx.fillText(data.venue, W / 2, 392, W - 180);

    // نوع البطاقة
    ctx.fillStyle = BRAND;
    ctx.font = 'bold 26px Tahoma, Arial, sans-serif';
    ctx.fillText(isAr ? 'زائر' : 'VISITOR', W / 2, 470);

    // الاسم والمسمى
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 60px Tahoma, Arial, sans-serif';
    ctx.fillText(name, W / 2, 545, W - 120);
    ctx.fillStyle = '#4b5563';
    ctx.font = '36px Tahoma, Arial, sans-serif';
    ctx.fillText(job, W / 2, 600, W - 120);

    // QR
    const qr = qrRef.current?.querySelector('canvas');
    if (qr) {
      const size = 330;
      ctx.fillStyle = '#ffffff';
      roundRect(W / 2 - size / 2 - 16, 640, size + 32, size + 32, 20);
      ctx.fill();
      ctx.strokeStyle = '#e5e7eb';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(qr, W / 2 - size / 2, 656, size, size);
      ctx.imageSmoothingEnabled = true;
    }

    // رقم التذكرة والتذييل
    ctx.fillStyle = '#6b7280';
    ctx.direction = 'ltr';
    ctx.font = '26px monospace';
    ctx.fillText(data.ticketId, W / 2, 1034);
    ctx.fillStyle = '#9ca3af';
    ctx.font = '24px Arial, sans-serif';
    ctx.fillText('Powered by Eventium', W / 2, 1074);

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `badge-${data.ticketId}.png`;
    a.click();
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <style>{`
        @media print {
          body * { visibility: hidden !important; }
          #printable-badge, #printable-badge * { visibility: visible !important; }
          #printable-badge { position: fixed; left: 50%; top: 24px; transform: translateX(-50%); box-shadow: none !important; }
        }
      `}</style>

      <div
        id="printable-badge"
        dir={isAr ? 'rtl' : 'ltr'}
        className="relative w-[300px] rounded-[22px] bg-white shadow-xl border border-gray-200 overflow-hidden text-center select-none"
      >
        {/* فتحة الحبل */}
        <div className="flex justify-center pt-3">
          <div className="w-16 h-3 rounded-full bg-gray-200" />
        </div>

        {/* شعار المنصة */}
        <div className="flex items-center justify-center gap-2 pt-2">
          <img src={logo} alt="" className="h-9 w-auto" />
          <img src={textLogo} alt="Eventium" className="h-12 w-auto" />
        </div>

        {/* الفعالية */}
        <div
          className="mx-4 mt-2 rounded-xl px-3 py-3 text-white relative overflow-hidden"
          style={{ background: BRAND_DARK }}
        >
          <div className="absolute inset-y-0 start-0 w-1.5" style={{ background: BRAND }} />
          <p className="text-lg font-bold leading-tight">{data.eventTitle}</p>
          <p className="text-[11px] opacity-85 mt-1">{data.eventDates}</p>
          <p className="text-[11px] opacity-85">{data.venue}</p>
        </div>

        <p className="mt-3 text-[11px] font-bold tracking-[0.25em]" style={{ color: BRAND }}>
          {isAr ? 'زائر' : 'VISITOR'}
        </p>

        {/* الاسم والمسمى */}
        <div className="px-4 mt-1">
          <p className={`text-2xl font-bold leading-tight break-words ${isPlaceholderName ? 'text-gray-300' : 'text-gray-900'}`}>
            {name}
          </p>
          <p className={`text-sm mt-1 break-words ${isPlaceholderJob ? 'text-gray-300' : 'text-gray-600'}`}>{job}</p>
        </div>

        {/* QR */}
        <div className="mt-4 flex justify-center">
          <div ref={qrRef} className="p-2 bg-white rounded-xl border border-gray-200">
            <QRCodeCanvas value={data.qrValue} size={132} level="M" marginSize={0} />
          </div>
        </div>
        <p className="mt-2 text-[11px] font-mono text-gray-500" dir="ltr">
          {data.ticketId}
        </p>

        <p className="mt-3 mb-3 text-[10px] text-gray-400 tracking-wide" dir="ltr">
          Powered by Eventium
        </p>
      </div>

      {showActions && (
        <div className="flex gap-2 flex-wrap justify-center print:hidden">
          <Button onClick={downloadPng} className="bg-primary hover:bg-primary/90 rounded-full">
            <Download className={`w-4 h-4 ${isAr ? 'ml-2' : 'mr-2'}`} />
            {isAr ? 'تحميل البطاقة' : 'Download badge'}
          </Button>
          <Button variant="outline" onClick={() => window.print()} className="rounded-full">
            <Printer className={`w-4 h-4 ${isAr ? 'ml-2' : 'mr-2'}`} />
            {isAr ? 'طباعة' : 'Print'}
          </Button>
        </div>
      )}
    </div>
  );
}
