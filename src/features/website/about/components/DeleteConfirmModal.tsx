import React from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { translateKey } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  itemLabel?: string;
  onConfirm: () => void;
  isLoading?: boolean;
  icon?: React.ReactNode;
}

const CloseIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const WarningIcon: React.FC = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 9V14M12 17.5V18M10.29 3.86L1.82 18C1.64537 18.3024 1.55296 18.6453 1.55199 18.9945C1.55101 19.3437 1.64151 19.6871 1.81445 19.9905C1.98738 20.2939 2.23675 20.5467 2.53771 20.7239C2.83867 20.901 3.1805 20.9962 3.53 21H20.47C20.8195 20.9962 21.1613 20.901 21.4623 20.7239C21.7633 20.5467 22.0126 20.2939 22.1856 19.9905C22.3585 19.6871 22.449 19.3437 22.448 18.9945C22.447 18.6453 22.3546 18.3024 22.18 18L13.71 3.86C13.5317 3.56611 13.2807 3.32313 12.9812 3.15449C12.6817 2.98585 12.3437 2.89746 12 2.89746C11.6563 2.89746 11.3183 2.98585 11.0188 3.15449C10.7193 3.32313 10.4683 3.56611 10.29 3.86Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TrashIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M11.0833 4.08333L10.5776 11.1662C10.5566 11.4605 10.4249 11.736 10.209 11.9371C9.99304 12.1382 9.70891 12.25 9.41383 12.25H4.58616C4.29108 12.25 4.00695 12.1382 3.79101 11.9371C3.57507 11.736 3.44336 11.4605 3.42241 11.1662L2.91666 4.08333M5.83333 6.41667V9.91667M8.16666 6.41667V9.91667M8.74999 4.08333V2.33333C8.74999 2.17862 8.68854 2.03025 8.57914 1.92085C8.46974 1.81146 8.32137 1.75 8.16666 1.75H5.83333C5.67862 1.75 5.53025 1.81146 5.42085 1.92085C5.31145 2.03025 5.24999 2.17862 5.24999 2.33333V4.08333M2.33333 4.08333H11.6667"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  isOpen,
  onClose,
  itemLabel,
  onConfirm,
  isLoading = false,
  icon,
}) => {
  const { lang } = useI18n();
  const t = (key: string, fallback: string) => translateKey(lang, key) || fallback;
  const question = t('confirm_delete_user_question', 'هل أنت متأكد من حذف "{name}"؟').replace(
    '{name}',
    itemLabel ?? ''
  );

  return (
    <DsDialog
      isOpen={isOpen}
      onClose={onClose}
      maxWidth={420}
      persistent
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="ds-dialog__header">
        <h3 className="ds-dialog__title">{t('confirm_delete', 'تأكيد الحذف')}</h3>
        <button
          type="button"
          className="ds-dialog__close"
          aria-label={t('close', 'إغلاق')}
          onClick={onClose}
        >
          <CloseIcon />
        </button>
      </div>

      <form
        className="ds-dialog__form"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          onConfirm();
        }}
      >
        <div className="ds-dialog__body">
          <div className="ds-confirm">
            <div className="ds-confirm__icon">{icon ?? <WarningIcon />}</div>
            <h4 className="ds-confirm__title">{question}</h4>
            <p className="ds-confirm__text">{t('action_cannot_be_undone', 'لا يمكن التراجع عن هذا الإجراء.')}</p>
          </div>
        </div>

        <div className="ds-dialog__footer">
          <button type="button" className="ds-btn ds-btn--outline" onClick={onClose}>
            {t('cancel', 'إلغاء')}
          </button>
          <button type="submit" className="ds-btn ds-btn--destructive" disabled={isLoading}>
            <TrashIcon />
            <span>{isLoading ? t('loading', 'جاري التحميل...') : t('delete', 'حذف')}</span>
          </button>
        </div>
      </form>
    </DsDialog>
  );
};
