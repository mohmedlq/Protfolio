import type { RouteSeoConfig } from '../types';

export const earthSpaceSeo: RouteSeoConfig = {
  title: 'مراجعة علوم الأرض والفضاء — ثالث ثانوي | 6 وحدات واختبار تفاعلي متكيّف',
  description:
    'منصة مراجعة تفاعلية لمادة علوم الأرض والفضاء للصف الثالث الثانوي: 6 وحدات شاملة (المجرات والنجوم، المركبات الفضائية، المعادن، الصخور، تكتونية الصفائح، البراكين والزلازل) مع 37 سؤالاً واختبار عشوائي متكيّف وملخصات منظمة.',
  path: '/earth-space',
  image: '/og/earth-space.png',
  imageAlt:
    'غلاف مراجعة علوم الأرض والفضاء للصف الثالث الثانوي — خطوط فلكية وطبقات جيولوجية هادئة بدرجات الزيتوني والبرونزي على خلفية داكنة',
  indexable: true,
  robots: 'index, follow',
  ogType: 'website',
  locale: 'ar_SA',
  siteName: 'مراجعة علوم الأرض والفضاء',
  lang: 'ar',
  dir: 'rtl',
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'مراجعة علوم الأرض والفضاء — ثالث ثانوي',
      description:
        'منصة مراجعة تفاعلية شاملة لمادة علوم الأرض والفضاء للصف الثالث الثانوي تضم 6 وحدات و37 سؤالاً وملخصات مركزة مع اختبار عشوائي متكيّف.',
      inLanguage: 'ar-SA',
      isAccessibleForFree: true,
      url: '/earth-space',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: 'مراجعة علوم الأرض والفضاء — ثالث ثانوي',
      description:
        'بنك أسئلة وملخصات شاملة لمادة علوم الأرض والفضاء للصف الثالث الثانوي: 6 وحدات و37 بنداً تعليمياً مع اختبار عشوائي متكيّف وتدريب مصنف بالوحدات.',
      inLanguage: 'ar-SA',
      educationalLevel: 'الصف الثالث الثانوي',
      learningResourceType: ['Quiz', 'Study Guide', 'Practice Problem'],
      isAccessibleForFree: true,
      teaches: [
        'الوحدة الأولى: الكون والمجرات والنجوم',
        'الوحدة الثانية: المركبات الفضائية والمدارات',
        'الوحدة الثالثة: المعادن وخصائصها',
        'الوحدة الرابعة: الصخور النارية والرسوبية والمتحولة',
        'الوحدة الخامسة: انجراف القارات وتكتونية الصفائح',
        'الوحدة السادسة: البراكين والزلازل',
      ],
      hasPart: [
        {
          '@type': 'Quiz',
          name: 'بنك أسئلة علوم الأرض والفضاء (37 سؤالاً)',
          about: {
            '@type': 'Thing',
            name: 'علوم الأرض والفضاء — ثالث ثانوي',
          },
          numberOfQuestions: 37,
          inLanguage: 'ar-SA',
        },
        {
          '@type': 'LearningResource',
          name: 'ملخصات الوحدات (6 وحدات)',
          learningResourceType: 'Summary',
          inLanguage: 'ar-SA',
        },
      ],
    },
  ],
};
