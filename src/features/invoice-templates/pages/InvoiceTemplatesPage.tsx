import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { PageHeader } from '@/components/layout/PageHeader';
import { DsDialog } from '@/components/ui/DsDialog';
import { useToast } from '@/components/feedback/Toast';
import { useI18n } from '@/i18n/useI18n';
import { translateKey } from '@/i18n';
import { useAuthStore } from '@/features/auth/store/authStore';
import { AuthUser } from '@/features/auth/types/auth.types';
import { ApiError } from '@/services/api/types';
import {
  invoiceTemplateService,
  extractImageErrors,
  firstImageError,
  isValidationError,
} from '../services/invoiceTemplateService';
import { InvoiceTemplate, InvoiceTemplateUploadItem } from '../types/invoiceTemplate.types';
import '../invoiceTemplates.css';

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/gif',
  'image/svg+xml',
  'image/webp',
];

type StoredUser = AuthUser & { permissions?: unknown };

const collectPermissions = (user: StoredUser | null): string[] => {
  const permissions: string[] = [];
  const readFrom = (raw: string | null) => {
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw) as { permissions?: unknown };
      if (Array.isArray(parsed.permissions)) {
        permissions.push(...parsed.permissions.map((value) => String(value)));
      }
    } catch {
      // Ignore malformed storage entries.
    }
  };
  readFrom(localStorage.getItem('userData'));
  readFrom(localStorage.getItem('user'));
  if (user) readFrom(JSON.stringify(user));
  try {
    const abilities = JSON.parse(localStorage.getItem('userAbilities') || '[]') as Array<{
      action?: string;
      subject?: string;
    }>;
    if (Array.isArray(abilities)) {
      for (const ability of abilities) {
        if (ability.action && ability.subject) {
          permissions.push(`${ability.action}_${ability.subject}`);
        }
      }
    }
  } catch {
    // Ignore malformed storage entries.
  }
  return permissions;
};

const canManageTemplates = (permissions: string[]): boolean => {
  if (permissions.length === 0) return true;
  return permissions.some((permission) => {
    const value = permission.toLowerCase();
    return (
      value.includes('sales_invoice_template') ||
      value.includes('view_sales_invoice_templates_link_in_sidebar') ||
      value === 'update_setting' ||
      value === 'create_setting' ||
      value === 'delete_setting' ||
      value.includes('update_setting') ||
      value.includes('create_setting')
    );
  });
};

const errorMessage = (err: unknown, fallback: string): string => {
  const message = (err as ApiError | Error | undefined)?.message;
  return typeof message === 'string' && message.trim() !== '' ? message : fallback;
};

export const InvoiceTemplatesPage: React.FC = () => {
  const { lang, isRtl, tk } = useI18n();
  const { success, error: toastError } = useToast();
  const authUser = useAuthStore((state) => state.user);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [templates, setTemplates] = useState<InvoiceTemplate[]>([]);
  const [activeName, setActiveName] = useState('');
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [uploadItems, setUploadItems] = useState<InvoiceTemplateUploadItem[]>([]);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadItemsRef = useRef<InvoiceTemplateUploadItem[]>([]);
  uploadItemsRef.current = uploadItems;

  const canManage = canManageTemplates(collectPermissions(authUser as StoredUser | null));

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await invoiceTemplateService.getTemplates();
      setTemplates(data.templates);
      setActiveName(data.activeName);
    } catch (err) {
      toastError(errorMessage(err, translateKey(lang, 'something_went_wrong')));
    } finally {
      setLoading(false);
    }
  }, [lang, toastError]);

  useEffect(() => {
    void load();
  }, [load]);

  const revokePreviews = useCallback((items: InvoiceTemplateUploadItem[]) => {
    items.forEach((item) => URL.revokeObjectURL(item.preview));
  }, []);

  useEffect(() => () => revokePreviews(uploadItemsRef.current), [revokePreviews]);

  const isActive = (template: InvoiceTemplate): boolean => {
    if (template.isDefault) return true;
    const current = activeName.trim();
    return current === '' ? template.name === '1' : template.name === current;
  };

  const handleSetDefault = async (template: InvoiceTemplate) => {
    if (saving || deletingId === template.id) return;
    setSaving(true);
    try {
      const message = await invoiceTemplateService.setDefaultTemplate(template.name);
      setActiveName(template.name);
      success(message);
      await load();
    } catch (err) {
      toastError(errorMessage(err, tk('something_went_wrong')));
    } finally {
      setSaving(false);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    const selected = input.files;
    if (!selected || selected.length === 0) return;
    setFormErrors({});

    const items: InvoiceTemplateUploadItem[] = [];
    for (const file of Array.from(selected)) {
      if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
        toastError(tk('invoice_template_invalid_image_type'));
        continue;
      }
      if (file.size > MAX_IMAGE_SIZE) {
        toastError(tk('invoice_template_image_max_size'));
        continue;
      }
      items.push({ file, preview: URL.createObjectURL(file), templateNumber: '' });
    }
    input.value = '';

    if (items.length > 0) {
      revokePreviews(uploadItemsRef.current);
      setUploadItems(items);
      setIsUploadOpen(true);
    }
  };

  const closeUploadDialog = () => {
    setIsUploadOpen(false);
    revokePreviews(uploadItemsRef.current);
    setUploadItems([]);
    setFormErrors({});
  };

  const updateTemplateNumber = (index: number, value: string) => {
    setUploadItems((previous) =>
      previous.map((item, itemIndex) =>
        itemIndex === index ? { ...item, templateNumber: value } : item
      )
    );
  };

  const handleUpload = async () => {
    if (uploadItems.length === 0 || uploading) return;
    setUploading(true);
    setFormErrors({});
    try {
      const message = await invoiceTemplateService.uploadPreviews(
        uploadItems.map((item) => item.file),
        uploadItems.map((item) => item.templateNumber.trim() || undefined)
      );
      success(message);
      closeUploadDialog();
      await load();
    } catch (err) {
      if (isValidationError(err)) {
        const imageErrors = extractImageErrors(err);
        setFormErrors(imageErrors);
        const firstError = firstImageError(imageErrors);
        if (firstError) toastError(firstError);
      } else {
        toastError(errorMessage(err, tk('something_went_wrong')));
      }
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (template: InvoiceTemplate) => {
    if (deletingId !== null) return;
    setDeletingId(template.id);
    try {
      const message = await invoiceTemplateService.deletePreview(template.id);
      success(message);
      await load();
    } catch (err) {
      toastError(errorMessage(err, tk('something_went_wrong')));
    } finally {
      setDeletingId(null);
    }
  };

  const imageAlert = firstImageError(formErrors);

  return (
    <section className="invoice-templates-page">
      <PageHeader
        title={tk('sales_invoice_templates')}
        breadcrumbs={[tk('home'), tk('website'), tk('sales_invoice_templates')]}
        actionLabel={canManage ? tk('invoice_template_upload_previews') : undefined}
        onAction={triggerUpload}
      />

      <input
        ref={fileInputRef}
        type="file"
        className="d-none"
        accept={ACCEPTED_IMAGE_TYPES.join(',')}
        multiple
        onChange={handleFileChange}
      />

      <div className="invoice-templates-page__content">
        <div className="invoice-templates-card">
          <div className="invoice-templates-card__toolbar">
            <div className="invoice-templates-card__toolbar-info">
              <span className="invoice-templates-card__count">
                {templates.length} {tk('available_templates')}
              </span>
              {activeName ? (
                <span className="invoice-templates-card__active-hint">
                  {tk('active_template')}: <strong>{tk('template')} #{activeName}</strong>
                </span>
              ) : null}
            </div>
            {canManage ? (
              <button
                type="button"
                className="invoice-templates-card__upload-btn"
                disabled={loading || uploading}
                onClick={triggerUpload}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
                <span>{tk('invoice_template_upload_previews')}</span>
              </button>
            ) : null}
          </div>

          {loading ? (
            <div className="invoice-templates-loading">
              <span className="invoice-templates-loader" aria-hidden="true" />
            </div>
          ) : templates.length > 0 ? (
            <div className="invoice-templates-grid">
              {templates.map((template) => {
                const active = isActive(template);
                return (
                  <div
                    key={template.id}
                    className={`template-card${active ? ' template-card--selected' : ''}`}
                    onClick={() => void handleSetDefault(template)}
                  >
                    <div className="template-card__preview">
                      {template.image ? (
                        <img src={template.image} alt="" className="template-card__img" />
                      ) : null}
                      {active ? (
                        <div className="template-card__badge">
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          <span>{tk('invoice_template_default')}</span>
                        </div>
                      ) : null}
                      {canManage ? (
                        <button
                          type="button"
                          className="template-card__delete-btn"
                          title={tk('delete')}
                          aria-label={tk('delete')}
                          disabled={deletingId === template.id}
                          onClick={(event) => {
                            event.stopPropagation();
                            void handleDelete(template);
                          }}
                        >
                          {deletingId === template.id ? (
                            <span className="template-card__spinner" />
                          ) : (
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                            </svg>
                          )}
                        </button>
                      ) : null}
                    </div>
                    <div className="template-card__info">
                      <span className="template-card__name">
                        {tk('invoice_template_number')}: {template.name}
                      </span>
                      <div>
                        {active ? (
                          <span className="template-card__status-active">{tk('selected')}</span>
                        ) : (
                          <span className="template-card__status-inactive">
                            {tk('click_to_select')}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="invoice-templates-card__empty">
              <div className="invoice-templates-card__empty-icon">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
              </div>
              <p className="invoice-templates-card__empty-text">
                {tk('invoice_template_empty_list')}
              </p>
              {canManage ? (
                <button
                  type="button"
                  className="invoice-templates-card__empty-upload-btn"
                  onClick={triggerUpload}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                  <span>{tk('invoice_template_upload_previews')}</span>
                </button>
              ) : null}
            </div>
          )}
        </div>
      </div>

      {saving &&
        createPortal(
          <div className="invoice-templates-saving-overlay" role="presentation">
            <div className="invoice-templates-saving-overlay__backdrop" />
            <span className="invoice-templates-saving-overlay__spinner" aria-hidden="true" />
          </div>,
          document.body
        )}

      {isUploadOpen && (
        <UploadPreviewsDialog
          dir={isRtl ? 'rtl' : 'ltr'}
          items={uploadItems}
          imageAlert={imageAlert}
          uploading={uploading}
          onClose={closeUploadDialog}
          onSubmit={() => void handleUpload()}
          onNumberChange={updateTemplateNumber}
        />
      )}
    </section>
  );
};

interface UploadPreviewsDialogProps {
  dir: 'rtl' | 'ltr';
  items: InvoiceTemplateUploadItem[];
  imageAlert?: string;
  uploading: boolean;
  onClose: () => void;
  onSubmit: () => void;
  onNumberChange: (index: number, value: string) => void;
}

const UploadPreviewsDialog: React.FC<UploadPreviewsDialogProps> = ({
  dir,
  items,
  imageAlert,
  uploading,
  onClose,
  onSubmit,
  onNumberChange,
}) => {
  const { tk } = useI18n();

  return (
    <DsDialog isOpen onClose={onClose} maxWidth={600} persistent dir={dir} className="invoice-upload-dialog">
          <div className="invoice-upload-dialog__header">
            <div className="invoice-upload-dialog__header-info">
              <div className="invoice-upload-dialog__header-icon">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
              </div>
              <h3 className="invoice-upload-dialog__title">
                {tk('invoice_template_upload_previews')}
              </h3>
            </div>
            <button
              type="button"
              className="invoice-upload-dialog__close-btn"
              aria-label={tk('close')}
              disabled={uploading}
              onClick={onClose}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <div className="invoice-upload-dialog__body">
            {imageAlert ? (
              <div className="invoice-upload-dialog__alert" role="alert">
                {imageAlert}
              </div>
            ) : null}
            <div className="invoice-upload-dialog__items">
              {items.map((item, index) => (
                <div key={index} className="invoice-upload-dialog__item">
                  <div className="invoice-upload-dialog__thumb-wrap">
                    <img src={item.preview} alt="preview" className="invoice-upload-dialog__thumb" />
                  </div>
                  <div className="invoice-upload-dialog__item-info">
                    <p className="invoice-upload-dialog__filename">{item.file.name}</p>
                    <div className="invoice-upload-dialog__input-field">
                      <label className="invoice-upload-dialog__label">
                        {tk('invoice_template_number_optional')}
                      </label>
                      <input
                        type="text"
                        className="invoice-upload-dialog__input"
                        value={item.templateNumber}
                        placeholder={tk('invoice_template_number_placeholder')}
                        onChange={(event) => onNumberChange(index, event.target.value)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="invoice-upload-dialog__footer">
            <button
              type="button"
              className="invoice-upload-dialog__btn-submit"
              disabled={uploading}
              onClick={onSubmit}
            >
              {uploading ? (
                <span className="invoice-upload-dialog__spinner" />
              ) : (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
              )}
              <span>{tk('upload')}</span>
            </button>
            <button
              type="button"
              className="invoice-upload-dialog__btn-cancel"
              disabled={uploading}
              onClick={onClose}
            >
              {tk('cancel')}
            </button>
          </div>
    </DsDialog>
  );
};
