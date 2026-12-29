import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useI18n } from '@/i18n/useI18n';
import { useToast } from '@/components/feedback/Toast';
import { useAnalyticsSettings, useSaveAnalyticsSettings } from '../hooks/useGoogleAnalytics';
import { MdiIcon } from './MdiIcon';
import { GaSpinner } from './GaSpinner';

interface AnalyticsSettingsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved: () => void;
}

export const AnalyticsSettingsDialog: React.FC<AnalyticsSettingsDialogProps> = ({
  isOpen,
  onClose,
  onSaved,
}) => {
  const { tk } = useI18n();
  const { success, error: toastError } = useToast();
  const settingsQuery = useAnalyticsSettings();
  const saveMutation = useSaveAnalyticsSettings();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const [value, setValue] = useState('');
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [dismissQueryError, setDismissQueryError] = useState(false);
  const [isFetching, setIsFetching] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    setValue('');
    setFieldError(null);
    setApiError(null);
    setDismissQueryError(false);
    setIsFetching(true);
    settingsQuery
      .refetch()
      .catch(() => undefined)
      .finally(() => setIsFetching(false));
    // Only re-run when the dialog opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.max(el.scrollHeight, 119)}px`;
  }, [value, isFetching, isOpen]);

  if (!isOpen) return null;

  const isConfigured = settingsQuery.data?.isConfigured ?? false;
  const queryError =
    settingsQuery.isError && !dismissQueryError
      ? (settingsQuery.error as Error | null)?.message ?? tk('ga_error_fetch')
      : null;
  const alertMessage = apiError ?? queryError;

  const handleRetry = () => {
    setApiError(null);
    setDismissQueryError(false);
    setIsFetching(true);
    settingsQuery
      .refetch()
      .catch(() => undefined)
      .finally(() => setIsFetching(false));
  };

  const clearAlert = () => {
    setApiError(null);
    setDismissQueryError(true);
  };

  const handleSave = async () => {
    const trimmed = value.trim();
    if (!trimmed) {
      setFieldError(tk('ga_settings_base64_required'));
      return;
    }
    setFieldError(null);
    setApiError(null);
    try {
      await saveMutation.mutateAsync(trimmed);
      success(tk('ga_settings_save_success'));
      onSaved();
      onClose();
    } catch (err) {
      const message = err instanceof Error ? err.message : tk('ga_error_fetch');
      setApiError(message);
      toastError(message);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="ga-scrim fixed inset-0 animate-in fade-in"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        className="ga-page ga-dialog relative z-10 w-full transition-all duration-200 animate-in zoom-in-95"
        style={{ maxWidth: 560 }}
      >
        <div className="ga-dialog__header">
          <div className="flex items-center gap-3">
            <span
              className="w-9 h-9 rounded-[10px] ga-tonal flex items-center justify-center shrink-0"
              style={{ color: 'var(--ga-primary)' }}
            >
              <MdiIcon name="cog-outline" size={20} />
            </span>
            <div className="ga-dialog__heading">
              <h3 className="ga-dialog__title">{tk('ga_settings_title')}</h3>
              <p className="ga-dialog__subtitle">{tk('ga_settings_subtitle')}</p>
            </div>
          </div>
          <button
            type="button"
            className="ga-dialog__close"
            aria-label={tk('close')}
            onClick={onClose}
          >
            <MdiIcon name="close" size={20} />
          </button>
        </div>

        <div className="ga-dialog__body">
          {isFetching ? (
            <div className="flex flex-col items-center justify-center py-10">
              <GaSpinner size={36} className="mb-3" />
              <span className="ga-hint">{tk('loading')}</span>
            </div>
          ) : (
            <>
              {alertMessage && (
                <div className="ga-dialog__alert" role="alert">
                  <span className="inline-flex items-center gap-2 text-[12px] font-medium">
                    <MdiIcon name="alert-circle-outline" size={20} />
                    {alertMessage}
                  </span>
                  <button
                    type="button"
                    className="shrink-0 opacity-80 hover:opacity-100"
                    onClick={clearAlert}
                    aria-label={tk('close')}
                  >
                    <MdiIcon name="close" size={18} />
                  </button>
                </div>
              )}

              <div className="ga-panel flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-[14px] font-medium text-[color:var(--ga-fg)]">
                    {tk('ga_settings_status')}:
                  </span>
                  <span
                    className={`ga-pill ${
                      isConfigured ? 'ga-pill--success' : 'ga-pill--warning'
                    }`}
                  >
                    <MdiIcon
                      name={isConfigured ? 'check-circle-outline' : 'alert-circle-outline'}
                      size={15}
                    />
                    {isConfigured ? tk('ga_settings_connected') : tk('ga_settings_disconnected')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleRetry}
                  className="ga-hover-tint inline-flex h-8 items-center gap-1 rounded-lg px-2 text-[12px] font-medium"
                  style={{ color: 'var(--ga-primary)' }}
                >
                  <MdiIcon name="refresh" size={16} />
                  {tk('ga_retry')}
                </button>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="ga-field-label" htmlFor="ga-credentials-base64">
                  {tk('ga_settings_base64_label')}
                </label>
                <div className="relative">
                  <span
                    className="absolute top-3 start-3 pointer-events-none"
                    style={{ color: 'var(--ga-muted)' }}
                  >
                    <MdiIcon name="key-outline" size={18} />
                  </span>
                  <textarea
                    ref={textareaRef}
                    id="ga-credentials-base64"
                    value={value}
                    onChange={(event) => {
                      setValue(event.target.value);
                      setFieldError(null);
                    }}
                    rows={5}
                    placeholder={tk('ga_settings_base64_placeholder')}
                    className="ga-textarea"
                  />
                  {value && (
                    <button
                      type="button"
                      onClick={() => {
                        setValue('');
                        setFieldError(null);
                      }}
                      className="absolute top-2.5 end-2.5 flex h-6 w-6 items-center justify-center rounded-full transition-colors hover:bg-[color:var(--ga-accent)]"
                      style={{ color: 'var(--ga-muted)' }}
                      aria-label={tk('close')}
                    >
                      <MdiIcon name="close-circle" size={18} />
                    </button>
                  )}
                </div>
                <p className="ga-hint">{tk('ga_settings_base64_hint')}</p>
                {fieldError && (
                  <p className="ga-hint" style={{ color: 'var(--ga-error)' }}>
                    {fieldError}
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        {!isFetching && (
          <div className="ga-dialog__footer">
            <button
              type="button"
              className="ga-dialog__btn ga-dialog__btn--outlined"
              onClick={onClose}
              disabled={saveMutation.isPending}
            >
              {tk('cancel')}
            </button>
            <button
              type="button"
              className="ga-dialog__btn ga-dialog__btn--primary"
              onClick={() => void handleSave()}
              disabled={!value.trim() || saveMutation.isPending}
            >
              {saveMutation.isPending ? <GaSpinner size={18} width={2} /> : tk('save')}
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};
