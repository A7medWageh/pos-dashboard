export interface CompanyMilestone {
  id: string;
  image?: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  year: string;
  order: number;
  link?: string;
  showOnWebsite: boolean;
}

export interface TeamMember {
  id: string;
  image?: string;
  titleAr: string;
  titleEn: string;
  roleAr: string;
  roleEn: string;
  bioAr: string;
  bioEn: string;
  linkedinUrl?: string;
  facebookUrl?: string;
  twitterUrl?: string;
  instagramUrl?: string;
  order: number;
  showOnWebsite: boolean;
  link?: string;
}

export interface SectionCard {
  id: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  iconKey: string;
}

export interface WebsiteAboutData {
  coverImage?: string;
  titleAr: string;
  titleEn: string;
  mainDescriptionAr: string;
  mainDescriptionEn: string;
  successTitleAr: string;
  successTitleEn: string;
  successDescriptionAr: string;
  successDescriptionEn: string;
  valuesAr: string;
  valuesEn: string;
  valuesDescriptionAr: string;
  valuesDescriptionEn: string;
  smallImageRight: { image?: string; descAr: string; descEn: string };
  smallImageLeft: { image?: string; descAr: string; descEn: string };
  desktopImageRight: { image?: string; descAr: string; descEn: string };
  desktopImageLeft: { image?: string; descAr: string; descEn: string };
  visionNameAr: string;
  visionNameEn: string;
  visionDescAr: string;
  visionDescEn: string;
  cards: SectionCard[];
  ceoImage?: string;
  ceoNameAr: string;
  ceoNameEn: string;
  ceoTitleAr: string;
  ceoTitleEn: string;
  ceoMessageAr: string;
  ceoMessageEn: string;
  milestones: CompanyMilestone[];
  teamMembers: TeamMember[];
}

export const initialWebsiteAboutData: WebsiteAboutData = {
  titleAr: 'من نحن',
  titleEn: 'About Us',
  mainDescriptionAr: 'نظام نقاط بيع متكامل',
  mainDescriptionEn: 'Integrated POS system',
  successTitleAr: 'نحن شركة 7L، رواد في تقديم حلول نقاط البيع الذكية.',
  successTitleEn: 'We are 7L, pioneers in smart POS solutions.',
  successDescriptionAr: 'نحن شركة 7L، رواد في تقديم حلول نقاط البيع الذكية.',
  successDescriptionEn: 'We are 7L, pioneers in smart POS solutions.',
  valuesAr: 'نحن شركة 7L، رواد في تقديم حلول نقاط البيع الذكية.',
  valuesEn: 'We are 7L, pioneers in smart POS solutions.',
  valuesDescriptionAr: 'نظام نقاط بيع متكامل',
  valuesDescriptionEn: 'Integrated POS system',
  smallImageRight: { descAr: 'نظام نقاط بيع متكامل', descEn: 'Integrated POS system' },
  smallImageLeft: { descAr: 'نظام نقاط بيع متكامل', descEn: 'Integrated POS system' },
  desktopImageRight: { descAr: 'نظام نقاط بيع متكامل', descEn: 'Integrated POS system' },
  desktopImageLeft: { descAr: 'نظام نقاط بيع متكامل', descEn: 'Integrated POS system' },
  visionNameAr: 'من نحن',
  visionNameEn: 'About Us',
  visionDescAr: 'نظام نقاط بيع متكامل',
  visionDescEn: 'Integrated POS system',
  cards: [
    {
      id: '1',
      titleAr: 'من نحن',
      titleEn: 'About Us',
      descriptionAr: 'نظام نقاط بيع متكامل',
      descriptionEn: 'Integrated POS system',
      iconKey: 'نظام نقاط بيع متكامل',
    },
  ],
  ceoNameAr: 'من نحن',
  ceoNameEn: 'About Us',
  ceoTitleAr: 'نظام نقاط بيع متكامل',
  ceoTitleEn: 'Integrated POS system',
  ceoMessageAr: 'نحن شركة 7L، رواد في تقديم حلول نقاط البيع الذكية.',
  ceoMessageEn: 'We are 7L, pioneers in smart POS solutions.',
  milestones: [
    {
      id: '1',
      titleAr: 'بداية الشركة: في حديقة الإنجاز وسرعان ما تحول الحلم وبمعاونة إلى حقيقة..',
      titleEn: 'Company Start',
      descriptionAr: 'انطلاقة مسيرة حلول نقاط البيع الذكية',
      descriptionEn: 'Launch of POS solutions',
      year: '2024',
      order: 1,
      showOnWebsite: true,
    },
    {
      id: '2',
      titleAr: 'إدارة المطاعم',
      titleEn: 'Restaurant Management',
      descriptionAr: 'توسيع المنظومة لإدارة المطاعم والكافيهات',
      descriptionEn: 'Expansion to restaurant POS',
      year: '2021',
      order: 1,
      showOnWebsite: true,
    },
  ],
  teamMembers: [
    {
      id: '1',
      titleAr: 'محمد معتصم بالله السيد',
      titleEn: 'Mohamed Motasem',
      roleAr: 'مدير تنفيذي',
      roleEn: 'Chief Executive Officer',
      bioAr: 'خبرة أكثر من 12 عاماً في إدارة الأنظمة السحابية والحلول المالية',
      bioEn: '12+ years experience in cloud and POS architecture',
      order: 1,
      showOnWebsite: true,
    },
    {
      id: '2',
      titleAr: 'أحمد الشريف',
      titleEn: 'Ahmed Al Sharif',
      roleAr: 'مدير النظام',
      roleEn: 'System Administrator',
      bioAr: 'متخصص في البنية التحتية والشبكات والأمن السيبراني',
      bioEn: 'Infrastructure & Cybersecurity Specialist',
      order: 2,
      showOnWebsite: true,
    },
  ],
};

