import type { RouteSeoConfig } from '../types';

export const mathSeo: RouteSeoConfig = {
  title: 'بنك مراجعة الرياضيات التفاعلي | رياضيات 3-1 — ثالث ثانوي',
  description:
    'مراجعة تفاعلية شاملة لمقرر رياضيات (3-1) للصف الثالث الثانوي — الفصل الدراسي الأول. تضم 21 سؤالاً مختاراً عبر 4 فصول: تحليل الدوال، الدوال الأسية واللوغاريتمية، المتطابقات المثلثية، والقطوع المخروطية مع اختبار تفاعلي، صح وخطأ، مزاوجة عكسية، وشرح مفصل للخطوات.',
  path: '/math',
  image: '/og/math.png',
  imageAlt:
    'بنك مراجعة الرياضيات التفاعلي للصف الثالث الثانوي (رياضيات 3-1) — رسوم هندسية هادئة للقطوع المخروطية وموجة مثلثية على شبكة إحداثية دافئة بألوان الورق والزيتوني والبرونزي',
  indexable: true,
  ogType: 'website',
  locale: 'ar_SA',
  lang: 'ar',
  dir: 'rtl',
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: 'بنك مراجعة الرياضيات التفاعلي | رياضيات 3-1',
        description:
          'صفحة مراجعة تفاعلية لمقرر رياضيات (3-1) للصف الثالث الثانوي — الفصل الدراسي الأول تشمل 21 سؤالاً موزعاً على 4 فصول.',
        inLanguage: 'ar',
        isPartOf: {
          '@type': 'WebSite',
          name: 'Mohamed Issa',
        },
      },
      {
        '@type': 'LearningResource',
        name: 'بنك مراجعة الرياضيات التفاعلي — ثالث ثانوي (رياضيات 3-1)',
        description:
          'أداة مراجعة تفاعلية لطلاب ثالث ثانوي (الفصل الدراسي الأول) تغطي 21 سؤالاً في 4 فصول: اختبار تفاعلي، أسئلة صح وخطأ، المزاوجة العكسية، وشرح ومراجعة خطوة بخطوة.',
        inLanguage: 'ar',
        educationalLevel: 'الثالث الثانوي (رياضيات 3-1)',
        learningResourceType: ['Quiz', 'Study Guide', 'Interactive Exercise'],
        teaches: [
          'الفصل الأول: تحليل الدوال (6 أسئلة)',
          'الفصل الثاني: العلاقات والدوال الأسية واللوغاريتمية (5 أسئلة)',
          'الفصل الثالث: المتطابقات والمعادلات المثلثية (4 أسئلة)',
          'الفصل الرابع: القطوع المخروطية (6 أسئلة)',
        ],
        hasPart: [
          {
            '@type': 'LearningResource',
            name: 'الفصل الأول: تحليل الدوال',
            numberOfItems: 6,
          },
          {
            '@type': 'LearningResource',
            name: 'الفصل الثاني: العلاقات والدوال الأسية واللوغاريتمية',
            numberOfItems: 5,
          },
          {
            '@type': 'LearningResource',
            name: 'الفصل الثالث: المتطابقات والمعادلات المثلثية',
            numberOfItems: 4,
          },
          {
            '@type': 'LearningResource',
            name: 'الفصل الرابع: القطوع المخروطية',
            numberOfItems: 6,
          },
        ],
        numberOfItems: 21,
        isAccessibleForFree: true,
      },
    ],
  },
};
