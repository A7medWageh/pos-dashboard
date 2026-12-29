import React, { useEffect, useState } from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { useToast } from '@/components/feedback/Toast';
import { translateKey } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import { useReorderWebsitePackages } from '../hooks/useWebsitePackages';
import { websitePackageService } from '../services/websitePackageService';
import { WebsitePackageRow } from '../types/websitePackage.types';

export interface PackageReorderDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onReordered: () => void;
}

type DropPosition = 'top' | 'bottom';

const asBool = (value: unknown): boolean => {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') return value === 1;
  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    return ['1', 'true', 'yes', 'y'].includes(normalized);
  }
  return Boolean(value);
};

const rowTitleAr = (row: WebsitePackageRow): string => {
  const source = row.translation?.title ?? row.title;
  if (!source) return '';
  if (typeof source === 'string') return source;
  return source.ar ?? '';
};

const rowTitleEn = (row: WebsitePackageRow): string => {
  const source = row.translation?.title ?? row.title;
  if (!source || typeof source === 'string') return '';
  return source.en ?? '';
};

const CloseIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon: React.FC = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

const DragHandleIcon: React.FC = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="9" cy="5" r="1" />
    <circle cx="9" cy="12" r="1" />
    <circle cx="9" cy="19" r="1" />
    <circle cx="15" cy="5" r="1" />
    <circle cx="15" cy="12" r="1" />
    <circle cx="15" cy="19" r="1" />
  </svg>
);

const ArrowUpIcon: React.FC = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path
      d="M2.5 7.5L6 4L9.5 7.5"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ArrowDownIcon: React.FC = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path
      d="M2.5 4.5L6 8L9.5 4.5"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const PackageReorderDialog: React.FC<PackageReorderDialogProps> = ({
  isOpen,
  onClose,
  onReordered,
}) => {
  const { lang } = useI18n();
  const t = (key: string) => translateKey(lang, key);
  const { success, error: toastError } = useToast();
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  const [rows, setRows] = useState<WebsitePackageRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);
  const [overPosition, setOverPosition] = useState<DropPosition | null>(null);

  const reorderMutation = useReorderWebsitePackages();

  const load = async () => {
    setLoading(true);
    try {
      let items = await websitePackageService.getAllPackages();
      if (!items.length) {
        const first = await websitePackageService.getPackages({ page: 1 });
        items = [...first.items];
        for (let page = 2; page <= first.lastPage; page += 1) {
          const next = await websitePackageService.getPackages({ page });
          items.push(...next.items);
        }
      }
      setRows(
        [...items].sort((a, b) => {
          const orderA = Number(a.order ?? 0);
          const orderB = Number(b.order ?? 0);
          return orderA !== orderB ? orderA - orderB : (Number(b.id) || 0) - (Number(a.id) || 0);
        })
      );
    } catch (caught) {
      console.error('Failed to load packages for reorder', caught);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const save = async (backup?: WebsitePackageRow[]) => {
    if (!rows.length) return;
    setSaving(true);
    const payload = rows.map((row, index) => ({ id: Number(row.id), order: index + 1 }));
    try {
      await reorderMutation.mutateAsync(payload);
      success(t('packages_reordered_successfully'));
      onReordered();
      await load();
    } catch (caught) {
      const response = (
        caught as {
          response?: { status?: number; data?: { message?: string; custom_code?: number } };
        } | null
      )?.response;
      const message =
        response?.status === 400 || response?.data?.custom_code === 4000
          ? t('reorder_error_invalid')
          : t('reorder_error_generic');
      toastError(message);
      if (backup) setRows([...backup]);
    } finally {
      setSaving(false);
    }
  };

  const resetDrag = () => {
    setDragIndex(null);
    setOverIndex(null);
    setOverPosition(null);
  };

  const handleDragStart = (index: number, event: React.DragEvent<HTMLDivElement>) => {
    if (saving) return;
    setDragIndex(index);
    if (event.dataTransfer) {
      event.dataTransfer.effectAllowed = 'move';
      event.dataTransfer.setData('text/plain', String(index));
    }
    event.currentTarget.classList.add('is-dragging');
  };

  const handleDragOver = (index: number, event: React.DragEvent<HTMLDivElement>) => {
    if (dragIndex === null || dragIndex === index) return;
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
    const rect = event.currentTarget.getBoundingClientRect();
    const position: DropPosition =
      event.clientY - rect.top < rect.height / 2 ? 'top' : 'bottom';
    setOverIndex(index);
    setOverPosition(position);
  };

  const handleDragLeave = (index: number, event: React.DragEvent<HTMLDivElement>) => {
    const related = event.relatedTarget as Node | null;
    if (event.currentTarget.contains(related)) return;
    if (overIndex === index) {
      setOverIndex(null);
      setOverPosition(null);
    }
  };

  const handleDrop = async (index: number, event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const source = dragIndex;
    const position = overPosition;
    resetDrag();
    if (source === null || source === index || !position) return;
    const original = [...rows];
    const [moved] = rows.splice(source, 1);
    if (!moved) return;
    const target = original[index];
    if (!target) return;
    const targetIndex = rows.findIndex((row) => row.id === target.id);
    const insertAt = position === 'top' ? targetIndex : targetIndex + 1;
    rows.splice(insertAt, 0, moved);
    setRows([...rows]);
    await save(original);
  };

  const moveUp = async (index: number) => {
    if (index <= 0 || saving) return;
    const original = [...rows];
    const [moved] = rows.splice(index, 1);
    if (!moved) return;
    rows.splice(index - 1, 0, moved);
    setRows([...rows]);
    await save(original);
  };

  const moveDown = async (index: number) => {
    if (index >= rows.length - 1 || saving) return;
    const original = [...rows];
    const [moved] = rows.splice(index, 1);
    if (!moved) return;
    rows.splice(index + 1, 0, moved);
    setRows([...rows]);
    await save(original);
  };

  const close = () => {
    if (saving) return;
    onClose();
  };

  return (
    <DsDialog
      isOpen={isOpen}
      onClose={close}
      maxWidth={588}
      persistent
      scrollStrategy="none"
      dir={dir}
    >
      <div className="ds-dialog__header">
        <h3 className="ds-dialog__title">{t('reorder_packages')}</h3>
        <button
          type="button"
          className="ds-dialog__close"
          aria-label={t('close')}
          disabled={saving}
          onClick={close}
        >
          <CloseIcon />
        </button>
      </div>

      <div className="ds-dialog__body">
        <div className="reorder-dialog__info">
          <div className="reorder-dialog__info-icon">
            <InfoIcon />
          </div>
          <div className="reorder-dialog__info-text">
            <h5 className="reorder-dialog__info-title">{t('reorder_packages_title')}</h5>
            <p className="reorder-dialog__info-desc">{t('reorder_packages_subtitle')}</p>
          </div>
        </div>

        {loading ? (
          <div className="d-flex justify-center align-center py-10">
            <span className="ds-spinner pkg-reorder__spinner" />
          </div>
        ) : rows.length === 0 ? (
          <div className="ds-hint text-center py-8">{t('no_packages_to_reorder')}</div>
        ) : (
          <div className="reorder-dialog__list">
            {rows.map((row, index) => (
              <div
                key={String(row.id)}
                draggable={!saving}
                className={[
                  'reorder-card',
                  dragIndex === index ? 'is-dragging' : '',
                  overIndex === index && overPosition === 'top' ? 'drop-top' : '',
                  overIndex === index && overPosition === 'bottom' ? 'drop-bottom' : '',
                  saving ? 'is-saving' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onDragStart={(event) => handleDragStart(index, event)}
                onDragOver={(event) => handleDragOver(index, event)}
                onDragLeave={(event) => handleDragLeave(index, event)}
                onDrop={(event) => void handleDrop(index, event)}
                onDragEnd={resetDrag}
              >
                <div className="reorder-card__right">
                  <div className="reorder-card__drag-handle" title={t('drag_to_reorder')}>
                    <DragHandleIcon />
                  </div>
                  <div className="reorder-card__order-badge">{index + 1}</div>
                  <div className="reorder-card__info">
                    <h4 className="reorder-card__title-ar">{rowTitleAr(row)}</h4>
                    <div className="reorder-card__meta-row">
                      {rowTitleEn(row) ? (
                        <span className="reorder-card__title-en" dir="ltr">
                          {rowTitleEn(row)}
                        </span>
                      ) : null}
                      {row.period ? (
                        <span className="reorder-card__period-badge">
                          {row.period === 'year' ? t('year') : t('month')}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>

                <div className="reorder-card__left">
                  <div
                    className={`ds-pill${asBool(row.is_active) ? ' ds-pill--success' : ''}`}
                  >
                    <span className="ds-pill__dot" />
                    <span>{asBool(row.is_active) ? t('active') : t('inactive')}</span>
                  </div>
                  <div className="reorder-card__arrows">
                    <button
                      type="button"
                      className="reorder-card__arrow-btn"
                      disabled={index === 0 || saving}
                      aria-label={t('move_up')}
                      title={t('move_up')}
                      onClick={(event) => {
                        event.stopPropagation();
                        void moveUp(index);
                      }}
                    >
                      <ArrowUpIcon />
                    </button>
                    <button
                      type="button"
                      className="reorder-card__arrow-btn"
                      disabled={index === rows.length - 1 || saving}
                      aria-label={t('move_down')}
                      title={t('move_down')}
                      onClick={(event) => {
                        event.stopPropagation();
                        void moveDown(index);
                      }}
                    >
                      <ArrowDownIcon />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="ds-dialog__footer">
        <button
          type="button"
          className="ds-btn ds-btn--outline"
          disabled={saving}
          onClick={close}
        >
          {t('close')}
        </button>
        <button
          type="button"
          className="ds-btn ds-btn--primary"
          disabled={saving || loading || rows.length === 0}
          onClick={() => void save()}
        >
          {saving ? <span className="ds-spinner ds-spinner--sm" /> : null}
          <span>{t('save_order')}</span>
        </button>
      </div>
    </DsDialog>
  );
};
