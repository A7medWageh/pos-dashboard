export interface AddonItem {
  id: string;
  title: string;
  url: string;
  annualPrice: number;
  subscribedCompaniesCount: number;
  status: 'نشط' | 'غير نشط';
  createdAt: string;
  imageUrl?: string;
  subscribedCompanies: {
    id: string;
    companyName: string;
    packageName: string;
    status: 'نشط' | 'معلق';
    startDate: string;
    endDate: string;
    remainingDays: string;
    avatarLetter: string;
  }[];
}

export const initialAddons: AddonItem[] = [
  {
    id: '1',
    title: 'تقارير متقدمة',
    url: 'https://addons.7lerp.com/reports',
    annualPrice: 600,
    subscribedCompaniesCount: 10,
    status: 'نشط',
    createdAt: '2024-02-01',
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
    ],
  },
  {
    id: '2',
    title: 'تكامل التوصيل',
    url: 'https://addons.7lerp.com/delivery',
    annualPrice: 960,
    subscribedCompaniesCount: 10,
    status: 'نشط',
    createdAt: '2024-05-15',
    subscribedCompanies: [],
  },
  {
    id: '3',
    title: 'إدارة الموظفين',
    url: 'https://addons.7lerp.com/staff',
    annualPrice: 720,
    subscribedCompaniesCount: 10,
    status: 'نشط',
    createdAt: '2024-08-10',
    subscribedCompanies: [],
  },
  {
    id: '4',
    title: 'باركود متقدم',
    url: 'https://addons.7lerp.com/barcode',
    annualPrice: 480,
    subscribedCompaniesCount: 10,
    status: 'غير نشط',
    createdAt: '2024-01-01',
    subscribedCompanies: [],
  },
];

