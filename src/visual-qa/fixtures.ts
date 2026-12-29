/**
 * Visual-QA fixtures captured from the live dashboard DOM (template numbers,
 * active template and preview image). QA-only: never imported by the product app.
 */
import templateOneImage from './assets/template-1.png';
import whatsappQrImage from './assets/wa-qr.png?inline';
import appOneImage from './assets/app-1.png';
import appTwoImage from './assets/app-2.png';
import appThreeImage from './assets/app-3.png';
import appFourImage from './assets/app-4.jpg';
import appFiveImage from './assets/app-5.png';
import appSixImage from './assets/app-6.png';
import deviceOneImage from './assets/device-1.png';
import deviceTwoImage from './assets/device-2.jpg';
import deviceThreeImage from './assets/device-3.jpg';
import deviceFourImage from './assets/device-4.jpg';
import deviceFiveImage from './assets/device-5.png';
import deviceSixImage from './assets/device-6.png';

export interface QaInvoiceTemplate {
  id: number;
  name: string;
  image: string | null;
  is_default: boolean;
}

export const invoiceTemplatesFixture = {
  templates: [
    { id: 1, name: '1', image: templateOneImage, is_default: true },
    { id: 2, name: '2', image: null, is_default: false },
    { id: 3, name: '3', image: null, is_default: false },
    { id: 4, name: '4', image: null, is_default: false },
    { id: 5, name: '5', image: null, is_default: false },
    { id: 6, name: '6', image: null, is_default: false },
  ] satisfies QaInvoiceTemplate[],
  activeName: '1',
};

export const unreadCountFixture = {
  unread_count: 3,
  urgent_unread_count: 0,
  latest_id: null,
};

/** `GET /whats-app/account/status` response captured while the live session was disconnected. */
export const whatsappStatusFixture = {
  is_connected: false,
  needs_scan: true,
  profile: null,
  qr_code: {
    base64: whatsappQrImage,
    pairing_code: null,
  },
  status: 'offline',
  status_label: 'غير متصل',
  status_value: 'disconnected',
};

/** `GET /newsletter/newsletter-subscribers` envelope captured from the live dashboard. */
export const newsletterSubscribersFixture = {
  newsletter_subscribers: {
    data: [
      { id: 6, email: 'a@b.co', is_active: true, created_at: '2026-11-23T13:22:57.000000Z' },
      {
        id: 5,
        email: 'Abdulrahman_tester@hotmail.com',
        is_active: true,
        created_at: '2026-06-23T13:09:59.000000Z',
      },
      { id: 4, email: 'use2r@gmail.com', is_active: true, created_at: '2026-06-22T19:03:32.000000Z' },
      { id: 3, email: 'user@gmail.com', is_active: true, created_at: '2026-06-15T21:04:29.000000Z' },
      { id: 2, email: 'admin@gmail.com', is_active: true, created_at: '2026-06-15T12:37:40.000000Z' },
      {
        id: 1,
        email: 'moh.altahan2@gmail.com',
        is_active: true,
        created_at: '2026-06-15T09:43:54.000000Z',
      },
    ],
    paginate: {
      count: 6,
      total: 6,
      per_page: 9,
      current_page: 1,
      last_page: 1,
    },
  },
};

export const findNewsletterSubscriberFixture = (id: number) =>
  newsletterSubscribersFixture.newsletter_subscribers.data.find((item) => item.id === id) ?? null;

/**
 * About-page GET bodies captured from the live dashboard, with media URLs and
 * base64 payloads blanked (QA-only). Banner thumbnails reuse a local shot so the
 * upload previews can be measured without external requests.
 */
const aboutBanner = (id: number) => ({
  id,
  file_name: 'project-residential-threshold-2.jpg',
  url: templateOneImage,
  base64: '',
  description: '',
  translation: { description: { ar: null, en: null } },
});

export const aboutPageFixture = {
  about_page: {
    hero_title: 'نجاح عملائنا هو محور اهتمامنا',
    hero_description:
      'نجاح عملائنا هو محور اهتمامنا وأساس كل خطوة نخطوها، حيث نؤمن بأن تقدمنا الحقيقي يتحقق عندما نكون جزءًا من إنجازاتهم ونمو أعمالهم.',
    success_title: '<h2>عنوان النجاح</h2><p><br></p>',
    success_description:
      'هو منصة تقنية متخصصة في تقديم حلول محاسبية متكاملة تساعد الشركات على إدارة مواردها المالية بكفاءة ووضوح.',
    values_title: '<h2>عنوان القيم</h2><p><br></p>',
    values_description:
      'نعمل على تمكين الأعمال من خلال أدوات ذكية وأنظمة موثوقة تبسط العمليات اليومية وتعزز دقة التقارير.',
    translation: {
      hero_title: { ar: 'نجاح عملائنا هو محور اهتمامنا', en: 'Our clients success is our focus' },
      hero_description: {
        ar: 'نجاح عملائنا هو محور اهتمامنا وأساس كل خطوة نخطوها، حيث نؤمن بأن تقدمنا الحقيقي يتحقق عندما نكون جزءًا من إنجازاتهم ونمو أعمالهم.',
        en: 'Our clients success is the center of our attention and the foundation of every step we take.',
      },
      success_title: { ar: '<h2>عنوان النجاح</h2><p><br></p>', en: '<p>HelloOoOoOoO</p>' },
      success_description: {
        ar: 'هو منصة تقنية متخصصة في تقديم حلول محاسبية متكاملة تساعد الشركات على إدارة مواردها المالية بكفاءة ووضوح.',
        en: null,
      },
      values_title: { ar: '<h2>عنوان القيم</h2><p><br></p>', en: null },
      values_description: {
        ar: 'نعمل على تمكين الأعمال من خلال أدوات ذكية وأنظمة موثوقة تبسط العمليات اليومية وتعزز دقة التقارير.',
        en: null,
      },
    },
    about_small_banners: [aboutBanner(237), aboutBanner(239)],
    about_medium_banners: [],
    about_large_banners: [],
    image: '',
  },
};

export const ceoMessageFixture = {
  ceo_message: {
    name: 'عبدللة يحي العسيري',
    position: 'المؤسس و الرئيس التنفيذي',
    message:
      'يسعدني أن أرحب بكم في رحلتنا نحو التميز والابتكار في مجال الحلول المحاسبية. منذ تأسيس شركتنا، كان هدفنا واضحًا: تقديم خدمات محاسبية موثوقة وذكية تساعد عملائنا على تحقيق نمو مستدام وإدارة مواردهم المالية بكفاءة.',
    image: '',
    translation: {
      name: { ar: 'عبدللة يحي العسيري', en: 'Abdullah Yahya Al-Aseeri' },
      position: { ar: 'المؤسس و الرئيس التنفيذي', en: 'Founder and CEO' },
      message: {
        ar: 'يسعدني أن أرحب بكم في رحلتنا نحو التميز والابتكار في مجال الحلول المحاسبية.',
        en: 'I am pleased to welcome you on our journey towards excellence and innovation in accounting solutions.',
      },
    },
  },
};

export const aboutCoreValuesFixture = {
  website_sections: {
    data: [
      {
        id: 5,
        type: 'core_values',
        slug: 'core-values',
        title: 'تعرف على قيمنا الاساسية',
        description: 'في نظام حل المحاسبي',
        translation: {
          title: { ar: 'تعرف على قيمنا الاساسية', en: 'Discover our core values' },
          description: { ar: 'في نظام حل المحاسبي', en: 'In our accounting solution' },
        },
        image: '',
        website_section_items: [
          {
            id: 147,
            slug: 'kymna',
            title: 'قيمة',
            description: 'نص يوضح القيم',
            icon: 'target-icon',
            order: 3,
            translation: {
              title: { ar: 'قيمة', en: 'Value' },
              description: { ar: 'نص يوضح القيم', en: 'A text describing the values' },
            },
          },
          {
            id: 146,
            slug: 'rsaltna',
            title: 'رسالة',
            description: 'نص يوضح القيم',
            icon: 'heart-icon',
            order: 2,
            translation: {
              title: { ar: 'رسالة', en: 'Message' },
              description: { ar: 'نص يوضح القيم', en: 'A text describing the values' },
            },
          },
          {
            id: 145,
            slug: 'roytna-tyst',
            title: 'رؤيتنا',
            description: 'نص يوضح الرسالة',
            icon: 'eye-icon',
            order: 1,
            translation: {
              title: { ar: 'رؤيتنا', en: 'Vision' },
              description: { ar: 'نص يوضح الرسالة', en: 'A text describing the message' },
            },
          },
        ],
      },
    ],
  },
};

export const aboutMilestonesFixture = {
  company_milestones: {
    data: [
      {
        id: 7,
        slug: 'company-start',
        title: 'بداية الشركة',
        description: 'محطة الرمل',
        year: '2021',
        order: 1,
        is_active: true,
        image: '',
        translation: {
          title: { ar: 'بداية الشركة', en: 'Company start' },
          description: { ar: 'محطة الرمل', en: 'sand station' },
        },
      },
      {
        id: 5,
        slug: 'company-growth-20202',
        title: 'مرحلة النمو',
        description: 'تأسست الشركة على أسس راسخة ورؤية استراتيجية طموحة.',
        year: '2025',
        order: 1,
        is_active: true,
        image: '',
        translation: {
          title: { ar: 'مرحلة النمو', en: 'Growth stage' },
          description: { ar: 'تأسست الشركة على أسس راسخة.', en: 'The company was founded on solid grounds.' },
        },
      },
      {
        id: 4,
        slug: 'company-growth-2020',
        title: 'بداية الشركة',
        description: 'تأسست الشركة على أسس راسخة ورؤية استراتيجية طموحة.',
        year: '2026',
        order: 1,
        is_active: true,
        image: '',
        translation: {
          title: { ar: 'بداية الشركة', en: 'Company start' },
          description: { ar: 'تأسست الشركة على أسس راسخة.', en: 'The company was founded on solid grounds.' },
        },
      },
    ],
  },
};

/**
 * `GET /advantage/advantages` rows captured from the live table DOM (QA-only).
 * `points` beyond the first row were not captured because the live view dialog
 * was only opened for row 1; the table itself never renders points.
 */
const advantageRow = (
  id: number,
  slug: string,
  icon: string,
  titleAr: string,
  titleEn: string,
  description: string,
  createdAt: string,
  points: string[] = [],
  descriptionEn = description
) => ({
  id,
  slug,
  icon,
  title: titleAr,
  description,
  translation: {
    title: { ar: titleAr, en: titleEn },
    description: { ar: description, en: descriptionEn },
  },
  points,
  created_at: createdAt,
});

export const advantagesFixture = {
  advantages: {
    data: [
      advantageRow(
        9,
        'motasemaaaaaaaaaaa',
        'mdi:cash-register',
        'motasemfsfsf',
        'sdasd',
        'sdasd',
        '2026-11-05T00:00:00.000000Z',
        ['sdasd']
      ),
      advantageRow(
        8,
        'test',
        'mdi:gift',
        'قطاع الحلول',
        'قطاع الحلول',
        'وجاء تأسيس الشركة استجابةً للحاجة المتزايدة إلى حلول مالية ذكية تواكب التطورات',
        '2026-10-06T00:00:00.000000Z'
      ),
      advantageRow(
        7,
        'sds2',
        'sds2-icon',
        'sad',
        'asdasd',
        'asdasd',
        '2026-06-17T00:00:00.000000Z'
      ),
      advantageRow(
        6,
        'ewrww',
        'mdi:medal',
        'كثر ابتكارًا وريادة في قطاع الحلول',
        'كثر ابتكارًا وريادة في قطاع الحلول',
        'وجاء تأسيس الشركة استجابةً للحاجة المتزايدة إلى حلول مالية ذكية تواكب التطورات المتسارعة في بيئة الأعمال، حيث عملت على استقطاب الكفاءات، وتبنّي أفضل الممارسات، وتطوير أنظمة مرنة قادرة على التكيف مع متطلبات السوق المتغيرة. ومع كل مرحلة من مراحل نموها، حرصت الشركة على ترسيخ علاقتها مع عملائها كشريك موثوق يدعم قراراتهم، ويساعدهم على مواجهة التحديات بثقة.\r\nوعلى مدار رحلتها، لم يكن هدف الشرك الحلولهي تعمل على تمكين عملائها',
        '2026-06-17T00:00:00.000000Z'
      ),
      advantageRow(
        5,
        'sfdsfssdf',
        'mdi:account-tie',
        'fsdfe',
        'erwe',
        'تأسست الشركة على أسس راسخة ورؤية استراتيجية طموحة تهدف إلى إعادة تعريف مفهوم الحلول المحاسبية وتطوير آليات الإدارة المالية للشركات بمختلف أحجامها. فمنذ انطلاقتها، سعت إلى بناء منظومة متكاملة تجمع بين الخبرة المهنية والتقنيات الحديثة، لتقديم خدمات محاسبية دقيقة تساعد المؤسسات على تحقيق أعلى مستويات الكفاءة والشفافية في إدارة مواردها المالية.',
        '2026-06-17T00:00:00.000000Z'
      ),
      advantageRow(
        4,
        'sdfsfds',
        'mdi:cloud',
        'sdfss',
        'sfsdf',
        'sdfsf',
        '2026-06-17T00:00:00.000000Z'
      ),
      advantageRow(
        3,
        'dsfsf',
        'sdfs',
        'sfdfs',
        'sdfs',
        'sdfs',
        '2026-06-17T00:00:00.000000Z'
      ),
      advantageRow(
        2,
        'sdfsf',
        'mdi:star',
        'sfds',
        'sdfs',
        'dsfs',
        '2026-06-17T00:00:00.000000Z'
      ),
      advantageRow(
        1,
        'dsfss',
        'star-outline-x',
        'sdfsf',
        'dsfs',
        'dsfs',
        '2026-06-17T00:00:00.000000Z'
      ),
    ],
    paginate: { count: 9, total: 9, per_page: 9, current_page: 1, last_page: 1 },
  },
};

export const aboutTeamFixture = {
  team_members: {
    data: [
      {
        id: 2,
        slug: 'member',
        name: 'محمد ابن يوسف',
        position: 'نائب رئيس قسم تطوير المنتجات',
        bio: 'نائب رئيس قسم تطوير المنتجات',
        social_links: {
          twitter: 'website.com',
          facebook: 'website.com',
          linkedin: 'website.com',
          instagram: 'website.com',
        },
        order: 1,
        is_active: true,
        photo: '',
        translation: {
          name: { ar: 'محمد ابن يوسف', en: 'Mohamed Youssef' },
          position: { ar: 'نائب رئيس قسم تطوير المنتجات', en: 'VP of Product Development' },
          bio: { ar: 'نائب رئيس قسم تطوير المنتجات', en: 'VP of Product Development' },
        },
      },
    ],
  },
};

/**
 * `GET /applications-section/applications-section` rows captured from the live
 * dashboard (QA-only). Image URLs were swapped for the downloaded live thumbnails
 * because S3 signed links expire; every text field is the captured value.
 */
export const applicationsSectionFixture = {
  applications_section: {
    data: [
  {
    "id": 9,
    "slug": {
      "value": "noon_sftp_integration",
      "label": "التكامل مع نون SFTP"
    },
    "is_active": 1,
    "title": "الربط مع نون11",
    "short_description": "ربط زبير معا برنامج حل المحاسبي",
    "description": "<h2>ربط زبير معا برنامج <span style=\"color: rgb(0, 102, 204);\">حل المحاسبي ربط</span> زبير معا برنامج حل <span style=\"color: rgb(153, 51, 255);\">المحاسبي</span></h2><p><br></p>",
    "content": "ربط زبير معا برنامج حل المحاسبي",
    "translation": {
      "title": {
        "ar": "الربط مع نون caasa",
        "en": "الربط مع نون11"
      },
      "short_description": {
        "ar": "ربط زبير معا برنامج حل المحاسبي",
        "en": "ربط زبير معا برنامج حل المحاسبي"
      },
      "description": {
        "ar": "<h2>ربط زبير معا برنامج <span style=\"color: rgb(0, 102, 204);\">حل المحاسبي ربط</span> زبير معا برنامج حل <span style=\"color: rgb(153, 51, 255);\">المحاسبي</span></h2>",
        "en": "<h2>ربط زبير معا برنامج <span style=\"color: rgb(0, 102, 204);\">حل المحاسبي ربط</span> زبير معا برنامج حل <span style=\"color: rgb(153, 51, 255);\">المحاسبي</span></h2><p><br></p>"
      },
      "content": {
        "ar": "ربط زبير معا برنامج حل المحاسبي",
        "en": "ربط زبير معا برنامج حل المحاسبي"
      }
    },
    "applications_section_image": appOneImage,
    "image": "",
    "plan": {
      "value": "free",
      "label": "مجانية"
    },
    "price": 0,
    "price_before_discount": 0,
    "tax": 0,
    "total": 0,
    "features": [
      {
        "id": 35,
        "title": "مميزات تيست 1",
        "description": "وصف مميزات تيست 1",
        "is_active": 1
      }
    ]
  },
  {
    "id": 8,
    "slug": {
      "value": "pw",
      "label": "كاشير البطاقات الرقمية"
    },
    "is_active": 1,
    "title": "new",
    "short_description": "new",
    "description": "<p>&lt;h2style=\"</p><p>font-size: clamp(20px, 2.22vw, 30px);</p><p>font-weight: 600;</p><p>color: #131313;</p><p>line-height: 1.5;</p><p>margin: 0;</p><p>\"&gt;</p><p>ربط مباشر مع</p><p>&lt;spanstyle=\"color: #243A96;\"&gt;</p><p>هيئة الزكاة والضريبة والجمارك</p><p>&lt;/span&gt;</p><p>يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.</p><p>&lt;/h2&gt;</p>",
    "content": "new",
    "translation": {
      "title": {
        "ar": "new",
        "en": "new"
      },
      "short_description": {
        "ar": "new",
        "en": "new"
      },
      "description": {
        "ar": "<p>&lt;h2style=\"</p><p>font-size: clamp(20px, 2.22vw, 30px);</p><p>font-weight: 600;</p><p>color: #131313;</p><p>line-height: 1.5;</p><p>margin: 0;</p><p>\"&gt;</p><p>ربط مباشر مع</p><p>&lt;spanstyle=\"color: #243A96;\"&gt;</p><p>هيئة الزكاة والضريبة والجمارك</p><p>&lt;/span&gt;</p><p>يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.</p><p>&lt;/h2&gt;</p>",
        "en": "<p>&lt;h2style=\"</p><p>font-size: clamp(20px, 2.22vw, 30px);</p><p>font-weight: 600;</p><p>color: #131313;</p><p>line-height: 1.5;</p><p>margin: 0;</p><p>\"&gt;</p><p>ربط مباشر مع</p><p>&lt;spanstyle=\"color: #243A96;\"&gt;</p><p>هيئة الزكاة والضريبة والجمارك</p><p>&lt;/span&gt;</p><p>يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.</p><p>&lt;/h2&gt;</p>"
      },
      "content": {
        "ar": "new",
        "en": "new"
      }
    },
    "applications_section_image": appTwoImage,
    "image": "",
    "plan": {
      "value": "free",
      "label": "مجانية"
    },
    "price": 0,
    "price_before_discount": 0,
    "tax": 0,
    "total": 0,
    "features": [
      {
        "id": 20,
        "title": "new",
        "description": "new",
        "is_active": 1
      }
    ]
  },
  {
    "id": 7,
    "slug": {
      "value": "zid_integration",
      "label": "التكامل مع زد"
    },
    "is_active": 1,
    "title": "applications",
    "short_description": "applications",
    "description": "<p>&lt;h2style=\"</p><p>font-size: clamp(20px, 2.22vw, 30px);</p><p>font-weight: 600;</p><p>color: #131313;</p><p>line-height: 1.5;</p><p>margin: 0;</p><p>\"&gt;</p><p>ربط مباشر مع</p><p>&lt;spanstyle=\"color: #243A96;\"&gt;</p><p>هيئة الزكاة والضريبة والجمارك</p><p>&lt;/span&gt;</p><p>يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.</p><p>&lt;/h2&gt;</p>",
    "content": "تسعى مؤسستنا إلى تعزيز الترابط والتكامل مع هيئة الذكاة السعودية من خلال التعاون المستمر والمباشر في جميع المجالات ذات الصلة، بما يضمن الالتزام بأعلى معايير الجودة والشفافية في إدارة العمليات والمنتجات. هذا الترابط الاستراتيجي يمنح مؤسستنا القدرة على الوصول إلى أحدث اللوائح والتوجيهات التنظيمية الخاصة بالقطاع، ما يساهم في تحسين مستوى الأداء وضمان الامتثال الكامل للمتطلبات الرسمية.\r\nمن أبرز مميزات هذا التعاون هي تعزيز الثقة والمصداقية لدى عملائنا وشركائنا، حيث يمثل الرابط مع هيئة الذكاة شهادة واضحة على التزامنا بأعلى معايير الامتياز والاعتمادية. كما يتيح لنا هذا الترابط الاستفادة من الموارد والتقنيات المتقدمة التي توفرها الهيئة، بما يسهم في رفع كفاءة العمليات، وتطوير المنتجات والخدمات، وضمان استدامة أعلى مستويات الجودة.\r\nبالإضافة إلى ذلك، يُسهم هذا التعاون في تعزيز الابتكار والمبادرات التوعوية من خلال المشاركة في البرامج التدريبية وورش العمل التي تنظمها الهيئة، الأمر الذي يمكن مؤسستنا من تقديم حلول متطورة ومواكبة لأحدث التطورات في القطاع. كما يتيح لنا متابعة المستجدات والأنظمة بشكل مستمر، ما يقلل من المخاطر التشغيلية ويعزز القدرة على اتخاذ القرارات الاستراتيجية المدروسة.\r\nإن الترابط مع هيئة الذكاة لا يمثل فقط امتثالًا للقوانين واللوائح، بل هو جزء أساسي من رؤيتنا الاستراتيجية نحو التميز والاستدامة، حيث يعكس التزامنا بتقديم خدمات ومنتجات عالية الجودة، تلبي تطلعات العملاء وتساهم في تطوير القطاع بما يتوافق مع أهداف المملكة العربية السعودية ورؤيتها المستقبلية",
    "translation": {
      "title": {
        "ar": "applications",
        "en": "applications"
      },
      "short_description": {
        "ar": "applications",
        "en": "applications"
      },
      "description": {
        "ar": "<p>&lt;h2style=\"</p><p>font-size: clamp(20px, 2.22vw, 30px);</p><p>font-weight: 600;</p><p>color: #131313;</p><p>line-height: 1.5;</p><p>margin: 0;</p><p>\"&gt;</p><p>ربط مباشر مع</p><p>&lt;spanstyle=\"color: #243A96;\"&gt;</p><p>هيئة الزكاة والضريبة والجمارك</p><p>&lt;/span&gt;</p><p>يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.</p><p>&lt;/h2&gt;</p>",
        "en": "<p>&lt;h2style=\"</p><p>font-size: clamp(20px, 2.22vw, 30px);</p><p>font-weight: 600;</p><p>color: #131313;</p><p>line-height: 1.5;</p><p>margin: 0;</p><p>\"&gt;</p><p>ربط مباشر مع</p><p>&lt;spanstyle=\"color: #243A96;\"&gt;</p><p>هيئة الزكاة والضريبة والجمارك</p><p>&lt;/span&gt;</p><p>يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.</p><p>&lt;/h2&gt;</p>"
      },
      "content": {
        "ar": "تسعى مؤسستنا إلى تعزيز الترابط والتكامل مع هيئة الذكاة السعودية من خلال التعاون المستمر والمباشر في جميع المجالات ذات الصلة، بما يضمن الالتزام بأعلى معايير الجودة والشفافية في إدارة العمليات والمنتجات. هذا الترابط الاستراتيجي يمنح مؤسستنا القدرة على الوصول إلى أحدث اللوائح والتوجيهات التنظيمية الخاصة بالقطاع، ما يساهم في تحسين مستوى الأداء وضمان الامتثال الكامل للمتطلبات الرسمية.\r\n\r\n\r\nمن أبرز مميزات هذا التعاون هي تعزيز الثقة والمصداقية لدى عملائنا وشركائنا، حيث يمثل الرابط مع هيئة الذكاة شهادة واضحة على التزامنا بأعلى معايير الامتياز والاعتمادية. كما يتيح لنا هذا الترابط الاستفادة من الموارد والتقنيات المتقدمة التي توفرها الهيئة، بما يسهم في رفع كفاءة العمليات، وتطوير المنتجات والخدمات، وضمان استدامة أعلى مستويات الجودة.\r\n\r\n\r\nبالإضافة إلى ذلك، يُسهم هذا التعاون في تعزيز الابتكار والمبادرات التوعوية من خلال المشاركة في البرامج التدريبية وورش العمل التي تنظمها الهيئة، الأمر الذي يمكن مؤسستنا من تقديم حلول متطورة ومواكبة لأحدث التطورات في القطاع. كما يتيح لنا متابعة المستجدات والأنظمة بشكل مستمر، ما يقلل من المخاطر التشغيلية ويعزز القدرة على اتخاذ القرارات الاستراتيجية المدروسة.",
        "en": "تسعى مؤسستنا إلى تعزيز الترابط والتكامل مع هيئة الذكاة السعودية من خلال التعاون المستمر والمباشر في جميع المجالات ذات الصلة، بما يضمن الالتزام بأعلى معايير الجودة والشفافية في إدارة العمليات والمنتجات. هذا الترابط الاستراتيجي يمنح مؤسستنا القدرة على الوصول إلى أحدث اللوائح والتوجيهات التنظيمية الخاصة بالقطاع، ما يساهم في تحسين مستوى الأداء وضمان الامتثال الكامل للمتطلبات الرسمية.\r\nمن أبرز مميزات هذا التعاون هي تعزيز الثقة والمصداقية لدى عملائنا وشركائنا، حيث يمثل الرابط مع هيئة الذكاة شهادة واضحة على التزامنا بأعلى معايير الامتياز والاعتمادية. كما يتيح لنا هذا الترابط الاستفادة من الموارد والتقنيات المتقدمة التي توفرها الهيئة، بما يسهم في رفع كفاءة العمليات، وتطوير المنتجات والخدمات، وضمان استدامة أعلى مستويات الجودة.\r\nبالإضافة إلى ذلك، يُسهم هذا التعاون في تعزيز الابتكار والمبادرات التوعوية من خلال المشاركة في البرامج التدريبية وورش العمل التي تنظمها الهيئة، الأمر الذي يمكن مؤسستنا من تقديم حلول متطورة ومواكبة لأحدث التطورات في القطاع. كما يتيح لنا متابعة المستجدات والأنظمة بشكل مستمر، ما يقلل من المخاطر التشغيلية ويعزز القدرة على اتخاذ القرارات الاستراتيجية المدروسة.\r\nإن الترابط مع هيئة الذكاة لا يمثل فقط امتثالًا للقوانين واللوائح، بل هو جزء أساسي من رؤيتنا الاستراتيجية نحو التميز والاستدامة، حيث يعكس التزامنا بتقديم خدمات ومنتجات عالية الجودة، تلبي تطلعات العملاء وتساهم في تطوير القطاع بما يتوافق مع أهداف المملكة العربية السعودية ورؤيتها المستقبلية"
      }
    },
    "applications_section_image": appThreeImage,
    "image": "",
    "plan": {
      "value": "free",
      "label": "مجانية"
    },
    "price": 0,
    "price_before_discount": 0,
    "tax": 0,
    "total": 0,
    "features": [
      {
        "id": 26,
        "title": "applications",
        "description": "applications",
        "is_active": 1
      },
      {
        "id": 27,
        "title": "applications",
        "description": "applications",
        "is_active": 1
      },
      {
        "id": 28,
        "title": "Features",
        "description": "Features",
        "is_active": 1
      }
    ]
  },
  {
    "id": 6,
    "slug": {
      "value": "salla_integration",
      "label": "التكامل مع سلة"
    },
    "is_active": 1,
    "title": "CXZCZXSCA",
    "short_description": "ZXCCXZXZC",
    "description": "<p>ZXCZXXZCX</p>",
    "content": "CXZCXZCXXC",
    "translation": {
      "title": {
        "ar": "CXZCXZ",
        "en": "CXZCZXSCA"
      },
      "short_description": {
        "ar": "ZXCZXZCX",
        "en": "ZXCCXZXZC"
      },
      "description": {
        "ar": "<p>CXZCXZXCZ</p>",
        "en": "<p>ZXCZXXZCX</p>"
      },
      "content": {
        "ar": "ZXCZCXZXCCX",
        "en": "CXZCXZCXXC"
      }
    },
    "applications_section_image": appFourImage,
    "image": "",
    "plan": {
      "value": "free",
      "label": "مجانية"
    },
    "price": 0,
    "price_before_discount": 0,
    "tax": 0,
    "total": 0,
    "features": [
      {
        "id": 19,
        "title": "ZCXCSzc",
        "description": "ZCXXCXZXC",
        "is_active": 1
      }
    ]
  },
  {
    "id": 4,
    "slug": {
      "value": "zatca_integration",
      "label": "التكامل مع هيئة الضريبة والزكاة"
    },
    "is_active": 1,
    "title": "الربط مع نونسي",
    "short_description": "الربط مع نونس",
    "description": "<p>&lt;h2 style=\"</p><p>&nbsp;font-size: clamp(20px, 2.22vw, 30px);</p><p>&nbsp;font-weight: 600;</p><p>&nbsp;color: #131313;</p><p>&nbsp;line-height: 1.5;</p><p>&nbsp;margin: 0;</p><p>\"&gt;</p><p>&nbsp;ربط مباشر مع&nbsp;</p><p>&nbsp;&lt;span style=\"color: #243A96;\"&gt;</p><p>&nbsp;&nbsp;هيئة الزكاة والضريبة والجمارك</p><p>&nbsp;&lt;/span&gt;</p><p>&nbsp;يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.</p><p>&lt;/h2&gt;</p>",
    "content": "تسعى مؤسستنا إلى تعزيز الترابط والتكامل مع هيئة الذكاة السعودية من خلال التعاون المستمر والمباشر في جميع المجالات ذات الصلة، بما يضمن الالتزام بأعلى معايير الجودة والشفافية في إدارة العمليات والمنتجات. هذا الترابط الاستراتيجي يمنح مؤسستنا القدرة على الوصول إلى أحدث اللوائح والتوجيهات التنظيمية الخاصة بالقطاع، ما يساهم في تحسين مستوى الأداء وضمان الامتثال الكامل للمتطلبات الرسمية.\r\n\r\nيغطي نظامنا المحاسبي جميع جوانب الأعمال المالية بشكل متكامل، بدءًا من إدارة الحسابات والفواتير والمبيعات والمشتريات، مرورًا بمتابعة المصروفات والإيرادات والرواتب، وصولًا إلى إعداد التقارير المالية الدقيقة والتحليلات الاستراتيجية. يتيح النظام للشركات تنظيم كل عملياتها المالية بسهولة وفعالية، مع ضمان دقة البيانات وسهولة الوصول إليها في أي وقت. بفضل أدواته المتقدمة، يمكن لمديري الأعمال وأصحاب الشركات اتخاذ قرارات مدروسة تستند إلى رؤية واضحة وشاملة لأداء أعمالهم، مما يعزز النمو والكفاءة ويقلل الأخطاء والتكرار. مهما كان حجم شركتك أو قطاع عملك، يوفر نظامنا بيئة محاسبية موثوقة تساعدك على إدارة كل جانب من جوانب أعمالك المالية بثقة واحترافية يغطي نظامنا المحاسبي جميع جوانب الأعمال المالية بشكل متكامل، بدءًا من إدارة الحسابات والفواتير والمبيعات والمشتريات",
    "translation": {
      "title": {
        "ar": "الربط مع نونسشي",
        "en": "الربط مع نونسي"
      },
      "short_description": {
        "ar": "الربط مع نونس",
        "en": "الربط مع نونس"
      },
      "description": {
        "ar": "<p>&lt;h2 style=\"</p><p>&nbsp;font-size: clamp(20px, 2.22vw, 30px);</p><p>&nbsp;font-weight: 600;</p><p>&nbsp;color: #131313;</p><p>&nbsp;line-height: 1.5;</p><p>&nbsp;margin: 0;</p><p>\"&gt;</p><p>&nbsp;ربط مباشر مع&nbsp;</p><p>&nbsp;&lt;span style=\"color: #243A96;\"&gt;</p><p> &nbsp;&nbsp;هيئة الزكاة والضريبة والجمارك </p><p>&nbsp;&lt;/span&gt;</p><p>&nbsp;يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.</p><p>&lt;/h2&gt;</p>",
        "en": "<p>&lt;h2 style=\"</p><p>&nbsp;font-size: clamp(20px, 2.22vw, 30px);</p><p>&nbsp;font-weight: 600;</p><p>&nbsp;color: #131313;</p><p>&nbsp;line-height: 1.5;</p><p>&nbsp;margin: 0;</p><p>\"&gt;</p><p>&nbsp;ربط مباشر مع&nbsp;</p><p>&nbsp;&lt;span style=\"color: #243A96;\"&gt;</p><p>&nbsp;&nbsp;هيئة الزكاة والضريبة والجمارك</p><p>&nbsp;&lt;/span&gt;</p><p>&nbsp;يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.</p><p>&lt;/h2&gt;</p>"
      },
      "content": {
        "ar": "تسعى مؤسستنا إلى تعزيز الترابط والتكامل مع هيئة الذكاة السعودية من خلال التعاون المستمر والمباشر في جميع المجالات ذات الصلة، بما يضمن الالتزام بأعلى معايير الجودة والشفافية في إدارة العمليات والمنتجات. هذا الترابط الاستراتيجي يمنح مؤسستنا القدرة على الوصول إلى أحدث اللوائح والتوجيهات التنظيمية الخاصة بالقطاع، ما يساهم في تحسين مستوى الأداء وضمان الامتثال الكامل للمتطلبات الرسمية.\r\n\r\nيغطي نظامنا المحاسبي جميع جوانب الأعمال المالية بشكل متكامل، بدءًا من إدارة الحسابات والفواتير والمبيعات والمشتريات، مرورًا بمتابعة المصروفات والإيرادات والرواتب، وصولًا إلى إعداد التقارير المالية الدقيقة والتحليلات الاستراتيجية. يتيح النظام للشركات تنظيم كل عملياتها المالية بسهولة وفعالية، مع ضمان دقة البيانات وسهولة الوصول إليها في أي وقت. بفضل أدواته المتقدمة، يمكن لمديري الأعمال وأصحاب الشركات اتخاذ قرارات مدروسة تستند إلى رؤية واضحة وشاملة لأداء أعمالهم، مما يعزز النمو والكفاءة ويقلل الأخطاء والتكرار. مهما كان حجم شركتك أو قطاع عملك، يوفر نظامنا بيئة محاسبية موثوقة تساعدك على إدارة كل جانب من جوانب أعمالك المالية بثقة واحترافية يغطي نظامنا المحاسبي جميع جوانب الأعمال المالية بشكل متكامل، بدءًا من إدارة الحسابات والفواتير والمبيعات والمشتريات",
        "en": "تسعى مؤسستنا إلى تعزيز الترابط والتكامل مع هيئة الذكاة السعودية من خلال التعاون المستمر والمباشر في جميع المجالات ذات الصلة، بما يضمن الالتزام بأعلى معايير الجودة والشفافية في إدارة العمليات والمنتجات. هذا الترابط الاستراتيجي يمنح مؤسستنا القدرة على الوصول إلى أحدث اللوائح والتوجيهات التنظيمية الخاصة بالقطاع، ما يساهم في تحسين مستوى الأداء وضمان الامتثال الكامل للمتطلبات الرسمية.\r\n\r\nيغطي نظامنا المحاسبي جميع جوانب الأعمال المالية بشكل متكامل، بدءًا من إدارة الحسابات والفواتير والمبيعات والمشتريات، مرورًا بمتابعة المصروفات والإيرادات والرواتب، وصولًا إلى إعداد التقارير المالية الدقيقة والتحليلات الاستراتيجية. يتيح النظام للشركات تنظيم كل عملياتها المالية بسهولة وفعالية، مع ضمان دقة البيانات وسهولة الوصول إليها في أي وقت. بفضل أدواته المتقدمة، يمكن لمديري الأعمال وأصحاب الشركات اتخاذ قرارات مدروسة تستند إلى رؤية واضحة وشاملة لأداء أعمالهم، مما يعزز النمو والكفاءة ويقلل الأخطاء والتكرار. مهما كان حجم شركتك أو قطاع عملك، يوفر نظامنا بيئة محاسبية موثوقة تساعدك على إدارة كل جانب من جوانب أعمالك المالية بثقة واحترافية يغطي نظامنا المحاسبي جميع جوانب الأعمال المالية بشكل متكامل، بدءًا من إدارة الحسابات والفواتير والمبيعات والمشتريات"
      }
    },
    "applications_section_image": appFiveImage,
    "image": "",
    "plan": {
      "value": "free",
      "label": "مجانية"
    },
    "price": 0,
    "price_before_discount": 0,
    "tax": 0,
    "total": 0,
    "features": [
      {
        "id": 21,
        "title": "سيسشيسشي",
        "description": "سشيسشيسشي",
        "is_active": 1
      },
      {
        "id": 22,
        "title": "سيسشي",
        "description": "سشيشسيشس",
        "is_active": 1
      }
    ]
  },
  {
    "id": 3,
    "slug": {
      "value": "cardnet_integration",
      "label": "التكامل مع كارد نت"
    },
    "is_active": 1,
    "title": "ربط زبير معا برنامج حل المحاسبي",
    "short_description": "حل المحاسبي",
    "description": "<p>&lt;h2style=\"</p><p> font-size: clamp(20px, 2.22vw, 30px);</p><p> font-weight: 600;</p><p> color: #131313;</p><p> line-height: 1.5;</p><p> margin: 0;</p><p>\"&gt;</p><p> ربط مباشر مع </p><p>&lt;spanstyle=\"color: #243A96;\"&gt;</p><p> هيئة الزكاة والضريبة والجمارك</p><p>&lt;/span&gt;</p><p> يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.</p><p>&lt;/h2&gt;</p>",
    "content": "ربط مباشر مع هيئة الزكاة والضريبة والجمارك يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.\r\n\r\nتسعى مؤسستنا إلى تعزيز الترابط والتكامل مع هيئة الذكاة السعودية من خلال التعاون المستمر والمباشر في جميع المجالات ذات الصلة، بما يضمن الالتزام بأعلى معايير الجودة والشفافية في إدارة العمليات والمنتجات. هذا الترابط الاستراتيجي يمنح مؤسستنا القدرة على الوصول إلى أحدث اللوائح والتوجيهات التنظيمية الخاصة بالقطاع، ما يساهم في تحسين مستوى الأداء وضمان الامتثال الكامل للمتطلبات الرسمية.",
    "translation": {
      "title": {
        "ar": "ربط زبير معا برنامج حل المحاسبي",
        "en": "ربط زبير معا برنامج حل المحاسبي"
      },
      "short_description": {
        "ar": "حل المحاسبي",
        "en": "حل المحاسبي"
      },
      "description": {
        "ar": "<p>&lt;h2style=\"</p><p> font-size: clamp(20px, 2.22vw, 30px);</p><p> font-weight: 600;</p><p> color: #131313;</p><p> line-height: 1.5;</p><p> margin: 0;</p><p>\"&gt;</p><p> ربط مباشر مع </p><p>&lt;spanstyle=\"color: #243A96;\"&gt;</p><p> هيئة الزكاة والضريبة والجمارك</p><p>&lt;/span&gt;</p><p> يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.</p><p>&lt;/h2&gt;</p>",
        "en": "<p>&lt;h2style=\"</p><p> font-size: clamp(20px, 2.22vw, 30px);</p><p> font-weight: 600;</p><p> color: #131313;</p><p> line-height: 1.5;</p><p> margin: 0;</p><p>\"&gt;</p><p> ربط مباشر مع </p><p>&lt;spanstyle=\"color: #243A96;\"&gt;</p><p> هيئة الزكاة والضريبة والجمارك</p><p>&lt;/span&gt;</p><p> يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.</p><p>&lt;/h2&gt;</p>"
      },
      "content": {
        "ar": "ربط مباشر مع هيئة الزكاة والضريبة والجمارك يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.\r\n\r\nتسعى مؤسستنا إلى تعزيز الترابط والتكامل مع هيئة الذكاة السعودية من خلال التعاون المستمر والمباشر في جميع المجالات ذات الصلة، بما يضمن الالتزام بأعلى معايير الجودة والشفافية في إدارة العمليات والمنتجات. هذا الترابط الاستراتيجي يمنح مؤسستنا القدرة على الوصول إلى أحدث اللوائح والتوجيهات التنظيمية الخاصة بالقطاع، ما يساهم في تحسين مستوى الأداء وضمان الامتثال الكامل للمتطلبات الرسمية.",
        "en": "ربط مباشر مع هيئة الزكاة والضريبة والجمارك يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.\r\n\r\nتسعى مؤسستنا إلى تعزيز الترابط والتكامل مع هيئة الذكاة السعودية من خلال التعاون المستمر والمباشر في جميع المجالات ذات الصلة، بما يضمن الالتزام بأعلى معايير الجودة والشفافية في إدارة العمليات والمنتجات. هذا الترابط الاستراتيجي يمنح مؤسستنا القدرة على الوصول إلى أحدث اللوائح والتوجيهات التنظيمية الخاصة بالقطاع، ما يساهم في تحسين مستوى الأداء وضمان الامتثال الكامل للمتطلبات الرسمية."
      }
    },
    "applications_section_image": appSixImage,
    "image": "",
    "plan": {
      "value": "free",
      "label": "مجانية"
    },
    "price": 0,
    "price_before_discount": 0,
    "tax": 0,
    "total": 0,
    "features": [
      {
        "id": 4,
        "title": "سشيشسيسشي",
        "description": "سشيشسيسشيسشي",
        "is_active": 1
      }
    ]
  }
],
    paginate: { count: 6, total: 6, per_page: 10, current_page: 1, last_page: 1 },
  },
};
export const applicationSlugsFixtureAr = {
  applications: {
    noon_sftp_integration: 'التكامل مع نون SFTP',
    pw: 'كاشير البطاقات الرقمية',
    zid_integration: 'التكامل مع زد',
    salla_integration: 'التكامل مع سلة',
    zatca_integration: 'التكامل مع هيئة الضريبة والزكاة',
    cardnet_integration: 'التكامل مع كارد نت',
  },
};

export const applicationSlugsFixtureEn = {
  applications: {
    noon_sftp_integration: 'Noon Sftp Integration',
    pw: 'Digital Product Cashier',
    zid_integration: 'Zid Integration',
    salla_integration: 'Salla Integration',
    zatca_integration: 'Zatca Integrations',
    cardnet_integration: 'Cardnet Integration',
  },
};

export const applicationPlansFixtureAr = {
  plans: { free: 'مجانية', basic: 'أساسية', premium: 'مميزة' },
};

export const applicationPlansFixtureEn = {
  plans: { free: 'Free', basic: 'Basic', premium: 'Premium' },
};

export const devicesSectionFixture = {
  devices: {
    data: [
      {
        "id": 20,
        "slug": "الربط مع نونسشي",
        "is_active": 1,
        "title": "الربط مع نون '''''",
        "label": "الربط مع نون '''''",
        "short_description": {
          "ar": "ربط زبير معا برنامج حل المحاسبي",
          "en": "ربط زبير معا برنامج حل المحاسبي"
        },
        "content": {
          "ar": "ربط زبير معا برنامج حل المحاسبي ربط زبير معا برنامج حل المحاسبي",
          "en": "ربط زبير معا برنامج حل المحاسبي ربط زبير معا برنامج حل المحاسبي"
        },
        "translation": {
          "title": {
            "ar": "الربط مع نون '''''",
            "en": "الربط مع نونسشي"
          },
          "description": {
            "ar": "<h2>ربط زبير معا برنامج <span style=\"color: rgb(0, 102, 204);\">حل المحاسبي ربط</span> زبير معا برنامج حل <span style=\"color: rgb(153, 51, 255);\">المحاسبي</span></h2><p><br></p>",
            "en": "<h2>ربط زبير معا برنامج <span style=\"color: rgb(0, 102, 204);\">حل المحاسبي ربط</span> زبير معا برنامج حل <span style=\"color: rgb(153, 51, 255);\">المحاسبي</span></h2><p><br></p>"
          },
          "label": {
            "ar": "الربط مع نون '''''",
            "en": "الربط مع نونسشي"
          }
        },
        "device_image": deviceOneImage,
        "image": ""
      },
      {
        "id": 9,
        "slug": "new-new",
        "is_active": 1,
        "title": "new-new",
        "label": "new-new",
        "short_description": {
          "ar": "wasf",
          "en": "wasf"
        },
        "content": {
          "ar": "wasf",
          "en": "wasf"
        },
        "translation": {
          "title": {
            "ar": "new-new",
            "en": "new-new"
          },
          "description": {
            "ar": "<p>&lt;h2style=\"</p><p>font-size: clamp(20px, 2.22vw, 30px);</p><p>font-weight: 600;</p><p>color: #131313;</p><p>line-height: 1.5;</p><p>margin: 0;</p><p>\"&gt;</p><p>ربط مباشر مع</p><p>&lt;spanstyle=\"color: #243A96;\"&gt;</p><p>   هيئة الزكاة والضريبة والجمارك </p><p>&lt;/span&gt;</p><p>يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.</p><p>&lt;/h2&gt;</p>",
            "en": "<p>&lt;h2style=\"</p><p>font-size: clamp(20px, 2.22vw, 30px);</p><p>font-weight: 600;</p><p>color: #131313;</p><p>line-height: 1.5;</p><p>margin: 0;</p><p>\"&gt;</p><p>ربط مباشر مع</p><p>&lt;spanstyle=\"color: #243A96;\"&gt;</p><p>هيئة الزكاة والضريبة والجمارك</p><p>&lt;/span&gt;</p><p>يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.</p><p>&lt;/h2&gt;</p>"
          },
          "label": {
            "ar": "new-new",
            "en": "new-new"
          }
        },
        "device_image": deviceTwoImage,
        "image": ""
      },
      {
        "id": 8,
        "slug": "نيووو",
        "is_active": 1,
        "title": "نيووو",
        "label": "نيووو",
        "short_description": {
          "ar": "نيووو",
          "en": "نيووو"
        },
        "content": {
          "ar": "نيووو",
          "en": "نيووونيووو"
        },
        "translation": {
          "title": {
            "ar": "نيووو",
            "en": "نيووو"
          },
          "description": {
            "ar": "<p>نيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووو</p>",
            "en": "<p>نيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووونيووو</p>"
          },
          "label": {
            "ar": "نيووو",
            "en": "نيووونيووو"
          }
        },
        "device_image": deviceThreeImage,
        "image": ""
      },
      {
        "id": 7,
        "slug": "جديد",
        "is_active": 1,
        "title": "جديد",
        "label": "جديدجديد",
        "short_description": {
          "ar": "جديد",
          "en": "جديدجديد"
        },
        "content": {
          "ar": "جديد",
          "en": "جديد"
        },
        "translation": {
          "title": {
            "ar": "جديد",
            "en": "جديد"
          },
          "description": {
            "ar": "<p>جديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديد</p>",
            "en": "<p>جديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديدجديد</p>"
          },
          "label": {
            "ar": "جديدجديد",
            "en": "جديدجديد"
          }
        },
        "device_image": deviceFourImage,
        "image": ""
      },
      {
        "id": 6,
        "slug": "ghaz",
        "is_active": 1,
        "title": "ghaz",
        "label": "ghaz",
        "short_description": {
          "ar": "ghaz",
          "en": "ghaz"
        },
        "content": {
          "ar": "ghaz",
          "en": "ghaz"
        },
        "translation": {
          "title": {
            "ar": "ghaz",
            "en": "ghaz"
          },
          "description": {
            "ar": "<p><span style=\"background-color: rgb(255, 255, 255); color: rgb(10, 27, 39);\">Reporters called the scene “a disaster area,” and I think that was an accurate </span><strong style=\"background-color: rgb(255, 255, 255); color: rgb(10, 27, 39);\"><em>description</em></strong><span style=\"background-color: rgb(255, 255, 255); color: rgb(10, 27, 39);\">.</span></p><p>I applied for the position after reading the job <strong style=\"background-color: rgb(255, 255, 255); color: rgb(10, 27, 39);\"><em>description</em></strong><span style=\"background-color: rgb(255, 255, 255); color: rgb(10, 27, 39);\">.</span></p><p>a writer with a gift of <strong style=\"background-color: rgb(255, 255, 255); color: rgb(10, 27, 39);\"><em>description</em></strong></p><p><br></p>",
            "en": "<p><span style=\"background-color: rgb(255, 255, 255); color: rgb(10, 27, 39);\">Reporters called the scene “a disaster area,” and I think that was an accurate </span><strong style=\"background-color: rgb(255, 255, 255); color: rgb(10, 27, 39);\"><em>description</em></strong><span style=\"background-color: rgb(255, 255, 255); color: rgb(10, 27, 39);\">.</span></p><p>I applied for the position after reading the job <strong style=\"background-color: rgb(255, 255, 255); color: rgb(10, 27, 39);\"><em>description</em></strong><span style=\"background-color: rgb(255, 255, 255); color: rgb(10, 27, 39);\">.</span></p><p>a writer with a gift of <strong style=\"background-color: rgb(255, 255, 255); color: rgb(10, 27, 39);\"><em>description</em></strong></p><p><br></p>"
          },
          "label": {
            "ar": "ghaz",
            "en": "ghaz"
          }
        },
        "device_image": deviceFiveImage,
        "image": ""
      },
      {
        "id": 2,
        "slug": "sdasdsadas",
        "is_active": 1,
        "title": "asdasds",
        "label": "asdasds",
        "short_description": {
          "ar": "asdas dsasdasds",
          "en": "asdasd sasdasds"
        },
        "content": {
          "ar": "تسعى مؤسستنا إلى تعزيز الترابط والتكامل مع هيئة الذكاة السعودية من خلال التعاون المستمر والمباشر في جميع المجالات ذات الصلة، بما يضمن الالتزام بأعلى معايير الجودة والشفافية في إدارة العمليات والمنتجات. هذا الترابط الاستراتيجي يمنح مؤسستنا القدرة على الوصول إلى أحدث اللوائح والتوجيهات التنظيمية الخاصة بالقطاع، ما يساهم في تحسين مستوى الأداء وضمان الامتثال الكامل للمتطلبات الرسمية.",
          "en": "تسعى مؤسستنا إلى تعزيز الترابط والتكامل مع هيئة الذكاة السعودية من خلال التعاون المستمر والمباشر في جميع المجالات ذات الصلة، بما يضمن الالتزام بأعلى معايير الجودة والشفافية في إدارة العمليات والمنتجات. هذا الترابط الاستراتيجي يمنح مؤسستنا القدرة على الوصول إلى أحدث اللوائح والتوجيهات التنظيمية الخاصة بالقطاع، ما يساهم في تحسين مستوى الأداء وضمان الامتثال الكامل للمتطلبات الرسمية."
        },
        "translation": {
          "title": {
            "ar": "asdasds",
            "en": "sdasdsadas"
          },
          "description": {
            "ar": "<p>&lt;h2style=\"</p><p>font-size: clamp(20px, 2.22vw, 30px);</p><p>font-weight: 600;</p><p>color: #131313;</p><p>line-height: 1.5;</p><p>margin: 0;</p><p>\"&gt;</p><p>ربط مباشر مع</p><p>&lt;spanstyle=\"color: #243A96;\"&gt;</p><p>هيئة الزكاة والضريبة والجمارك</p><p>&lt;/span&gt;</p><p>يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.</p><p>&lt;/h2&gt;</p>",
            "en": "<p>&lt;h2style=\"</p><p>font-size: clamp(20px, 2.22vw, 30px);</p><p>font-weight: 600;</p><p>color: #131313;</p><p>line-height: 1.5;</p><p>margin: 0;</p><p>\"&gt;</p><p>ربط مباشر مع</p><p>&lt;spanstyle=\"color: #243A96;\"&gt;</p><p>هيئة الزكاة والضريبة والجمارك</p><p>&lt;/span&gt;</p><p>يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.</p><p>&lt;/h2&gt;</p>"
          },
          "label": {
            "ar": "asdasds",
            "en": "asdasds"
          }
        },
        "device_image": deviceSixImage,
        "image": ""
      }
    ],
    paginate: {
      "count": 6,
      "total": 6,
      "per_page": 10,
      "current_page": 1,
      "last_page": 1
    },
  },
};

/** `GET /package/packages` page 1 captured from the live dashboard (QA only). */
export const packagesFixture = {
  "packages": {
    "data": [
      {
        "id": 76,
        "slug": "0tre",
        "title": "ytt",
        "price": 200,
        "price_before_discount": null,
        "period": "year",
        "is_active": true,
        "order": 1,
        "is_recommended": false,
        "is_premium": true,
        "is_business": false,
        "is_free_trial": "1",
        "translation": {
          "title": {
            "ar": "ytt",
            "en": "yuu"
          },
          "description": {
            "ar": "ytt",
            "en": "ttt"
          },
          "business_description": null
        },
        "description": "ytt",
        "business_description": "",
        "package_items": [
          {
            "id": 367,
            "slug": "email-sales-invoice",
            "title": "لا",
            "limit": null,
            "translation": {
              "title": {
                "ar": "لا",
                "en": "تال"
              }
            }
          },
          {
            "id": 360,
            "slug": "unlimited_sales_invoices",
            "title": "bvg",
            "limit": null,
            "translation": {
              "title": {
                "ar": "bvg",
                "en": "khj"
              }
            }
          },
          {
            "id": 356,
            "slug": "pos-management",
            "title": "fgh",
            "limit": null,
            "translation": {
              "title": {
                "ar": "fgh",
                "en": "hf"
              }
            }
          },
          {
            "id": 345,
            "slug": "user-management",
            "title": "hj",
            "limit": 10,
            "translation": {
              "title": {
                "ar": "hj",
                "en": "jghj"
              }
            }
          },
          {
            "id": 344,
            "slug": "user-permissions-management",
            "title": "vcg",
            "limit": null,
            "translation": {
              "title": {
                "ar": "vcg",
                "en": "vbcf"
              }
            }
          }
        ]
      },
      {
        "id": 113,
        "slug": "super-action",
        "title": "Super Action",
        "price": 300,
        "price_before_discount": 300,
        "period": "year",
        "is_active": true,
        "order": 2,
        "is_recommended": false,
        "is_premium": false,
        "is_business": false,
        "is_free_trial": "1",
        "translation": {
          "title": {
            "ar": "Super Action",
            "en": "Super Action"
          },
          "description": {
            "ar": "Super Action",
            "en": "Super Action"
          },
          "business_description": null
        },
        "description": "Super Action",
        "business_description": "",
        "package_items": [
          {
            "id": 378,
            "slug": "warehouse-management",
            "title": "لب",
            "limit": 10,
            "translation": {
              "title": {
                "ar": "لب",
                "en": "بل"
              }
            }
          },
          {
            "id": 377,
            "slug": "unlimited_customer_management",
            "title": "لالا",
            "limit": null,
            "translation": {
              "title": {
                "ar": "لالا",
                "en": "لاا"
              }
            }
          },
          {
            "id": 376,
            "slug": "unlimited_sales_invoices",
            "title": "نت",
            "limit": null,
            "translation": {
              "title": {
                "ar": "نت",
                "en": "ننة"
              }
            }
          },
          {
            "id": 375,
            "slug": "account_tree",
            "title": "mklm",
            "limit": null,
            "translation": {
              "title": {
                "ar": "mklm",
                "en": "m,"
              }
            }
          },
          {
            "id": 374,
            "slug": "pos-management",
            "title": "gb",
            "limit": null,
            "translation": {
              "title": {
                "ar": "gb",
                "en": "hg"
              }
            }
          },
          {
            "id": 372,
            "slug": "unlimited_product_management",
            "title": "hg",
            "limit": null,
            "translation": {
              "title": {
                "ar": "hg",
                "en": "fg"
              }
            }
          },
          {
            "id": 371,
            "slug": "inventory-reports",
            "title": "hg",
            "limit": null,
            "translation": {
              "title": {
                "ar": "hg",
                "en": "ghh"
              }
            }
          },
          {
            "id": 370,
            "slug": "sales-reports",
            "title": "تقارير المبيعات",
            "limit": null,
            "translation": {
              "title": {
                "ar": "تقارير المبيعات",
                "en": "Sales Reports"
              }
            }
          }
        ]
      },
      {
        "id": 107,
        "slug": "oreder test none",
        "title": "oreder test none",
        "price": 100,
        "price_before_discount": null,
        "period": "year",
        "is_active": false,
        "order": 3,
        "is_recommended": false,
        "is_premium": false,
        "is_business": false,
        "is_free_trial": "1",
        "translation": {
          "title": {
            "ar": "oreder test none",
            "en": "oreder test none"
          },
          "description": {
            "ar": "oreder test none",
            "en": "oreder test none"
          },
          "business_description": null
        },
        "description": "oreder test none",
        "business_description": "",
        "package_items": [
          {
            "id": 332,
            "slug": "account_tree",
            "title": "oreder test none",
            "limit": null,
            "translation": {
              "title": {
                "ar": "oreder test none",
                "en": "oreder test none"
              }
            }
          }
        ]
      },
      {
        "id": 103,
        "slug": "oreder test 3",
        "title": "oreder test 3",
        "price": 100,
        "price_before_discount": null,
        "period": "year",
        "is_active": true,
        "order": 4,
        "is_recommended": false,
        "is_premium": false,
        "is_business": false,
        "is_free_trial": "1",
        "translation": {
          "title": {
            "ar": "oreder test 3",
            "en": "oreder test 3"
          },
          "description": {
            "ar": "oreder test 3",
            "en": "oreder test 3"
          },
          "business_description": null
        },
        "description": "oreder test 3",
        "business_description": "",
        "package_items": [
          {
            "id": 328,
            "slug": "supplier-reports",
            "title": "oreder test 3",
            "limit": null,
            "translation": {
              "title": {
                "ar": "oreder test 3",
                "en": "oreder test 3"
              }
            }
          }
        ]
      },
      {
        "id": 3,
        "slug": "teeeeiest",
        "title": "utest",
        "price": 69,
        "price_before_discount": 70,
        "period": "month",
        "is_active": true,
        "order": 5,
        "is_recommended": false,
        "is_premium": false,
        "is_business": false,
        "is_free_trial": "1",
        "translation": {
          "title": {
            "ar": "utest",
            "en": "sdvdsv"
          },
          "description": {
            "ar": "test",
            "en": "dsfsd"
          },
          "business_description": null
        },
        "description": "test",
        "business_description": "",
        "package_items": [
          {
            "id": 209,
            "slug": "cost-center-profitability-tracking",
            "title": "testi",
            "limit": null,
            "translation": {
              "title": {
                "ar": "testi",
                "en": "itest"
              }
            }
          }
        ]
      },
      {
        "id": 104,
        "slug": "oreder test 4",
        "title": "oreder test 4",
        "price": 100,
        "price_before_discount": null,
        "period": "year",
        "is_active": true,
        "order": 6,
        "is_recommended": false,
        "is_premium": false,
        "is_business": false,
        "is_free_trial": "1",
        "translation": {
          "title": {
            "ar": "oreder test 4",
            "en": "oreder test 4"
          },
          "description": {
            "ar": "oreder test 4",
            "en": "oreder test 4"
          },
          "business_description": null
        },
        "description": "oreder test 4",
        "business_description": "",
        "package_items": [
          {
            "id": 329,
            "slug": "pos-management",
            "title": "oreder test 4",
            "limit": null,
            "translation": {
              "title": {
                "ar": "oreder test 4",
                "en": "oreder test 4"
              }
            }
          }
        ]
      },
      {
        "id": 101,
        "slug": "oreder test 1",
        "title": "oreder test 1",
        "price": 100,
        "price_before_discount": null,
        "period": "year",
        "is_active": true,
        "order": 7,
        "is_recommended": false,
        "is_premium": false,
        "is_business": false,
        "is_free_trial": "1",
        "translation": {
          "title": {
            "ar": "oreder test 1",
            "en": "oreder test 1"
          },
          "description": {
            "ar": "oreder test 1",
            "en": "oreder test 1"
          },
          "business_description": null
        },
        "description": "oreder test 1",
        "business_description": "",
        "package_items": [
          {
            "id": 326,
            "slug": "pos-management",
            "title": "oreder test 1",
            "limit": null,
            "translation": {
              "title": {
                "ar": "oreder test 1",
                "en": "oreder test 1"
              }
            }
          }
        ]
      },
      {
        "id": 105,
        "slug": "oreder test 5",
        "title": "oreder test 5",
        "price": 100,
        "price_before_discount": 100,
        "period": "year",
        "is_active": true,
        "order": 8,
        "is_recommended": false,
        "is_premium": false,
        "is_business": false,
        "is_free_trial": "1",
        "translation": {
          "title": {
            "ar": "oreder test 5",
            "en": "oreder test 5"
          },
          "description": {
            "ar": "oreder test 5",
            "en": "oreder test 5"
          },
          "business_description": null
        },
        "description": "oreder test 5",
        "business_description": "",
        "package_items": [
          {
            "id": 330,
            "slug": "account_tree",
            "title": "oreder test 5",
            "limit": null,
            "translation": {
              "title": {
                "ar": "oreder test 5",
                "en": "oreder test 5"
              }
            }
          }
        ]
      },
      {
        "id": 106,
        "slug": "oreder test 6",
        "title": "oreder test 6",
        "price": 100,
        "price_before_discount": 100,
        "period": "year",
        "is_active": true,
        "order": 9,
        "is_recommended": false,
        "is_premium": false,
        "is_business": false,
        "is_free_trial": "1",
        "translation": {
          "title": {
            "ar": "oreder test 6",
            "en": "oreder test 6"
          },
          "description": {
            "ar": "oreder test 6",
            "en": "oreder test 6"
          },
          "business_description": null
        },
        "description": "oreder test 6",
        "business_description": "",
        "package_items": [
          {
            "id": 331,
            "slug": "account_tree",
            "title": "oreder test 6",
            "limit": null,
            "translation": {
              "title": {
                "ar": "oreder test 6",
                "en": "oreder test 6"
              }
            }
          }
        ]
      },
      {
        "id": 110,
        "slug": "test final",
        "title": "test final",
        "price": 100,
        "price_before_discount": 100,
        "period": "year",
        "is_active": true,
        "order": 10,
        "is_recommended": false,
        "is_premium": false,
        "is_business": false,
        "is_free_trial": "1",
        "translation": {
          "title": {
            "ar": "test final",
            "en": "test final"
          },
          "description": {
            "ar": "test final",
            "en": "test final"
          },
          "business_description": null
        },
        "description": "test final",
        "business_description": "",
        "package_items": [
          {
            "id": 335,
            "slug": "supplier-reports",
            "title": "test final",
            "limit": null,
            "translation": {
              "title": {
                "ar": "test final",
                "en": "test final"
              }
            }
          }
        ]
      }
    ],
    "paginate": {
      "count": 10,
      "total": 66,
      "per_page": 10,
      "current_page": 1,
      "last_page": 7
    }
  }
} as { packages: { data: Array<Record<string, unknown>>; paginate: Record<string, number> } };

/**
 * `GET /area-of-work/area_of_works` page 1 captured from the live dashboard
 * (QA only). Every text field is the captured value; S3 image links were
 * replaced with local thumbnails so previews render without network access.
 */
export const areasOfWorkFixture = {
  area_of_works: {
    data: [
      {
        slug: 'apps',
        title: 'العنوان',
        description:
          '<h2>ربط زبير معا برنامج <span style="color: rgb(0, 102, 204);">حل المحاسبي ربط</span> زبير معا برنامج حل <span style="color: rgb(153, 51, 255);">المحاسبي</span></h2><p><br></p>',
        short_description: 'العنوان العنوان',
        content: 'ربط زبير معا برنامج حل المحاسبي',
        order: 1,
        is_active: true,
        image: '',
        images: [templateOneImage, appOneImage],
        translation: {
          title: { ar: 'العنوان الحالي', en: 'العنوان' },
          description: {
            ar: '<h2>ربط زبير معا برنامج <span style="color: rgb(0, 102, 204);">حل المحاسبي ربط</span> زبير معا برنامج حل <span style="color: rgb(153, 51, 255);">المحاسبي</span></h2><p><br></p>',
            en: '<h2>ربط زبير معا برنامج <span style="color: rgb(0, 102, 204);">حل المحاسبي ربط</span> زبير معا برنامج حل <span style="color: rgb(153, 51, 255);">المحاسبي</span></h2><p><br></p>',
          },
          content: {
            ar: 'ربط زبير معا برنامج حل المحاسبي',
            en: 'ربط زبير معا برنامج حل المحاسبي',
          },
          short_description: { ar: 'العنوان العنوان', en: 'العنوان العنوان' },
        },
        created_at: '2026-10-11T22:20:22.000000Z',
      },
      {
        slug: 'emad',
        title: 'emad',
        description: '<p>emad</p>',
        short_description: 'emad',
        content: 'emad',
        order: 1,
        is_active: true,
        image: '',
        images: [appTwoImage],
        translation: {
          title: { ar: 'العماد', en: 'emad' },
          description: { ar: '<p>العماد</p>', en: '<p>emad</p>' },
          content: { ar: 'العماد', en: 'emad' },
          short_description: { ar: 'العماد', en: 'emad' },
        },
        created_at: '2026-07-20T15:27:14.000000Z',
      },
      {
        slug: 'ssssd',
        title: 'test',
        description: '<p>test</p>',
        short_description: 'test',
        content: 'test',
        order: 1,
        is_active: true,
        image: '',
        images: [appThreeImage],
        translation: {
          title: { ar: 'test', en: 'test' },
          description: { ar: '<p>test</p>', en: '<p>test</p>' },
          content: { ar: 'test', en: 'test' },
          short_description: { ar: 'test', en: 'test' },
        },
        created_at: '2026-06-23T00:50:13.000000Z',
      },
      {
        slug: 'sadasdas',
        title: 'asdasd',
        description: '<p>asdasd</p>',
        short_description: 'aasdasd',
        content: 'dasdasdasd',
        order: 1,
        is_active: true,
        image: '',
        images: [],
        translation: {
          title: { ar: 'asdasd', en: 'asdasd' },
          description: { ar: '<p>asdas</p>', en: '<p>asdasd</p>' },
          content: { ar: 'asdasdas', en: 'dasdasdasd' },
          short_description: { ar: 'dasdasd', en: 'aasdasd' },
        },
        created_at: '2026-06-17T14:57:44.000000Z',
      },
      {
        slug: 'gfhftgh',
        title: 'fghfh',
        description: '<p>hggfhf</p>',
        short_description: 'fghgfh',
        content: 'ghfhg',
        order: 1,
        is_active: true,
        image: '',
        images: [],
        translation: {
          title: { ar: 'ghfh', en: 'fghfh' },
          description: { ar: '<p>hgfghf</p>', en: '<p>hggfhf</p>' },
          content: { ar: 'hfghf', en: 'ghfhg' },
          short_description: { ar: 'fhghfh', en: 'fghgfh' },
        },
        created_at: '2026-06-17T09:10:11.000000Z',
      },
      {
        slug: 'hfgfgh',
        title: 'ghgf',
        description: '<p>fghfh اتانت</p>',
        short_description: 'fghfghf',
        content: 'fghfg',
        order: 1,
        is_active: true,
        image: '',
        images: [],
        translation: {
          title: { ar: 'fghfgh', en: 'ghgf' },
          description: { ar: '<p>بلاباب</p>', en: '<p>fghfh اتانت</p>' },
          content: { ar: 'fghfg', en: 'fghfg' },
          short_description: { ar: 'fghfg', en: 'fghfghf' },
        },
        created_at: '2026-06-17T09:09:41.000000Z',
      },
      {
        slug: 'hgffgh',
        title: 'fghfghf',
        description: '<p>fghfhf</p>',
        short_description: 'fhfh',
        content: 'fhghfhf',
        order: 1,
        is_active: true,
        image: '',
        images: [],
        translation: {
          title: { ar: 'fghfh', en: 'fghfghf' },
          description: { ar: '<p>fhfhfgh</p>', en: '<p>fghfhf</p>' },
          content: { ar: 'fhghfh', en: 'fhghfhf' },
          short_description: { ar: 'fhgfghf', en: 'fhfh' },
        },
        created_at: '2026-06-17T09:08:55.000000Z',
      },
      {
        slug: 'rabeq',
        title: 'anwnwn',
        description: '<p>anwnwn</p>',
        short_description: 'anwnwn',
        content: 'anwnwn',
        order: 1,
        is_active: true,
        image: '',
        images: [appFourImage],
        translation: {
          title: { ar: 'anwnwn', en: 'anwnwn' },
          description: { ar: '<p>anwnwn</p>', en: '<p>anwnwn</p>' },
          content: { ar: 'anwnwn', en: 'anwnwn' },
          short_description: { ar: 'anwnwn', en: 'anwnwn' },
        },
        created_at: '2026-06-15T07:47:29.000000Z',
      },
    ],
    paginate: { count: 8, total: 8, per_page: 9, current_page: 1, last_page: 1 },
  },
};

/** `GET /package/feature-slugs` captured from the live add-package autocomplete (QA only). */
export const packageFeatureSlugsFixture = {
  "data": [
    {
      "name": "تقارير المبيعات",
      "slug": "sales-reports",
      "has_limit_options": false,
      "mobile_restricted": true
    },
    {
      "name": "تقارير المشتريات",
      "slug": "purchase-reports",
      "has_limit_options": false,
      "mobile_restricted": true
    },
    {
      "name": "تقارير العملاء",
      "slug": "customer-reports",
      "has_limit_options": false,
      "mobile_restricted": false
    },
    {
      "name": "تقارير الموردين",
      "slug": "supplier-reports",
      "has_limit_options": false,
      "mobile_restricted": false
    },
    {
      "name": "إدارة نقاط البيع",
      "slug": "pos-management",
      "has_limit_options": false,
      "mobile_restricted": true
    },
    {
      "name": "إدارة المستخدمين",
      "slug": "user-management",
      "has_limit_options": true,
      "mobile_restricted": true
    },
    {
      "name": "إدارة مراكز التكلفة",
      "slug": "cost-center-management",
      "has_limit_options": true,
      "mobile_restricted": true
    },
    {
      "name": "الدليل المحاسبي",
      "slug": "account_tree",
      "has_limit_options": false,
      "mobile_restricted": false
    },
    {
      "name": "القيود المحاسبية",
      "slug": "manual_accounting_entries",
      "has_limit_options": false,
      "mobile_restricted": false
    },
    {
      "name": "فواتير المبيعات غير المحدودة",
      "slug": "unlimited_sales_invoices",
      "has_limit_options": false,
      "mobile_restricted": false
    },
    {
      "name": "إدارة العملاء غير المحدودة",
      "slug": "unlimited_customer_management",
      "has_limit_options": false,
      "mobile_restricted": false
    },
    {
      "name": "إدارة المنتجات غير المحدودة",
      "slug": "unlimited_product_management",
      "has_limit_options": false,
      "mobile_restricted": false
    },
    {
      "name": "فواتير المشتريات غير المحدودة",
      "slug": "unlimited_purchase_invoices",
      "has_limit_options": false,
      "mobile_restricted": false
    },
    {
      "name": "إدارة الموردين غير المحدودة",
      "slug": "unlimited_supplier_management",
      "has_limit_options": false,
      "mobile_restricted": false
    },
    {
      "name": "إدارة أذونات المستخدمين",
      "slug": "user-permissions-management",
      "has_limit_options": false,
      "mobile_restricted": false
    },
    {
      "name": "متجر التطبيقات",
      "slug": "app-store",
      "has_limit_options": false,
      "mobile_restricted": false
    },
    {
      "name": "تكامل المرحلة الثانية مع الزكاة",
      "slug": "phase-two-integration-zatca",
      "has_limit_options": false,
      "mobile_restricted": false
    },
    {
      "name": "تقارير مراكز التكلفة",
      "slug": "cost-center-reports",
      "has_limit_options": false,
      "mobile_restricted": true
    },
    {
      "name": "تقارير المخازن",
      "slug": "inventory-reports",
      "has_limit_options": false,
      "mobile_restricted": true
    },
    {
      "name": "تقارير المنتجات",
      "slug": "product-reports",
      "has_limit_options": false,
      "mobile_restricted": true
    },
    {
      "name": "تقارير الضرائب",
      "slug": "tax-reports",
      "has_limit_options": false,
      "mobile_restricted": false
    },
    {
      "name": "تحويلات المخزون غير المحدودة",
      "slug": "unlimited-inventory-transfers",
      "has_limit_options": false,
      "mobile_restricted": false
    },
    {
      "name": "إدارة المستودعات",
      "slug": "warehouse-management",
      "has_limit_options": true,
      "mobile_restricted": true
    },
    {
      "name": "تتبع ربحية مراكز التكلفة",
      "slug": "cost-center-profitability-tracking",
      "has_limit_options": false,
      "mobile_restricted": false
    },
    {
      "name": "الدعم الفني على مدار الساعة",
      "slug": "technical-support-24-7",
      "has_limit_options": false,
      "mobile_restricted": false
    },
    {
      "name": "الاستشارات المحاسبية",
      "slug": "accounting-consultation",
      "has_limit_options": false,
      "mobile_restricted": false
    },
    {
      "name": "إدارة عروض الأسعار",
      "slug": "quotations-management",
      "has_limit_options": false,
      "mobile_restricted": false
    },
    {
      "name": "أوامر الشراء",
      "slug": "purchase-orders",
      "has_limit_options": false,
      "mobile_restricted": false
    },
    {
      "name": "تقارير ديون العملاء",
      "slug": "customer-debt-reports",
      "has_limit_options": false,
      "mobile_restricted": true
    },
    {
      "name": "تقارير القوائم المالية",
      "slug": "financial-list-reports",
      "has_limit_options": false,
      "mobile_restricted": false
    },
    {
      "name": "تقارير الحسابات",
      "slug": "accounts-reports",
      "has_limit_options": false,
      "mobile_restricted": false
    },
    {
      "name": "إرسال فواتير المبيعات عبر واتساب",
      "slug": "whatsapp-sales-invoice",
      "has_limit_options": false,
      "mobile_restricted": true
    },
    {
      "name": "إرسال فواتير المبيعات عبر البريد الإلكتروني",
      "slug": "email-sales-invoice",
      "has_limit_options": false,
      "mobile_restricted": true
    },
    {
      "name": "إدارة التصنيع",
      "slug": "manufacturing-management",
      "has_limit_options": false,
      "mobile_restricted": false
    },
    {
      "name": "تسوية الكاشير",
      "slug": "cashier-reconciliation",
      "has_limit_options": false,
      "mobile_restricted": true
    }
  ]
};

export const faqsFixture = {
  faqs: {
    data: [
      {
        id: 7,
        question: { ar: 'كيف أبدأ استخدام النظام؟', en: 'How do I start using the system?' },
        answer: { ar: 'يمكنك التسجيل خلال دقائق واختيار الباقة المناسبة.', en: 'You can sign up in minutes and choose the right plan.' },
        order: 1,
        is_active: true,
        created_at: '2026-10-01T10:00:00.000000Z',
        updated_at: '2026-10-05T12:00:00.000000Z',
      },
      {
        id: 6,
        question: { ar: 'هل يدعم النظام الفوترة الإلكترونية؟', en: 'Does the system support e-invoicing?' },
        answer: { ar: 'نعم، يدعم الفوترة الإلكترونية والربط مع هيئة الزكاة.', en: 'Yes, it supports ZATCA e-invoicing integration.' },
        order: 2,
        is_active: true,
        created_at: '2026-09-20T09:30:00.000000Z',
        updated_at: '2026-09-20T09:30:00.000000Z',
      },
      {
        id: 5,
        question: { ar: 'هل تتوفر باقة تجريبية مجانية؟', en: 'Is a free trial plan available?' },
        answer: { ar: 'نعم، تتوفر فترة تجريبية مجانية لمدة 14 يومًا.', en: 'Yes, a 14-day free trial is available.' },
        order: 3,
        is_active: false,
        created_at: '2026-09-10T08:00:00.000000Z',
        updated_at: '2026-09-12T08:00:00.000000Z',
      },
    ],
    paginate: {
      count: 3,
      total: 3,
      per_page: 10,
      current_page: 1,
      last_page: 1,
    },
  },
};

export const blogCategoriesFixture = {
  blog_category: {
  "data": [
    {
      "id": 1,
      "name": "asdsad",
      "translation": {
        "name": {
          "ar": "sdsadas",
          "en": "asdsad"
        }
      }
    },
    {
      "id": 8,
      "name": "ش",
      "translation": {
        "name": {
          "ar": "ببيا",
          "en": "ش"
        }
      }
    }
  ],
  "paginate": {
    "count": 2,
    "total": 2,
    "per_page": 10,
    "next_page_url": "",
    "prev_page_url": "",
    "current_page": 1,
    "last_page": 1,
    "first_item": 1,
    "has_pages": false,
    "has_more_pages": false,
    "last_item": 2,
    "first_page_url": "https://api-dev.7lerp.com/central/api/blog-category/blog-categories?page=1",
    "from": 1,
    "last_page_url": "https://api-dev.7lerp.com/central/api/blog-category/blog-categories?page=1",
    "links": [
      {
        "url": null,
        "label": "&laquo; Previous",
        "active": false
      },
      {
        "url": "https://api-dev.7lerp.com/central/api/blog-category/blog-categories?page=1",
        "label": "1",
        "active": true
      },
      {
        "url": null,
        "label": "Next &raquo;",
        "active": false
      }
    ],
    "path": "https://api-dev.7lerp.com/central/api/blog-category/blog-categories",
    "to": 2
  }
},
};

export const blogsFixture = {
  blogs: {
  "data": [
    {
      "slug": "shsyshsy",
      "title": "شسيشسي",
      "short_description": "سشيش",
      "description": "<p>سي</p>",
      "content": "سي",
      "translation": {
        "title": {
          "ar": "~~~~~~~~~~~~~",
          "en": "شسيشسي"
        },
        "description": {
          "ar": "<p>سيشس</p>",
          "en": "<p>سي</p>"
        },
        "short_description": {
          "ar": "شسي",
          "en": "سشيش"
        },
        "content": {
          "ar": "سي",
          "en": "سي"
        }
      },
      "created_at": "2026-10-13T19:51:42.000000Z",
      "image": appOneImage,
      "search_engine_optimizations": [
        {
          "id": 17,
          "name": "سي",
          "content": "سي",
          "translation": {
            "content": {
              "ar": "سي",
              "en": "سي"
            }
          }
        }
      ],
      "category": {
        "id": 1,
        "name": "asdsad",
        "translation": {
          "name": {
            "ar": "sdsadas",
            "en": "asdsad"
          }
        }
      }
    },
    {
      "slug": "mdon",
      "title": "مدونة",
      "short_description": "مدونة مدونة",
      "description": "<h2>ربط زبير معا برنامج <span style=\"color: rgb(0, 102, 204);\">حل المحاسبي ربط</span> زبير معا برنامج حل <span style=\"color: rgb(153, 51, 255);\">المحاسبي</span></h2><p><br></p>",
      "content": "ربط زبير معا برنامج حل المحاسبي",
      "translation": {
        "title": {
          "ar": "مدونة",
          "en": "مدونة"
        },
        "description": {
          "ar": "<h2>ربط زبير معا برنامج <span style=\"color: rgb(0, 102, 204);\">حل المحاسبي ربط</span> زبير معا برنامج حل <span style=\"color: rgb(153, 51, 255);\">المحاسبي</span></h2><p><br></p>",
          "en": "<h2>ربط زبير معا برنامج <span style=\"color: rgb(0, 102, 204);\">حل المحاسبي ربط</span> زبير معا برنامج حل <span style=\"color: rgb(153, 51, 255);\">المحاسبي</span></h2><p><br></p>"
        },
        "short_description": {
          "ar": "مدونة مدونة",
          "en": "مدونة مدونة"
        },
        "content": {
          "ar": "ربط زبير معا برنامج حل المحاسبي",
          "en": "ربط زبير معا برنامج حل المحاسبي"
        }
      },
      "created_at": "2026-10-12T23:14:22.000000Z",
      "image": appTwoImage,
      "search_engine_optimizations": [
        {
          "id": 15,
          "name": "ربط زبير معا برنامج حل المحاسبي",
          "content": "ربط زبير معا برنامج حل المحاسبي",
          "translation": {
            "content": {
              "ar": "ربط زبير معا برنامج حل المحاسبي",
              "en": "ربط زبير معا برنامج حل المحاسبي"
            }
          }
        }
      ],
      "category": {
        "id": 1,
        "name": "asdsad",
        "translation": {
          "name": {
            "ar": "sdsadas",
            "en": "asdsad"
          }
        }
      }
    },
    {
      "slug": "new",
      "title": "new",
      "short_description": "new",
      "description": "<p>&lt;h2style=\"</p><p>font-size: clamp(20px, 2.22vw, 30px);</p><p>font-weight: 600;</p><p>color: #131313;</p><p>line-height: 1.5;</p><p>margin: 0;</p><p>\"&gt;</p><p>ربط مباشر مع</p><p>&lt;spanstyle=\"color: #243A96;\"&gt;</p><p> هيئة الزكاة والضريبة والجمارك </p><p>&lt;/span&gt;</p><p>يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.</p><p>&lt;/h2&gt;</p>",
      "content": "new",
      "translation": {
        "title": {
          "ar": "new",
          "en": "new"
        },
        "description": {
          "ar": "<p>&lt;h2style=\"</p><p>font-size: clamp(20px, 2.22vw, 30px);</p><p>font-weight: 600;</p><p>color: #131313;</p><p>line-height: 1.5;</p><p>margin: 0;</p><p>\"&gt;</p><p>ربط مباشر مع</p><p>&lt;spanstyle=\"color: #243A96;\"&gt;</p><p> هيئة الزكاة والضريبة والجمارك </p><p>&lt;/span&gt;</p><p>يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.</p><p>&lt;/h2&gt;</p>",
          "en": "<p>&lt;h2style=\"</p><p>font-size: clamp(20px, 2.22vw, 30px);</p><p>font-weight: 600;</p><p>color: #131313;</p><p>line-height: 1.5;</p><p>margin: 0;</p><p>\"&gt;</p><p>ربط مباشر مع</p><p>&lt;spanstyle=\"color: #243A96;\"&gt;</p><p> هيئة الزكاة والضريبة والجمارك </p><p>&lt;/span&gt;</p><p>يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.</p><p>&lt;/h2&gt;</p>"
        },
        "short_description": {
          "ar": "new",
          "en": "new"
        },
        "content": {
          "ar": "new588587",
          "en": "new"
        }
      },
      "created_at": "2026-06-14T21:42:14.000000Z",
      "image": appThreeImage,
      "search_engine_optimizations": [
        {
          "id": 5,
          "name": "new",
          "content": "new",
          "translation": {
            "content": {
              "ar": "new",
              "en": "new"
            }
          }
        }
      ],
      "category": {
        "id": 1,
        "name": "asdsad",
        "translation": {
          "name": {
            "ar": "sdsadas",
            "en": "asdsad"
          }
        }
      }
    },
    {
      "slug": "asd",
      "title": "asd",
      "short_description": "dsa",
      "description": "<p>sdasda</p>",
      "content": "sdaddsa",
      "translation": {
        "title": {
          "ar": "asd",
          "en": "asd"
        },
        "description": {
          "ar": "<p>asddsa</p>",
          "en": "<p>sdasda</p>"
        },
        "short_description": {
          "ar": "asd",
          "en": "dsa"
        },
        "content": {
          "ar": "saddsasa",
          "en": "sdaddsa"
        }
      },
      "created_at": "2026-05-13T10:03:00.000000Z",
      "image": appFourImage,
      "search_engine_optimizations": [
        {
          "id": 4,
          "name": "sadads",
          "content": "sdadsads",
          "translation": {
            "content": {
              "ar": "asddsasad",
              "en": "sdadsads"
            }
          }
        }
      ],
      "category": {
        "id": 1,
        "name": "asdsad",
        "translation": {
          "name": {
            "ar": "sdsadas",
            "en": "asdsad"
          }
        }
      }
    },
    {
      "slug": "alrbt-maa-non-2",
      "title": "الربط مع نون",
      "short_description": "الربط مع نون الربط",
      "description": "<p>&lt;h2 style=\"</p><p>&nbsp;font-size: clamp(20px, 2.22vw, 30px);</p><p>&nbsp;font-weight: 600;</p><p>&nbsp;color: #131313;</p><p>&nbsp;line-height: 1.5;</p><p>&nbsp;margin: 0;</p><p>\"&gt;</p><p>&nbsp;ربط مباشر مع&nbsp;</p><p>&nbsp;&lt;span style=\"color: #243A96;\"&gt;</p><p>&nbsp;&nbsp;هيئة الزكاة والضريبة والجمارك</p><p>&nbsp;&lt;/span&gt;</p><p>&nbsp;يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.</p><p>&lt;/h2&gt;</p>",
      "content": "يقدم نظام حل المحاسبي منصة متكاملة لإدارة جميع العمليات المالية للشركات والمؤسسات في المملكة العربية السعودية. يوفر النظام أدوات ذكية لتنظيم الحسابات، متابعة التدفقات النقدية، إصدار الفواتير، وإعداد التقارير المالية بدقة وفعالية في الوقت الفعلي. تصميمه السهل الاستخدام والأمان العالي يضمن تجربة سلسة وموثوقة، بينما تمنحك تقارير النظام رؤى واضحة لدعم اتخاذ القرارات الاستراتيجية وتحقيق نمو مستدام لأعمالك بثقة واحترافية.",
      "translation": {
        "title": {
          "ar": "الربط مع نون",
          "en": "الربط مع نون"
        },
        "description": {
          "ar": "<p>&lt;h2 style=\"</p><p>&nbsp;font-size: clamp(20px, 2.22vw, 30px);</p><p>&nbsp;font-weight: 600;</p><p>&nbsp;color: #131313;</p><p>&nbsp;line-height: 1.5;</p><p>&nbsp;margin: 0;</p><p>\"&gt;</p><p>&nbsp;ربط مباشر مع&nbsp;</p><p>&nbsp;&lt;span style=\"color: #243A96;\"&gt;</p><p>&nbsp;&nbsp;هيئة الزكاة والضريبة والجمارك</p><p>&nbsp;&lt;/span&gt;</p><p>&nbsp;يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.</p><p>&lt;/h2&gt;</p>",
          "en": "<p>&lt;h2 style=\"</p><p>&nbsp;font-size: clamp(20px, 2.22vw, 30px);</p><p>&nbsp;font-weight: 600;</p><p>&nbsp;color: #131313;</p><p>&nbsp;line-height: 1.5;</p><p>&nbsp;margin: 0;</p><p>\"&gt;</p><p>&nbsp;ربط مباشر مع&nbsp;</p><p>&nbsp;&lt;span style=\"color: #243A96;\"&gt;</p><p>&nbsp;&nbsp;هيئة الزكاة والضريبة والجمارك</p><p>&nbsp;&lt;/span&gt;</p><p>&nbsp;يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.</p><p>&lt;/h2&gt;</p>"
        },
        "short_description": {
          "ar": "الربط مع نون الربط",
          "en": "الربط مع نون الربط"
        },
        "content": {
          "ar": "يقدم نظام حل المحاسبي منصة متكاملة لإدارة جميع العمليات المالية للشركات والمؤسسات في المملكة العربية السعودية. يوفر النظام أدوات ذكية لتنظيم الحسابات، متابعة التدفقات النقدية، إصدار الفواتير، وإعداد التقارير المالية بدقة وفعالية في الوقت الفعلي. تصميمه السهل الاستخدام والأمان العالي يضمن تجربة سلسة وموثوقة، بينما تمنحك تقارير النظام رؤى واضحة لدعم اتخاذ القرارات الاستراتيجية وتحقيق نمو مستدام لأعمالك بثقة واحترافية.",
          "en": "يقدم نظام حل المحاسبي منصة متكاملة لإدارة جميع العمليات المالية للشركات والمؤسسات في المملكة العربية السعودية. يوفر النظام أدوات ذكية لتنظيم الحسابات، متابعة التدفقات النقدية، إصدار الفواتير، وإعداد التقارير المالية بدقة وفعالية في الوقت الفعلي. تصميمه السهل الاستخدام والأمان العالي يضمن تجربة سلسة وموثوقة، بينما تمنحك تقارير النظام رؤى واضحة لدعم اتخاذ القرارات الاستراتيجية وتحقيق نمو مستدام لأعمالك بثقة واحترافية."
        }
      },
      "created_at": "2026-05-13T00:50:45.000000Z",
      "image": appFiveImage,
      "search_engine_optimizations": [
        {
          "id": 3,
          "name": "asas",
          "content": "asasasaass",
          "translation": {
            "content": {
              "ar": "assasas",
              "en": "asasasaass"
            }
          }
        }
      ],
      "category": {
        "id": 1,
        "name": "asdsad",
        "translation": {
          "name": {
            "ar": "sdsadas",
            "en": "asdsad"
          }
        }
      }
    },
    {
      "slug": "alrbt-maa-non-1",
      "title": "الربط مع نون",
      "short_description": "الربط مع نون الربط",
      "description": "<p>&lt;h2 style=\"</p><p>&nbsp;font-size: clamp(20px, 2.22vw, 30px);</p><p>&nbsp;font-weight: 600;</p><p>&nbsp;color: #131313;</p><p>&nbsp;line-height: 1.5;</p><p>&nbsp;margin: 0;</p><p>\"&gt;</p><p>&nbsp;ربط مباشر مع&nbsp;</p><p>&nbsp;&lt;span style=\"color: #243A96;\"&gt;</p><p>&nbsp;&nbsp;هيئة الزكاة والضريبة والجمارك</p><p>&nbsp;&lt;/span&gt;</p><p>&nbsp;يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.</p><p>&lt;/h2&gt;</p>",
      "content": "يقدم نظام حل المحاسبي منصة متكاملة لإدارة جميع العمليات المالية للشركات والمؤسسات في المملكة العربية السعودية. يوفر النظام أدوات ذكية لتنظيم الحسابات، متابعة التدفقات النقدية، إصدار الفواتير، وإعداد التقارير المالية بدقة وفعالية في الوقت الفعلي. تصميمه السهل الاستخدام والأمان العالي يضمن تجربة سلسة وموثوقة، بينما تمنحك تقارير النظام رؤى واضحة لدعم اتخاذ القرارات الاستراتيجية وتحقيق نمو مستدام لأعمالك بثقة واحترافية.",
      "translation": {
        "title": {
          "ar": "الربط مع نون",
          "en": "الربط مع نون"
        },
        "description": {
          "ar": "<p>&lt;h2 style=\"</p><p>&nbsp;font-size: clamp(20px, 2.22vw, 30px);</p><p>&nbsp;font-weight: 600;</p><p>&nbsp;color: #131313;</p><p>&nbsp;line-height: 1.5;</p><p>&nbsp;margin: 0;</p><p>\"&gt;</p><p>&nbsp;ربط مباشر مع&nbsp;</p><p>&nbsp;&lt;span style=\"color: #243A96;\"&gt;</p><p>&nbsp;&nbsp;هيئة الزكاة والضريبة والجمارك</p><p>&nbsp;&lt;/span&gt;</p><p>&nbsp;يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.</p><p>&lt;/h2&gt;</p>",
          "en": "<p>&lt;h2 style=\"</p><p>&nbsp;font-size: clamp(20px, 2.22vw, 30px);</p><p>&nbsp;font-weight: 600;</p><p>&nbsp;color: #131313;</p><p>&nbsp;line-height: 1.5;</p><p>&nbsp;margin: 0;</p><p>\"&gt;</p><p>&nbsp;ربط مباشر مع&nbsp;</p><p>&nbsp;&lt;span style=\"color: #243A96;\"&gt;</p><p>&nbsp;&nbsp;هيئة الزكاة والضريبة والجمارك</p><p>&nbsp;&lt;/span&gt;</p><p>&nbsp;يضمن امتثال منشأتك للأنظمة، وفوترة إلكترونية دقيقة، وتقارير موثوقة لتدير أعمالك بثقة وبدون أي تعقيد.</p><p>&lt;/h2&gt;</p>"
        },
        "short_description": {
          "ar": "الربط مع نون الربط",
          "en": "الربط مع نون الربط"
        },
        "content": {
          "ar": "يقدم نظام حل المحاسبي منصة متكاملة لإدارة جميع العمليات المالية للشركات والمؤسسات في المملكة العربية السعودية. يوفر النظام أدوات ذكية لتنظيم الحسابات، متابعة التدفقات النقدية، إصدار الفواتير، وإعداد التقارير المالية بدقة وفعالية في الوقت الفعلي. تصميمه السهل الاستخدام والأمان العالي يضمن تجربة سلسة وموثوقة، بينما تمنحك تقارير النظام رؤى واضحة لدعم اتخاذ القرارات الاستراتيجية وتحقيق نمو مستدام لأعمالك بثقة واحترافية.",
          "en": "يقدم نظام حل المحاسبي منصة متكاملة لإدارة جميع العمليات المالية للشركات والمؤسسات في المملكة العربية السعودية. يوفر النظام أدوات ذكية لتنظيم الحسابات، متابعة التدفقات النقدية، إصدار الفواتير، وإعداد التقارير المالية بدقة وفعالية في الوقت الفعلي. تصميمه السهل الاستخدام والأمان العالي يضمن تجربة سلسة وموثوقة، بينما تمنحك تقارير النظام رؤى واضحة لدعم اتخاذ القرارات الاستراتيجية وتحقيق نمو مستدام لأعمالك بثقة واحترافية."
        }
      },
      "created_at": "2026-05-13T00:50:43.000000Z",
      "image": appSixImage,
      "search_engine_optimizations": [
        {
          "id": 2,
          "name": "asas",
          "content": "asasasaass",
          "translation": {
            "content": {
              "ar": "assasas",
              "en": "asasasaass"
            }
          }
        }
      ],
      "category": {
        "id": 1,
        "name": "asdsad",
        "translation": {
          "name": {
            "ar": "sdsadas",
            "en": "asdsad"
          }
        }
      }
    }
  ],
  "paginate": {
    "count": 6,
    "total": 6,
    "per_page": 9,
    "next_page_url": "",
    "prev_page_url": "",
    "current_page": 1,
    "last_page": 1,
    "first_item": 1,
    "has_pages": false,
    "has_more_pages": false,
    "last_item": 6,
    "first_page_url": "https://api-dev.7lerp.com/central/api/blog/blogs?page=1",
    "from": 1,
    "last_page_url": "https://api-dev.7lerp.com/central/api/blog/blogs?page=1",
    "links": [
      {
        "url": null,
        "label": "&laquo; Previous",
        "active": false
      },
      {
        "url": "https://api-dev.7lerp.com/central/api/blog/blogs?page=1",
        "label": "1",
        "active": true
      },
      {
        "url": null,
        "label": "Next &raquo;",
        "active": false
      }
    ],
    "path": "https://api-dev.7lerp.com/central/api/blog/blogs",
    "to": 6
  }
},
};
