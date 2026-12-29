import React, { useEffect, useState } from 'react';
import { AtSign, MapPin, Share2 } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Skeleton } from '@/components/feedback/Skeleton';
import { ErrorState } from '@/components/feedback/ErrorState';
import {
  useContactInfo,
  useUpdateContactInfo,
  useUpdateSocialLinks,
} from '../hooks/useContactInfo';
import { ContactInfoData, SocialLinksData } from '../types/contactInfo.types';
import { tr } from '@/i18n';

const EMPTY_CONTACTS: ContactInfoData = {
  email: '',
  phone: '',
  whatsapp: '',
  addressAr: '',
  addressEn: '',
  lat: '',
  long: '',
};

const EMPTY_SOCIAL: SocialLinksData = {
  facebook: '',
  twitter: '',
  instagram: '',
  youtube: '',
};

type ContactErrors = Partial<Record<keyof ContactInfoData, string>>;
type SocialErrors = Partial<Record<keyof SocialLinksData, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[\d\s-]{7,20}$/;

const isValidHttpUrl = (value: string): boolean => {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

export const WebsiteContactInfoPage: React.FC = () => {
  const { data, isLoading, error, refetch } = useContactInfo();
  const updateContactsMutation = useUpdateContactInfo();
  const updateSocialMutation = useUpdateSocialLinks();

  const [contacts, setContacts] = useState<ContactInfoData>(EMPTY_CONTACTS);
  const [social, setSocial] = useState<SocialLinksData>(EMPTY_SOCIAL);
  const [contactErrors, setContactErrors] = useState<ContactErrors>({});
  const [socialErrors, setSocialErrors] = useState<SocialErrors>({});

  useEffect(() => {
    if (data) {
      setContacts(data.contacts);
      setSocial(data.social);
    }
  }, [data]);

  const updateContactField = (field: keyof ContactInfoData, value: string) => {
    setContacts((prev) => ({ ...prev, [field]: value }));
    setContactErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const updateSocialField = (field: keyof SocialLinksData, value: string) => {
    setSocial((prev) => ({ ...prev, [field]: value }));
    setSocialErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleContactsSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const nextErrors: ContactErrors = {};
    if (!EMAIL_PATTERN.test(contacts.email.trim())) {
      nextErrors.email = tr('يرجى إدخال بريد إلكتروني صحيح');
    }
    if (!PHONE_PATTERN.test(contacts.phone.trim())) {
      nextErrors.phone = tr('يرجى إدخال رقم هاتف صحيح (أرقام فقط مع إمكانية + و -)');
    }
    if (contacts.whatsapp.trim() && !PHONE_PATTERN.test(contacts.whatsapp.trim())) {
      nextErrors.whatsapp = tr('يرجى إدخال رقم واتساب صحيح');
    }
    if (contacts.lat.trim() && Number.isNaN(Number(contacts.lat))) {
      nextErrors.lat = tr('خط العرض يجب أن يكون رقماً');
    } else if (contacts.lat.trim() && (Number(contacts.lat) < -90 || Number(contacts.lat) > 90)) {
      nextErrors.lat = tr('خط العرض يجب أن يكون بين -90 و 90');
    }
    if (contacts.long.trim() && Number.isNaN(Number(contacts.long))) {
      nextErrors.long = tr('خط الطول يجب أن يكون رقماً');
    } else if (
      contacts.long.trim() &&
      (Number(contacts.long) < -180 || Number(contacts.long) > 180)
    ) {
      nextErrors.long = tr('خط الطول يجب أن يكون بين -180 و 180');
    }

    setContactErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    try {
      await updateContactsMutation.mutateAsync(contacts);
    } catch {
      // Error toast is handled by the mutation hook.
    }
  };

  const handleSocialSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const nextErrors: SocialErrors = {};
    (Object.keys(social) as Array<keyof SocialLinksData>).forEach((field) => {
      const value = social[field].trim();
      if (value && !isValidHttpUrl(value)) {
        nextErrors[field] = tr('يرجى إدخال رابط صحيح يبدأ بـ http:// أو https://');
      }
    });

    setSocialErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    try {
      await updateSocialMutation.mutateAsync(social);
    } catch {
      // Error toast is handled by the mutation hook.
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <nav className="text-xs text-slate-400 dark:text-slate-500 mb-1 flex items-center gap-1.5">
          <span>{tr('الرئيسية')}</span>
          <span>›</span>
          <span>{tr('الموقع الإلكتروني')}</span>
          <span>›</span>
          <span className="text-slate-700 dark:text-slate-300 font-medium">{tr('بيانات التواصل')}</span>
        </nav>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">{tr('بيانات التواصل')}</h1>
        <p className="text-xs text-slate-500 dark:text-dark-muted mt-1">
          {tr('تحديث بيانات التواصل وروابط التواصل الاجتماعي المعروضة على الموقع الإلكتروني.')}
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <Skeleton className="h-96 rounded-[18px]" />
          <Skeleton className="h-96 rounded-[18px]" />
        </div>
      ) : error ? (
        <ErrorState
          title={tr('خطأ في تحميل بيانات التواصل')}
          message={tr('تعذر استرداد بيانات التواصل، يرجى المحاولة مرة أخرى.')}
          onRetry={() => refetch()}
        />
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
          {/* Contacts */}
          <Card className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-9 h-9 rounded-xl bg-brand-50 dark:bg-dark-cardHover text-brand-700 dark:text-brand-300 flex items-center justify-center">
                <AtSign className="w-4 h-4" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-dark-text">
                  {tr('بيانات التواصل')}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-dark-muted mt-0.5">
                  {tr('البريد الإلكتروني والهاتف والعنوان.')}
                </p>
              </div>
            </div>

            <form onSubmit={handleContactsSubmit} className="space-y-4">
              <Input
                label={tr('البريد الإلكتروني')}
                id="contact-email"
                type="email"
                dir="ltr"
                value={contacts.email}
                onChange={(event) => updateContactField('email', event.target.value)}
                error={contactErrors.email}
                requiredIndicator
                placeholder="info@example.com"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label={tr('رقم الهاتف')}
                  id="contact-phone"
                  type="tel"
                  dir="ltr"
                  value={contacts.phone}
                  onChange={(event) => updateContactField('phone', event.target.value)}
                  error={contactErrors.phone}
                  requiredIndicator
                  placeholder="+966500000000"
                />
                <Input
                  label={tr('رقم الواتساب')}
                  id="contact-whatsapp"
                  type="tel"
                  dir="ltr"
                  value={contacts.whatsapp}
                  onChange={(event) => updateContactField('whatsapp', event.target.value)}
                  error={contactErrors.whatsapp}
                  placeholder="+966500000000"
                />
              </div>
              <Input
                label={tr('العنوان ( عربي )')}
                id="contact-address-ar"
                value={contacts.addressAr}
                onChange={(event) => updateContactField('addressAr', event.target.value)}
                placeholder={tr('المدينة، الشارع، رقم المبنى')}
              />
              <Input
                label={tr('العنوان ( English )')}
                id="contact-address-en"
                dir="ltr"
                value={contacts.addressEn}
                onChange={(event) => updateContactField('addressEn', event.target.value)}
                placeholder="City, Street, Building"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label={tr('خط العرض (Latitude)')}
                  id="contact-lat"
                  type="number"
                  step="any"
                  dir="ltr"
                  value={contacts.lat}
                  onChange={(event) => updateContactField('lat', event.target.value)}
                  error={contactErrors.lat}
                  startIcon={<MapPin className="w-4 h-4" />}
                  placeholder="24.7136"
                />
                <Input
                  label={tr('خط الطول (Longitude)')}
                  id="contact-long"
                  type="number"
                  step="any"
                  dir="ltr"
                  value={contacts.long}
                  onChange={(event) => updateContactField('long', event.target.value)}
                  error={contactErrors.long}
                  placeholder="46.6753"
                />
              </div>

              <div className="flex justify-end pt-2 border-t border-slate-100 dark:border-dark-border">
                <Button
                  type="submit"
                  variant="primary"
                  isLoading={updateContactsMutation.isPending}
                >
                  {tr('حفظ بيانات التواصل')}
                </Button>
              </div>
            </form>
          </Card>

          {/* Social */}
          <Card className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-9 h-9 rounded-xl bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                <Share2 className="w-4 h-4" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-dark-text">
                  {tr('روابط التواصل الاجتماعي')}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-dark-muted mt-0.5">
                  {tr('روابط الحسابات الرسمية على المنصات الاجتماعية.')}
                </p>
              </div>
            </div>

            <form onSubmit={handleSocialSubmit} className="space-y-4">
              <Input
                label={tr('فيسبوك')}
                id="social-facebook"
                type="url"
                dir="ltr"
                value={social.facebook}
                onChange={(event) => updateSocialField('facebook', event.target.value)}
                error={socialErrors.facebook}
                placeholder="https://facebook.com/example"
              />
              <Input
                label={tr('تويتر / X')}
                id="social-twitter"
                type="url"
                dir="ltr"
                value={social.twitter}
                onChange={(event) => updateSocialField('twitter', event.target.value)}
                error={socialErrors.twitter}
                placeholder="https://x.com/example"
              />
              <Input
                label={tr('إنستغرام')}
                id="social-instagram"
                type="url"
                dir="ltr"
                value={social.instagram}
                onChange={(event) => updateSocialField('instagram', event.target.value)}
                error={socialErrors.instagram}
                placeholder="https://instagram.com/example"
              />
              <Input
                label={tr('يوتيوب')}
                id="social-youtube"
                type="url"
                dir="ltr"
                value={social.youtube}
                onChange={(event) => updateSocialField('youtube', event.target.value)}
                error={socialErrors.youtube}
                placeholder="https://youtube.com/@example"
              />

              <div className="flex justify-end pt-2 border-t border-slate-100 dark:border-dark-border">
                <Button
                  type="submit"
                  variant="primary"
                  isLoading={updateSocialMutation.isPending}
                >
                  {tr('حفظ روابط التواصل')}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
};
