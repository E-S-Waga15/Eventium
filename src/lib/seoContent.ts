// نصوص العناوين والوصف لكل صفحة (بدون أي imports ليستخدمها التطبيق وسكربت البناء معاً)

type Lang = 'ar' | 'en';

export const SITE_NAME: Record<Lang, string> = { ar: 'إيفينتيوم', en: 'Eventium' };

export const pageSeo: Record<
  'home' | 'events' | 'about' | 'admin' | 'visitor',
  Record<Lang, { title: string; description: string }>
> = {
  home: {
    ar: {
      title: 'إيفينتيوم | منصة الفعاليات والمعارض',
      description:
        'منصة إيفينتيوم - وجهتك الأولى لإدارة وحضور الفعاليات والمعارض. اكتشف الفعاليات القادمة وسجّل حضورك بسهولة.',
    },
    en: {
      title: 'Eventium | Events & Exhibitions Platform',
      description:
        'Eventium is your first destination for discovering, managing and attending events and exhibitions. Explore upcoming events and register easily.',
    },
  },
  events: {
    ar: {
      title: 'إيفينتيوم | الفعاليات والمعارض',
      description: 'اكتشف وسجّل في أحدث الفعاليات والمعارض والمؤتمرات على منصة إيفينتيوم.',
    },
    en: {
      title: 'Eventium | Events & Exhibitions',
      description: 'Discover and register for the latest events, exhibitions and conferences on Eventium.',
    },
  },
  about: {
    ar: {
      title: 'إيفينتيوم | من نحن',
      description: 'تعرّف على إيفينتيوم، المنصة الرائدة لاكتشاف وإدارة الفعاليات والمعارض والمؤتمرات.',
    },
    en: {
      title: 'Eventium | About Us',
      description: 'Learn about Eventium, the premier platform for discovering and managing events, exhibitions and conferences.',
    },
  },
  admin: {
    ar: { title: 'إيفينتيوم | لوحة التحكم', description: 'لوحة تحكم إدارة الفعاليات والمعارض على إيفينتيوم.' },
    en: { title: 'Eventium | Dashboard', description: 'Manage events and exhibitions on Eventium.' },
  },
  visitor: {
    ar: { title: 'إيفينتيوم | حسابي', description: 'لوحة الزائر: فعالياتك المحفوظة وتسجيلاتك على إيفينتيوم.' },
    en: { title: 'Eventium | My Account', description: 'Visitor dashboard: your saved events and registrations on Eventium.' },
  },
};

interface EventLike {
  title: string;
  titleAr?: string;
  description: string;
  descriptionAr?: string;
}

// صفحة الفعالية:  إيفينتيوم | اسم المعرض
export function eventSeo(event: EventLike, lang: Lang) {
  const name = lang === 'ar' ? event.titleAr || event.title : event.title;
  const description = lang === 'ar' ? event.descriptionAr || event.description : event.description;
  return { title: `${SITE_NAME[lang]} | ${name}`, description };
}
