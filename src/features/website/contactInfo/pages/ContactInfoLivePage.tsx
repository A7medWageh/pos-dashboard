import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Skeleton } from '@/components/feedback/Skeleton';
import { ErrorState } from '@/components/feedback/ErrorState';
import { tr } from '@/i18n';
import {
  useContactInfo,
  useUpdateContactInfo,
  useUpdateSocialLinks,
} from '../hooks/useContactInfo';
import { ContactInfoData, SocialLinksData } from '../types/contactInfo.types';
import '../contactInfo.css';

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

const ViewRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="settings-card__view-row">
    <span className="settings-card__view-label">{label}</span>
    <span className="settings-card__view-value" dir="ltr">{value || '—'}</span>
  </div>
);

export const ContactInfoLivePage: React.FC = () => {
  const { data, isLoading, error, refetch } = useContactInfo();
  const updateContactsMutation = useUpdateContactInfo();
  const updateSocialMutation = useUpdateSocialLinks();

  const [contacts, setContacts] = useState<ContactInfoData>(EMPTY_CONTACTS);
  const [social, setSocial] = useState<SocialLinksData>(EMPTY_SOCIAL);
  const [contactErrors, setContactErrors] = useState<ContactErrors>({});
  const [socialErrors, setSocialErrors] = useState<SocialErrors>({});
  const [isEditingContacts, setIsEditingContacts] = useState(false);
  const [isEditingSocial, setIsEditingSocial] = useState(false);

  useEffect(() => {
    if (data) {
      setContacts(data.contacts);
      setSocial(data.social);
    }
  }, [data]);

  const resetContacts = () => {
    setContacts(data?.contacts ?? EMPTY_CONTACTS);
    setContactErrors({});
  };

  const resetSocial = () => {
    setSocial(data?.social ?? EMPTY_SOCIAL);
    setSocialErrors({});
  };

  const updateContactField = (field: keyof ContactInfoData, value: string) => {
    setContacts((current) => ({ ...current, [field]: value }));
    setContactErrors((current) => ({ ...current, [field]: undefined }));
  };

  const updateSocialField = (field: keyof SocialLinksData, value: string) => {
    setSocial((current) => ({ ...current, [field]: value }));
    setSocialErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleContactsSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: ContactErrors = {};
    if (!EMAIL_PATTERN.test(contacts.email.trim())) {
      nextErrors.email = tr('يرجى إدخال بريد إلكتروني صحيح');
    }
    if (!PHONE_PATTERN.test(contacts.phone.trim())) {
      nextErrors.phone = tr('يرجى إدخال رقم هاتف صحيح');
    }
    if (contacts.whatsapp.trim() && !PHONE_PATTERN.test(contacts.whatsapp.trim())) {
      nextErrors.whatsapp = tr('يرجى إدخال رقم واتساب صحيح');
    }
    if (contacts.lat.trim() && Number.isNaN(Number(contacts.lat))) {
      nextErrors.lat = tr('خط العرض يجب أن يكون رقماً');
    }
    if (contacts.long.trim() && Number.isNaN(Number(contacts.long))) {
      nextErrors.long = tr('خط الطول يجب أن يكون رقماً');
    }
    setContactErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    try {
      await updateContactsMutation.mutateAsync(contacts);
      setIsEditingContacts(false);
    } catch {
      // Mutation hook surfaces the API error.
    }
  };

  const handleSocialSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: SocialErrors = {};
    (Object.keys(social) as Array<keyof SocialLinksData>).forEach((field) => {
      const value = social[field].trim();
      if (value && !isValidHttpUrl(value)) nextErrors[field] = tr('يرجى إدخال رابط صحيح');
    });
    setSocialErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    try {
      await updateSocialMutation.mutateAsync(social);
      setIsEditingSocial(false);
    } catch {
      // Mutation hook surfaces the API error.
    }
  };

  if (isLoading) {
    return (
      <div className="contacts-settings-grid">
        <Skeleton className="h-96 rounded-[18px]" />
        <Skeleton className="h-96 rounded-[18px]" />
      </div>
    );
  }

  if (error) {
    return (
      <ErrorState
        title={tr('خطأ في تحميل بيانات التواصل')}
        message={tr('تعذر استرداد بيانات التواصل، يرجى المحاولة مرة أخرى.')}
        onRetry={() => refetch()}
      />
    );
  }

  return (
    <div className="contacts-settings-page">
      <div>
        <nav className="text-xs text-slate-400 dark:text-slate-500 mb-1 flex items-center gap-1.5">
          <span>{tr('الرئيسية')}</span><span>›</span>
          <span>{tr('الموقع الإلكتروني')}</span><span>›</span>
          <span className="text-slate-700 dark:text-slate-300 font-medium">{tr('بيانات التواصل')}</span>
        </nav>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">{tr('بيانات التواصل')}</h1>
      </div>

      <div className="contacts-settings-grid">
        <section className="settings-card">
          <div className="settings-card__header">
            <h3 className="settings-card__title">{tr('بيانات التواصل')}</h3>
            {isEditingContacts ? (
              <button
                type="button"
                className="settings-card__cancel-link"
                onClick={() => {
                  resetContacts();
                  setIsEditingContacts(false);
                }}
              >
                {tr('إلغاء')}
              </button>
            ) : (
              <button
                type="button"
                className="settings-card__edit-btn"
                onClick={() => setIsEditingContacts(true)}
              >
                {tr('تعديل')}
              </button>
            )}
          </div>

          {isEditingContacts ? (
            <form className="settings-card__body settings-card__body--edit" onSubmit={handleContactsSubmit}>
              <div className="settings-card__stack">
                <Input
                  label={tr('البريد الإلكتروني')}
                  id="contact-email"
                  type="email"
                  dir="ltr"
                  value={contacts.email}
                  onChange={(event) => updateContactField('email', event.target.value)}
                  error={contactErrors.email}
                  requiredIndicator
                />
                <div className="settings-card__grid">
                  <Input
                    label={tr('رقم الهاتف')}
                    id="contact-phone"
                    type="tel"
                    dir="ltr"
                    value={contacts.phone}
                    onChange={(event) => updateContactField('phone', event.target.value)}
                    error={contactErrors.phone}
                    requiredIndicator
                  />
                  <Input
                    label={tr('رقم الواتساب')}
                    id="contact-whatsapp"
                    type="tel"
                    dir="ltr"
                    value={contacts.whatsapp}
                    onChange={(event) => updateContactField('whatsapp', event.target.value)}
                    error={contactErrors.whatsapp}
                  />
                </div>
                <Input
                  label={tr('العنوان ( عربي )')}
                  id="contact-address-ar"
                  value={contacts.addressAr}
                  onChange={(event) => updateContactField('addressAr', event.target.value)}
                />
                <Input
                  label={tr('العنوان ( English )')}
                  id="contact-address-en"
                  dir="ltr"
                  value={contacts.addressEn}
                  onChange={(event) => updateContactField('addressEn', event.target.value)}
                />
                <div className="settings-card__grid">
                  <Input
                    label={tr('خط العرض (Latitude)')}
                    id="contact-lat"
                    type="number"
                    step="any"
                    dir="ltr"
                    value={contacts.lat}
                    onChange={(event) => updateContactField('lat', event.target.value)}
                    error={contactErrors.lat}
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
                  />
                </div>
              </div>
              <div className="settings-card__footer">
                <Button type="submit" variant="primary" isLoading={updateContactsMutation.isPending}>
                  {tr('حفظ')}
                </Button>
              </div>
            </form>
          ) : (
            <div className="settings-card__body settings-card__body--view">
              <ViewRow label={tr('العنوان')} value={contacts.addressAr} />
              <ViewRow label={tr('البريد الالكتروني')} value={contacts.email} />
              <ViewRow label={tr('رقم الهاتف')} value={contacts.phone} />
              <ViewRow label={tr('رقم الواتساب')} value={contacts.whatsapp} />
            </div>
          )}
        </section>

        <section className="settings-card">
          <div className="settings-card__header">
            <h3 className="settings-card__title">{tr('وسائل التواصل الاجتماعي')}</h3>
            {isEditingSocial ? (
              <button
                type="button"
                className="settings-card__cancel-link"
                onClick={() => {
                  resetSocial();
                  setIsEditingSocial(false);
                }}
              >
                {tr('إلغاء')}
              </button>
            ) : (
              <button
                type="button"
                className="settings-card__edit-btn"
                onClick={() => setIsEditingSocial(true)}
              >
                {tr('تعديل')}
              </button>
            )}
          </div>

          {isEditingSocial ? (
            <form className="settings-card__body settings-card__body--edit" onSubmit={handleSocialSubmit}>
              <div className="settings-card__stack">
                <Input label={tr('فيس بوك')} id="social-facebook" type="url" dir="ltr" value={social.facebook} onChange={(event) => updateSocialField('facebook', event.target.value)} error={socialErrors.facebook} />
                <Input label={tr('تويتر')} id="social-twitter" type="url" dir="ltr" value={social.twitter} onChange={(event) => updateSocialField('twitter', event.target.value)} error={socialErrors.twitter} />
                <Input label={tr('انستجرام')} id="social-instagram" type="url" dir="ltr" value={social.instagram} onChange={(event) => updateSocialField('instagram', event.target.value)} error={socialErrors.instagram} />
                <Input label={tr('يوتيوب')} id="social-youtube" type="url" dir="ltr" value={social.youtube} onChange={(event) => updateSocialField('youtube', event.target.value)} error={socialErrors.youtube} />
              </div>
              <div className="settings-card__footer">
                <Button type="submit" variant="primary" isLoading={updateSocialMutation.isPending}>
                  {tr('حفظ')}
                </Button>
              </div>
            </form>
          ) : (
            <div className="settings-card__body settings-card__body--view">
              <ViewRow label={tr('فيس بوك')} value={social.facebook} />
              <ViewRow label={tr('تويتر')} value={social.twitter} />
              <ViewRow label={tr('انستجرام')} value={social.instagram} />
              <ViewRow label={tr('يوتيوب')} value={social.youtube} />
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
