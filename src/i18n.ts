export const langs = ['en', 'ar'] as const;
export type Lang = (typeof langs)[number];
export const dir = (l: Lang) => (l === 'ar' ? 'rtl' : 'ltr');
export const other = (l: Lang): Lang => (l === 'ar' ? 'en' : 'ar');

export const categories = ['ethics', 'existence', 'mind', 'society'] as const;
export type Category = (typeof categories)[number];

export const t = {
  en: {
    siteName: 'The Quiet Thinker',
    tagline: 'A quiet journal of philosophical writing',
    home: 'Home', articles: 'Articles', fragments: 'Fragments', about: 'About', contact: 'Contact', search: 'Search',
    skip: 'Skip to content', menu: 'Menu', language: 'العربية',
    featured: 'Featured', latest: 'Latest writing', allCategories: 'All', category: 'Category',
    readMore: 'Read', minRead: 'min read', noResults: 'Nothing here yet.',
    translationAvailable: 'This article is also available in Arabic', noTranslation: 'No translation yet',
    readInOther: 'Read in Arabic', comments: 'Comments',
    commentsNote: 'Comments use GitHub Discussions. Commenting needs a free GitHub account, so use a pseudonymous one if you want to stay anonymous. Your GitHub username is shown publicly next to your comment. Comments are moderated and may be removed.',
    commentsOff: 'Comments are not enabled yet.',
    aboutBody: 'The Quiet Thinker is an anonymous journal of philosophical essays and short fragments, written in Arabic and English. The author is intentionally unnamed so that the writing stands on its own.',
    contactIntro: 'Write to the author. Messages are private and reach an inbox the author controls. Please do not send sensitive personal information.',
    name: 'Name (optional)', email: 'Your email (optional, only if you want a reply)', message: 'Message', send: 'Send message',
    sending: 'Sending...', sent: 'Message sent. Thank you.', failed: 'Could not send. Please try again later.',
    contactOff: 'The contact form is not enabled yet.', contactAlt: 'You can also open a discussion on GitHub:',
    searchPlaceholder: 'Search the journal', privacyTitle: 'Privacy',
    privacy: 'This site has no analytics, no ads and no tracking scripts. Fonts are hosted on the site itself. If you use the comment box, GitHub handles that data under its own privacy policy.',
    notFound: 'Page not found', backHome: 'Back to home', rss: 'RSS feed', all: 'All articles', date: 'en-GB',
  },
  ar: {
    siteName: 'المفكّر الهادئ',
    tagline: 'مجلة هادئة للكتابة الفلسفية',
    home: 'الرئيسية', articles: 'مقالات', fragments: 'شذرات', about: 'عن المجلة', contact: 'تواصل', search: 'بحث',
    skip: 'انتقل إلى المحتوى', menu: 'القائمة', language: 'English',
    featured: 'مختارات', latest: 'أحدث الكتابات', allCategories: 'الكل', category: 'التصنيف',
    readMore: 'اقرأ', minRead: 'دقائق قراءة', noResults: 'لا يوجد شيء هنا بعد.',
    translationAvailable: 'هذا المقال متوفر أيضًا بالإنجليزية', noTranslation: 'لا توجد ترجمة بعد',
    readInOther: 'اقرأ بالإنجليزية', comments: 'التعليقات',
    commentsNote: 'التعليقات تعمل عبر GitHub Discussions. التعليق يحتاج حسابًا مجانيًا على GitHub، فاستخدم حسابًا باسم مستعار إن أردت إخفاء هويتك. اسم المستخدم على GitHub يظهر علنًا بجانب تعليقك. التعليقات تخضع للمراجعة وقد تُحذف.',
    commentsOff: 'التعليقات غير مفعّلة بعد.',
    aboutBody: 'المفكّر الهادئ مجلة مجهولة الكاتب للمقالات الفلسفية والشذرات القصيرة، تُنشر بالعربية والإنجليزية. اسم الكاتب غير معلن عمدًا ليقف النص وحده.',
    contactIntro: 'راسل الكاتب. الرسائل خاصة وتصل إلى بريد يملكه الكاتب. من فضلك لا ترسل معلومات شخصية حساسة.',
    name: 'الاسم (اختياري)', email: 'بريدك (اختياري، فقط إن أردت ردًا)', message: 'الرسالة', send: 'أرسل الرسالة',
    sending: 'جارٍ الإرسال...', sent: 'وصلت الرسالة. شكرًا لك.', failed: 'تعذّر الإرسال. حاول لاحقًا.',
    contactOff: 'نموذج التواصل غير مفعّل بعد.', contactAlt: 'يمكنك أيضًا فتح نقاش على GitHub:',
    searchPlaceholder: 'ابحث في المجلة', privacyTitle: 'الخصوصية',
    privacy: 'لا يستخدم الموقع تحليلات أو إعلانات أو سكربتات تتبّع. الخطوط مستضافة على الموقع نفسه. عند استخدام صندوق التعليقات، تعالج GitHub البيانات وفق سياستها.',
    notFound: 'الصفحة غير موجودة', backHome: 'العودة للرئيسية', rss: 'خلاصة RSS', all: 'كل المقالات', date: 'ar-EG',
  },
} as const;

export const catNames: Record<Lang, Record<Category, string>> = {
  en: { ethics: 'Ethics', existence: 'Existence', mind: 'Mind', society: 'Society' },
  ar: { ethics: 'الأخلاق', existence: 'الوجود', mind: 'العقل', society: 'المجتمع' },
};

export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (p: string) => `${base}${p.startsWith('/') ? p : '/' + p}`;
export const readMins = (text: string, lang: Lang) => {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / (lang === 'ar' ? 180 : 220)));
};
