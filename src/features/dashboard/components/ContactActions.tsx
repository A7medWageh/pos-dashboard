import React from 'react';
import { useI18n } from '@/i18n/useI18n';
import { useToast } from '@/components/feedback/Toast';
import { MdiIcon } from '@/components/ui/MdiIcon';

const COUNTRY_PREFIX = /^(966|971|965|974|973|968|962|20)0/;

const whatsappUrl = (phone: string | null): string => {
  if (!phone) return '';
  const digits = phone.replace(/\D/g, '').replace(COUNTRY_PREFIX, '$1');
  return digits ? `https://wa.me/${digits}` : '';
};

const legacyCopy = (value: string): boolean => {
  const area = document.createElement('textarea');
  area.value = value;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  }
  document.body.removeChild(area);
  return copied;
};

interface ContactActionsProps {
  phone?: string | null;
  email?: string | null;
  subtle?: boolean;
}

export const ContactActions: React.FC<ContactActionsProps> = ({ phone, email, subtle = false }) => {
  const { tk } = useI18n();
  const { success, error } = useToast();

  if (!phone && !email) return null;

  const wa = whatsappUrl(phone ?? null);

  const copyPhone = async () => {
    if (!phone) return;
    let copied = false;
    try {
      await navigator.clipboard.writeText(phone);
      copied = true;
    } catch {
      copied = legacyCopy(phone);
    }
    if (copied) success(tk('copied'));
    else error(tk('copy_failed'));
  };

  return (
    <span className={`contact-actions${subtle ? ' contact-actions--subtle' : ''}`}>
      {wa && (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-actions__btn contact-actions__btn--wa"
          aria-label={`${tk('whatsapp')} ${phone}`}
          data-tip={tk('whatsapp')}
          onClick={(e) => e.stopPropagation()}
        >
          <MdiIcon icon="whatsapp" size={16} />
        </a>
      )}
      {phone && (
        <a
          href={`tel:${phone}`}
          className="contact-actions__btn"
          aria-label={`${tk('call')} ${phone}`}
          data-tip={tk('call')}
          onClick={(e) => e.stopPropagation()}
        >
          <MdiIcon icon="phone-outline" size={16} />
        </a>
      )}
      {phone && (
        <button
          type="button"
          className="contact-actions__btn"
          aria-label={tk('copy_phone')}
          data-tip={tk('copy_phone')}
          onClick={(e) => {
            e.stopPropagation();
            void copyPhone();
          }}
        >
          <MdiIcon icon="content-copy" size={15} />
        </button>
      )}
      {email && (
        <a
          href={`mailto:${email}`}
          className="contact-actions__btn"
          aria-label={`${tk('email')} ${email}`}
          data-tip={email}
          onClick={(e) => e.stopPropagation()}
        >
          <MdiIcon icon="email-outline" size={16} />
        </a>
      )}
    </span>
  );
};
