import { useEffect, useRef, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, Trash2, Upload, X } from 'lucide-react';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import type { Language } from '../../lib/i18n';

interface VisitorPhoto {
  id: string;
  src: string;
  caption: string;
  author: string;
  date: string;
}

interface VisitorGalleryProps {
  eventId: string;
  images: string[];
  language: Language;
  defaultAuthor?: string;
}

const MAX_PHOTOS = 12;
const key = (eventId: string) => `eventium:visitor-photos:${eventId}`;

function loadPhotos(eventId: string): VisitorPhoto[] {
  try {
    const raw = localStorage.getItem(key(eventId));
    return raw ? (JSON.parse(raw) as VisitorPhoto[]) : [];
  } catch {
    return [];
  }
}

// تصغير الصورة قبل حفظها حتى لا تتجاوز سعة التخزين
function resizeImage(file: File, maxSize = 1100): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('read'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('decode'));
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) return reject(new Error('canvas'));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export function VisitorGallery({ eventId, images, language, defaultAuthor = '' }: VisitorGalleryProps) {
  const isAr = language === 'ar';
  const fileRef = useRef<HTMLInputElement>(null);
  const [photos, setPhotos] = useState<VisitorPhoto[]>([]);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [pending, setPending] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [author, setAuthor] = useState(defaultAuthor);
  const [busy, setBusy] = useState(false);

  useEffect(() => setPhotos(loadPhotos(eventId)), [eventId]);

  const all = [
    ...images.map((src) => ({ src, visitor: false, id: src, caption: '', author: '' })),
    ...photos.map((p) => ({ src: p.src, visitor: true, id: p.id, caption: p.caption, author: p.author })),
  ];

  const persist = (next: VisitorPhoto[]) => {
    try {
      localStorage.setItem(key(eventId), JSON.stringify(next));
      setPhotos(next);
      return true;
    } catch {
      toast.error(isAr ? 'مساحة التخزين ممتلئة، احذف بعض الصور' : 'Storage is full, please remove some photos');
      return false;
    }
  };

  const onPick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error(isAr ? 'اختر ملف صورة فقط' : 'Please choose an image file');
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      toast.error(isAr ? 'حجم الصورة كبير (الحد 20MB)' : 'Image is too large (max 20MB)');
      return;
    }
    if (photos.length >= MAX_PHOTOS) {
      toast.error(isAr ? `الحد الأقصى ${MAX_PHOTOS} صورة` : `Maximum ${MAX_PHOTOS} photos`);
      return;
    }
    setBusy(true);
    try {
      setPending(await resizeImage(file));
      setCaption('');
      setUploadOpen(true);
    } catch {
      toast.error(isAr ? 'تعذّرت قراءة الصورة' : 'Could not read the image');
    } finally {
      setBusy(false);
    }
  };

  const submit = () => {
    if (!pending) return;
    const photo: VisitorPhoto = {
      id: `v-${Date.now()}`,
      src: pending,
      caption: caption.trim(),
      author: author.trim() || (isAr ? 'زائر' : 'Visitor'),
      date: new Date().toISOString(),
    };
    if (persist([photo, ...photos])) {
      toast.success(isAr ? 'تمت إضافة صورتك إلى المعرض' : 'Your photo was added to the gallery');
      setUploadOpen(false);
      setPending(null);
    }
  };

  const remove = (id: string) => {
    persist(photos.filter((p) => p.id !== id));
    setLightbox(null);
  };

  const current = lightbox !== null ? all[lightbox] : null;
  const step = (d: number) => setLightbox((i) => (i === null ? i : (i + d + all.length) % all.length));

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {all.map((img, i) => (
          <button
            key={img.id}
            onClick={() => setLightbox(i)}
            className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-secondary focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <img
              src={img.src}
              alt={img.caption || (isAr ? 'صورة من الفعالية' : 'Event photo')}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {img.visitor && (
              <Badge className="absolute top-2 start-2 bg-white/90 text-foreground text-[10px]">
                {isAr ? 'صورة زائر' : 'Visitor photo'}
              </Badge>
            )}
          </button>
        ))}
      </div>

      {/* زر إضافة صورة الزائر */}
      <div className="rounded-xl border-2 border-dashed border-primary/30 bg-primary/5 p-5 text-center">
        <Camera className="w-8 h-8 mx-auto text-primary mb-2" />
        <p className="font-medium mb-1">{isAr ? 'التقطتَ صورة في المعرض؟' : 'Took a photo at the exhibition?'}</p>
        <p className="text-sm text-muted-foreground mb-3">
          {isAr ? 'شارك لحظاتك مع بقية الزوار وأضفها إلى معرض الصور.' : 'Share your moments with other visitors in the gallery.'}
        </p>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onPick} />
        <Button onClick={() => fileRef.current?.click()} disabled={busy} className="bg-primary hover:bg-primary/90">
          <Upload className={`w-4 h-4 ${isAr ? 'ml-2' : 'mr-2'}`} />
          {isAr ? 'أضف صورة التقطتها كزائر' : 'Add a photo I took as a visitor'}
        </Button>
        <p className="text-xs text-muted-foreground mt-3">
          {isAr ? 'تُحفظ صورك على هذا الجهاز.' : 'Your photos are saved on this device.'}
        </p>
      </div>

      {/* نافذة تأكيد الرفع */}
      <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
        <DialogContent className="max-w-[calc(100%-20px)] sm:max-w-md p-4 sm:p-6" onOpenAutoFocus={(e) => e.preventDefault()} dir={isAr ? 'rtl' : 'ltr'}>
          <DialogHeader>
            <DialogTitle>{isAr ? 'إضافة صورتك' : 'Add your photo'}</DialogTitle>
            <DialogDescription>
              {isAr ? 'أكّد التفاصيل قبل نشر الصورة في المعرض.' : 'Confirm the details before publishing to the gallery.'}
            </DialogDescription>
          </DialogHeader>
          {pending && <img src={pending} alt="" className="w-full max-h-64 object-contain rounded-lg bg-secondary" />}
          <div className="space-y-3">
            <div>
              <Label htmlFor="photo-caption" className="mb-2 block">{isAr ? 'وصف الصورة (اختياري)' : 'Caption (optional)'}</Label>
              <Input id="photo-caption" maxLength={120} value={caption} onChange={(e) => setCaption(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="photo-author" className="mb-2 block">{isAr ? 'اسمك' : 'Your name'}</Label>
              <Input id="photo-author" maxLength={60} value={author} onChange={(e) => setAuthor(e.target.value)} />
            </div>
            <p className="text-xs text-muted-foreground">
              {isAr ? 'بنشر الصورة تؤكد أنك من التقطها وتوافق على عرضها في معرض الفعالية.' : 'By publishing you confirm you took this photo and agree to show it in the event gallery.'}
            </p>
          </div>
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={() => { setUploadOpen(false); setPending(null); }}>
              {isAr ? 'إلغاء' : 'Cancel'}
            </Button>
            <Button onClick={submit} className="bg-primary hover:bg-primary/90">{isAr ? 'نشر الصورة' : 'Publish photo'}</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* عارض الصور */}
      <Dialog open={lightbox !== null} onOpenChange={(o) => !o && setLightbox(null)}>
        <DialogContent className="max-w-[calc(100%-20px)] sm:max-w-4xl p-2 sm:p-4 bg-black border-0 text-white" dir="ltr">
          <DialogHeader className="sr-only">
            <DialogTitle>{isAr ? 'عارض الصور' : 'Photo viewer'}</DialogTitle>
            <DialogDescription>{isAr ? 'تصفح صور الفعالية' : 'Browse event photos'}</DialogDescription>
          </DialogHeader>
          {current && (
            <div className="relative">
              <img src={current.src} alt={current.caption} className="w-full max-h-[75vh] object-contain" />
              {all.length > 1 && (
                <>
                  <button aria-label="Previous" onClick={() => step(-1)} className="absolute left-1 top-1/2 -translate-y-1/2 rounded-full bg-white/20 hover:bg-white/40 p-2">
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button aria-label="Next" onClick={() => step(1)} className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full bg-white/20 hover:bg-white/40 p-2">
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
              <div className="mt-2 flex items-center justify-between gap-2 text-sm" dir={isAr ? 'rtl' : 'ltr'}>
                <div>
                  {current.caption && <p>{current.caption}</p>}
                  {current.visitor && (
                    <p className="text-white/70 text-xs">
                      {isAr ? 'بعدسة' : 'Photo by'} {current.author}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-white/60 text-xs">{(lightbox ?? 0) + 1} / {all.length}</span>
                  {current.visitor && (
                    <Button size="sm" variant="ghost" className="text-white hover:bg-white/10" onClick={() => remove(current.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                  <Button size="sm" variant="ghost" className="text-white hover:bg-white/10" onClick={() => setLightbox(null)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
