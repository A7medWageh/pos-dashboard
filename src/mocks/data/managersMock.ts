export interface Manager {
  id: string;
  username: string;
  fullName: string;
  email: string;
  phone: string;
  avatarLetter: string;
  createdAt: string;
}

export const initialManagers: Manager[] = [
  {
    id: '1',
    username: 'ahmed.admin',
    fullName: 'أحمد محمد الشريف',
    email: 'ahmed@central.com',
    phone: '+966 501234567',
    avatarLetter: 'أ',
    createdAt: '2025-01-10',
  },
  {
    id: '2',
    username: 'sara.ops',
    fullName: 'سارة عبدالله القحطاني',
    email: 'sara@central.com',
    phone: '+966 502345678',
    avatarLetter: 'س',
    createdAt: '2025-01-12',
  },
  {
    id: '3',
    username: 'mohammed.sup',
    fullName: 'محمد خالد العمري',
    email: 'mohammed@central.com',
    phone: '+966 503456789',
    avatarLetter: 'م',
    createdAt: '2025-01-15',
  },
  {
    id: '4',
    username: 'noura.sales',
    fullName: 'نورة سعد الزهراني',
    email: 'noura@central.com',
    phone: '+966 504567890',
    avatarLetter: 'ن',
    createdAt: '2025-01-18',
  },
  {
    id: '5',
    username: 'faisal.tech',
    fullName: 'فيصل عمر البسام',
    email: 'faisal@central.com',
    phone: '+966 505678901',
    avatarLetter: 'ف',
    createdAt: '2025-01-20',
  },
];

