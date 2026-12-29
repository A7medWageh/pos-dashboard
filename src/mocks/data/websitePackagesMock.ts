export interface PackageFeatureItem {
  id: string;
  titleAr: string;
  titleEn: string;
  link?: string;
}

export interface MockWebsitePackage {
  id: string;
  link: string;
  order: number;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  type: string; // 'basic' | 'pro' | 'enterprise'
  price: number;
  discountedPrice?: number;
  duration: 'شهري' | 'سنوي';
  isActive: boolean;
  isRecommended: boolean;
  isBusiness: boolean;
  isFeatured: boolean;
  features: PackageFeatureItem[];
  status: 'نشط' | 'غير نشط';
}

export const initialWebsitePackages: MockWebsitePackage[] = [
  {
    id: '1',
    link: '/packages/basic',
    order: 1,
    titleAr: 'الأساسية',
    titleEn: 'Basic',
    descriptionAr: 'باقة مثالية للمتاجر الصغيرة والمبتدئين',
    descriptionEn: 'Ideal for small retail stores and startups',
    type: 'basic',
    price: 299,
    duration: 'شهري',
    isActive: true,
    isRecommended: false,
    isBusiness: false,
    isFeatured: false,
    features: [
      { id: '1', titleAr: 'إدارة مبيعات', titleEn: 'Sales management', link: '/features/sales' },
      { id: '2', titleAr: 'فواتير إلكترونية', titleEn: 'E-invoicing', link: '/features/invoicing' },
    ],
    status: 'نشط',
  },
  {
    id: '2',
    link: '/packages/pro',
    order: 2,
    titleAr: 'الاحترافية',
    titleEn: 'Pro',
    descriptionAr: 'باقة متقدمة للمنشآت والمطاعم سريعة النمو',
    descriptionEn: 'Advanced package for growing businesses',
    type: 'pro',
    price: 499,
    duration: 'شهري',
    isActive: true,
    isRecommended: true,
    isBusiness: false,
    isFeatured: false,
    features: [
      { id: '1', titleAr: 'إدارة مبيعات ومخازن', titleEn: 'Sales & Inventory', link: '/features/sales' },
      { id: '2', titleAr: 'تقارير مالية تفصيلية', titleEn: 'Financial reports', link: '/features/reports' },
      { id: '3', titleAr: 'شاشات المطبخ الذكية', titleEn: 'KDS Integration', link: '/features/kds' },
    ],
    status: 'نشط',
  },
  {
    id: '3',
    link: '/packages/enterprise',
    order: 3,
    titleAr: 'المميزة',
    titleEn: 'Enterprise',
    descriptionAr: 'حل شامل لسلاسل المتاجر والشركات الكبرى',
    descriptionEn: 'Comprehensive solution for retail chains',
    type: 'enterprise',
    price: 999,
    duration: 'سنوي',
    isActive: true,
    isRecommended: false,
    isBusiness: true,
    isFeatured: true,
    features: [
      { id: '1', titleAr: 'إدارة متعددة الفروع والمستودعات', titleEn: 'Multi-branch & Warehouses', link: '/features/branches' },
      { id: '2', titleAr: 'ربط مباشر مع WhatsApp API', titleEn: 'WhatsApp API integration', link: '/features/whatsapp' },
      { id: '3', titleAr: 'دعم فني مخصص على مدار الساعة', titleEn: '24/7 dedicated support', link: '/features/support' },
    ],
    status: 'نشط',
  },
  {
    id: '4',
    link: '/packages/basic',
    order: 1,
    titleAr: 'الأساسية',
    titleEn: 'Basic',
    descriptionAr: 'باقة مثالية للمتاجر الصغيرة',
    descriptionEn: 'Ideal for small retail stores',
    type: 'basic',
    price: 299,
    duration: 'شهري',
    isActive: true,
    isRecommended: false,
    isBusiness: false,
    isFeatured: false,
    features: [{ id: '1', titleAr: 'إدارة مبيعات', titleEn: 'Sales management' }],
    status: 'نشط',
  },
  {
    id: '5',
    link: '/packages/pro',
    order: 2,
    titleAr: 'الاحترافية',
    titleEn: 'Pro',
    descriptionAr: 'باقة متقدمة للمنشآت والمطاعم',
    descriptionEn: 'Advanced package for businesses',
    type: 'pro',
    price: 499,
    duration: 'شهري',
    isActive: true,
    isRecommended: true,
    isBusiness: false,
    isFeatured: false,
    features: [{ id: '1', titleAr: 'إدارة مبيعات ومخازن', titleEn: 'Sales & Inventory' }],
    status: 'نشط',
  },
  {
    id: '6',
    link: '/packages/enterprise',
    order: 3,
    titleAr: 'المميزة',
    titleEn: 'Enterprise',
    descriptionAr: 'حل شامل لسلاسل المتاجر',
    descriptionEn: 'Comprehensive solution',
    type: 'enterprise',
    price: 999,
    duration: 'سنوي',
    isActive: true,
    isRecommended: false,
    isBusiness: true,
    isFeatured: true,
    features: [{ id: '1', titleAr: 'إدارة متعددة الفروع', titleEn: 'Multi-branch' }],
    status: 'نشط',
  },
  {
    id: '7',
    link: '/packages/basic',
    order: 1,
    titleAr: 'الأساسية',
    titleEn: 'Basic',
    descriptionAr: 'باقة مثالية للمتاجر الصغيرة',
    descriptionEn: 'Ideal for small retail stores',
    type: 'basic',
    price: 299,
    duration: 'شهري',
    isActive: true,
    isRecommended: false,
    isBusiness: false,
    isFeatured: false,
    features: [{ id: '1', titleAr: 'إدارة مبيعات', titleEn: 'Sales management' }],
    status: 'نشط',
  },
  {
    id: '8',
    link: '/packages/pro',
    order: 2,
    titleAr: 'الاحترافية',
    titleEn: 'Pro',
    descriptionAr: 'باقة متقدمة للمنشآت والمطاعم',
    descriptionEn: 'Advanced package for businesses',
    type: 'pro',
    price: 499,
    duration: 'شهري',
    isActive: true,
    isRecommended: true,
    isBusiness: false,
    isFeatured: false,
    features: [{ id: '1', titleAr: 'إدارة مبيعات ومخازن', titleEn: 'Sales & Inventory' }],
    status: 'نشط',
  },
  {
    id: '9',
    link: '/packages/enterprise',
    order: 3,
    titleAr: 'المميزة',
    titleEn: 'Enterprise',
    descriptionAr: 'حل شامل لسلاسل المتاجر',
    descriptionEn: 'Comprehensive solution',
    type: 'enterprise',
    price: 999,
    duration: 'سنوي',
    isActive: true,
    isRecommended: false,
    isBusiness: true,
    isFeatured: true,
    features: [{ id: '1', titleAr: 'إدارة متعددة الفروع', titleEn: 'Multi-branch' }],
    status: 'نشط',
  },
];

