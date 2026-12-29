export interface ApplicationPackage {
  id: string;
  order: number;
  url: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  originalPrice: number;
  discountedPrice?: number;
  duration: 'شهري' | 'سنوي';
  allowedLimit: number;
  type: string;
  status: 'نشط' | 'معطل';
  isRecommended: boolean;
  isFeatured: boolean;
  features: { id: string; titleAr: string; titleEn: string; link?: string }[];
}

export interface SubscribedCompany {
  id: string;
  companyName: string;
  packageName: string;
  status: 'نشط' | 'معلق' | 'منتهي';
  startDate: string;
  endDate: string;
  remainingDays: string;
  avatarLetter: string;
}

export interface ApplicationItem {
  id: string;
  title: string;
  letter: string;
  url: string;
  subscribedCompaniesCount: number;
  packagesCount: number;
  packages: ApplicationPackage[];
  subscribedCompanies: SubscribedCompany[];
}

export const initialApplications: ApplicationItem[] = [
  {
    id: '1',
    title: 'نقطة البيع',
    letter: 'ن',
    url: 'https://pos.7lerp.com',
    subscribedCompaniesCount: 1,
    packagesCount: 3,
    packages: [
      {
        id: 'pkg-1',
        order: 1,
        url: 'https://pos.7lerp.com/pricing',
        titleAr: 'الباقة الأساسية',
        titleEn: 'Basic Package',
        descAr: 'مناسبة للمتاجر الفردية والصغيرة',
        descEn: 'Suitable for single retail shops',
        originalPrice: 199,
        discountedPrice: 149,
        duration: 'شهري',
        allowedLimit: 10,
        type: 'أساسية',
        status: 'نشط',
        isRecommended: false,
        isFeatured: false,
        features: [
          { id: 'f1', titleAr: 'إدارة الفواتير السريعة', titleEn: 'Quick Invoicing' },
          { id: 'f2', titleAr: 'ربط طابعة الباركود', titleEn: 'Barcode Printer Integration' },
        ],
      },
      {
        id: 'pkg-2',
        order: 2,
        url: 'https://pos.7lerp.com/pro',
        titleAr: 'الباقة المتقدمة',
        titleEn: 'Pro Package',
        descAr: 'للشركات المتوسعة مع دعم متعدد الفروع',
        descEn: 'For growing businesses with multi-branch support',
        originalPrice: 399,
        discountedPrice: 299,
        duration: 'شهري',
        allowedLimit: 50,
        type: 'متقدمة',
        status: 'نشط',
        isRecommended: true,
        isFeatured: true,
        features: [
          { id: 'f3', titleAr: 'دعم نقاط البيع المتعددة', titleEn: 'Multi-POS Terminal Support' },
          { id: 'f4', titleAr: 'تقارير مالية فورية', titleEn: 'Real-time Financial Analytics' },
        ],
      },
    ],
    subscribedCompanies: [
      {
        id: 'c1',
        companyName: 'شركة الفخر للتجزئة',
        packageName: 'الباقة المميزة',
        status: 'نشط',
        startDate: '2025-01-14',
        endDate: '2025-01-28',
        remainingDays: '14 يوم',
        avatarLetter: 'ف',
      },
      {
        id: 'c2',
        companyName: 'مؤسسة النور التجارية',
        packageName: 'الباقة المتقدمة',
        status: 'نشط',
        startDate: '2025-02-01',
        endDate: '2025-02-15',
        remainingDays: '14 يوم',
        avatarLetter: 'ن',
      },
    ],
  },
  {
    id: '2',
    title: 'إدارة المطاعم',
    letter: 'إ',
    url: 'https://restaurant.7lerp.com',
    subscribedCompaniesCount: 2,
    packagesCount: 3,
    packages: [],
    subscribedCompanies: [
      {
        id: 'c3',
        companyName: 'مطاعم الضيافة الشرقية',
        packageName: 'باقة الكلاود كيتشن',
        status: 'نشط',
        startDate: '2025-01-10',
        endDate: '2025-02-10',
        remainingDays: '30 يوم',
        avatarLetter: 'ض',
      },
    ],
  },
  {
    id: '3',
    title: 'المخزون',
    letter: 'ا',
    url: 'https://inventory.7lerp.com',
    subscribedCompaniesCount: 3,
    packagesCount: 0,
    packages: [],
    subscribedCompanies: [],
  },
  {
    id: '4',
    title: 'إدارة الفنادق',
    letter: 'إ',
    url: 'https://hotel.7lerp.com',
    subscribedCompaniesCount: 4,
    packagesCount: 0,
    packages: [],
    subscribedCompanies: [],
  },
];

