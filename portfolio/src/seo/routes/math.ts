import type { RouteSeoConfig } from '../types';

export const mathSeo: RouteSeoConfig = {
  title: 'بنك مراجعة الرياضيات التفاعلي | رياضيات 3-1 — ثالث ثانوي',
  description:
    'مراجعة تفاعلية شاملة لمقرر رياضيات (3-1) للصف الثالث الثانوي — الفصل الدراسي الأول. تضم 39 سؤالاً مختاراً عبر 4 فصول: تحليل الدوال، الدوال الأسية واللوغاريتمية، المتطابقات المثلثية، والقطوع المخروطية مع اختبار تفاعلي، صح وخطأ، مزاوجة عكسية، وشرح مفصل للخطوات.',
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
          'صفحة مراجعة تفاعلية لمقرر رياضيات (3-1) للصف الثالث الثانوي — الفصل الدراسي الأول تشمل 39 سؤالاً موزعاً على 4 فصول.',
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
          'أداة مراجعة تفاعلية لطلاب ثالث ثانوي (الفصل الدراسي الأول) تغطي 39 سؤالاً في 4 فصول: اختبار تفاعلي، أسئلة صح وخطأ، المزاوجة العكسية، وشرح ومراجعة خطوة بخطوة.',
        inLanguage: 'ar',
        educationalLevel: 'الثالث الثانوي (رياضيات 3-1)',
        learningResourceType: ['Quiz', 'Study Guide', 'Interactive Exercise'],
        teaches: [
          'الفصل الأول: تحليل الدوال (13 سؤالاً)',
          'الفصل الثاني: العلاقات والدوال الأسية واللوغاريتمية (9 أسئلة)',
          'الفصل الثالث: المتطابقات والمعادلات المثلثية (7 أسئلة)',
          'الفصل الرابع: القطوع المخروطية (10 أسئلة)',
        ],
        hasPart: [
          {
            '@type': 'LearningResource',
            name: 'الفصل الأول: تحليل الدوال',
            numberOfItems: 13,
          },
          {
            '@type': 'LearningResource',
            name: 'الفصل الثاني: العلاقات والدوال الأسية واللوغاريتمية',
            numberOfItems: 9,
          },
          {
            '@type': 'LearningResource',
            name: 'الفصل الثالث: المتطابقات والمعادلات المثلثية',
            numberOfItems: 7,
          },
          {
            '@type': 'LearningResource',
            name: 'الفصل الرابع: القطوع المخروطية',
            numberOfItems: 10,
          },
        ],
        numberOfItems: 39,
        isAccessibleForFree: true,
      },
    ],
  },
};
