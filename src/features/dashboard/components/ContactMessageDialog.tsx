import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useI18n } from '@/i18n/useI18n';
import type { SupportTicket } from '../services/dashboardService';

const normalizeCreatedAt = (value?: string, time?: string): string => {
  if (!value) return '';
  const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return value;
  return `${match[3]}-${match[2]}-${match[1]}T${time && /^\d{2}:\d{2}$/.test(time) ? time : '00:00'}:00`;
};

const formatDateTime = (value: string, lang: 'ar' | 'en'): string => {
  if (!value) return '—';
  try {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const time = date.toLocaleTimeString(lang === 'ar' ? 'ar-SA' : 'en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
    return `${year}-${month}-${day} ${time}`;
  } catch {
    return String(value);
  }
};

interface ContactMessageDialogProps {
  isOpen: boolean;
  ticket: SupportTicket | null;
  onClose: () => void;
}

export const ContactMessageDialog: React.FC<ContactMessageDialogProps> = ({ isOpen, ticket, onClose }) => {
  const { tk, lang } = useI18n();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !ticket) return null;

  const createdAt = normalizeCreatedAt(ticket.createdAt, ticket.createdAtTime);
  const message = (() => {
    const raw = ticket.message || '';
    if (!raw) return '—';
    if (lang === 'en') {
      return raw
        .replace(/(?:^|\n)\s*الموضوع\s*:\s*/g, (match) =>
          match.startsWith('\n') ? `\n${tk('subject')}: ` : `${tk('subject')}: `
        )
        .replace(/(?:^|\n)\s*اسم الشركة\s*:\s*/g, (match) =>
          match.startsWith('\n') ? `\n${tk('company_name')}: ` : `${tk('company_name')}: `
        );
    }
    return raw
      .replace(/(?:^|\n)\s*Subject\s*:\s*/gi, (match) =>
        match.startsWith('\n') ? `\n${tk('subject')}: ` : `${tk('subject')}: `
      )
      .replace(/(?:^|\n)\s*Company Name\s*:\s*/gi, (match) =>
        match.startsWith('\n') ? `\n${tk('company_name')}: ` : `${tk('company_name')}: `
      );
  })();

  const closeIcon = (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 transition-opacity duration-200"
        style={{ background: 'var(--ds-scrim)' }}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={tk('message_details')}
        className="ds-dialog relative z-10 w-full"
        style={{ maxWidth: 540 }}
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        <div className="ds-dialog__header">
          <h3 className="ds-dialog__title contact-dialog__title">
            <span>{tk('message_details')}</span>
            {ticket.id !== undefined && ticket.id !== null && (
              <span className="ds-pill ds-pill--primary ds-tabular"> #{ticket.id}</span>
            )}
          </h3>
          <button type="button" className="ds-dialog__close" aria-label={tk('close')} onClick={onClose}>
            {closeIcon}
          </button>
        </div>

        <div className="ds-dialog__body">
          <div className="ds-panel contact-dialog__sender-card">
            <div className="contact-dialog__sender-top">
              <div className="contact-dialog__avatar">
                {ticket.name ? ticket.name.charAt(0).toUpperCase() : '?'}
              </div>
              <div className="contact-dialog__sender-meta">
                <h4 className="contact-dialog__sender-name">{ticket.name || '—'}</h4>
                <span className="contact-dialog__date">{formatDateTime(createdAt, lang)}</span>
              </div>
            </div>
            {(ticket.phone || ticket.email) && (
              <div className="ds-info-grid contact-dialog__contact-details">
                {ticket.phone && (
                  <div className="ds-info">
                    <span className="ds-info__label">{tk('phone')}</span>
                    <span className="ds-info__value">
                      <bdi dir="ltr">{ticket.phone}</bdi>
                    </span>
                  </div>
                )}
                {ticket.email && (
                  <div className="ds-info">
                    <span className="ds-info__label">{tk('email')}</span>
                    <span className="ds-info__value">
                      <bdi dir="ltr">{ticket.email}</bdi>
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="ds-field">
            <span className="ds-label">{tk('message')}</span>
            <div className="ds-panel contact-dialog__message-text">{message}</div>
          </div>
        </div>

        <div className="ds-dialog__footer">
          <button type="button" className="ds-btn ds-btn--outline" onClick={onClose}>
            {tk('close')}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
