import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { tr } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import { ADVANTAGE_ICONS, AdvantageIconDef } from '../iconData';
import { normalizeIconName } from '../iconUtils';
import { AdvantageIcon } from './AdvantageIcon';

interface CategoryDef {
  id: string;
  titleAr: string;
  titleEn: string;
}

const CATEGORIES: CategoryDef[] = [
  { id: 'all', titleAr: 'الكل', titleEn: 'All' },
  { id: 'features', titleAr: 'ميزات وشارات', titleEn: 'Features' },
  { id: 'pos', titleAr: 'نقاط بيع وتجارة', titleEn: 'POS & Store' },
  { id: 'tech', titleAr: 'أجهزة وتقنية', titleEn: 'Devices & Tech' },
  { id: 'analytics', titleAr: 'إحصائيات ومالية', titleEn: 'Analytics' },
  { id: 'users', titleAr: 'مستخدمين وخدمة', titleEn: 'Users & Team' },
  { id: 'security', titleAr: 'أمان وإعدادات', titleEn: 'Security & Tools' },
];

function customIconName(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  return normalizeIconName(trimmed) || (trimmed.startsWith('mdi:') ? trimmed : `mdi:${trimmed}`);
}

export interface AdvantageIconPickerProps {
  value: string;
  onChange: (value: string) => void;
  hasError?: boolean;
  placeholder?: string;
}

export const AdvantageIconPicker: React.FC<AdvantageIconPickerProps> = ({
  value,
  onChange,
  hasError = false,
  placeholder,
}) => {
  const { lang } = useI18n();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [manual, setManual] = useState('');
  const [menuBox, setMenuBox] = useState<{ top: number; left?: number; right?: number; width: number; maxHeight: number } | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setSearch('');
      setManual('');
      const rect = triggerRef.current?.getBoundingClientRect();
      if (rect) {
        // Live menu is a 440px overlay anchored to the dialog body edge; it
        // covers its own trigger and is capped at 24px from the viewport.
        const body = triggerRef.current?.closest('.ds-dialog__body');
        const field = triggerRef.current?.closest('.ds-field');
        const bodyRect = body?.getBoundingClientRect();
        const fieldRect = field?.getBoundingClientRect();
        const width = Math.min(440, window.innerWidth - 24);
        const top = fieldRect ? fieldRect.top - 3 : rect.top - 27;
        const maxHeight = Math.max(220, window.innerHeight - 24);
        if (lang === 'ar') {
          const right = bodyRect
            ? window.innerWidth - bodyRect.right + 1
            : window.innerWidth - rect.right + 15;
          setMenuBox({ top, right: Math.max(12, right), width, maxHeight });
        } else {
          const left = bodyRect ? bodyRect.left + 1 : rect.left - 15;
          setMenuBox({
            top,
            left: Math.min(Math.max(12, left), window.innerWidth - width - 12),
            width,
            maxHeight,
          });
        }
      }
    } else {
      setMenuBox(null);
    }
  }, [open, lang]);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (rootRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      setOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const handleViewportChange = () => setOpen(false);
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleViewportChange);
    window.addEventListener('scroll', handleViewportChange, true);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleViewportChange);
      window.removeEventListener('scroll', handleViewportChange, true);
    };
  }, [open]);

  const displayValue = value.trim() ? normalizeIconName(value) || value : '';
  const customName = customIconName(search) || customIconName(manual);
  const manualPreview = customIconName(manual) || 'mdi:help-circle-outline';

  const filtered = useMemo<AdvantageIconDef[]>(() => {
    const term = search.trim().toLowerCase();
    return ADVANTAGE_ICONS.filter((icon) => {
      if (category !== 'all' && icon.category !== category) return false;
      if (!term) return true;
      return (
        icon.name.toLowerCase().includes(term) ||
        icon.titleAr.toLowerCase().includes(term) ||
        icon.titleEn.toLowerCase().includes(term) ||
        icon.keywords.toLowerCase().includes(term)
      );
    });
  }, [search, category]);

  const chooseIcon = (name: string) => {
    onChange(name);
    setOpen(false);
  };

  const applyTyped = () => {
    const typed = search.trim() || manual.trim();
    if (!typed) return;
    onChange(normalizeIconName(typed) || (typed.startsWith('mdi:') ? typed : `mdi:${typed}`));
    setSearch('');
    setManual('');
    setOpen(false);
  };

  const applyManual = () => {
    const typed = manual.trim();
    if (!typed) return;
    onChange(normalizeIconName(typed) || (typed.startsWith('mdi:') ? typed : `mdi:${typed}`));
    setManual('');
    setSearch('');
    setOpen(false);
  };

  const clearSelection = (event: React.MouseEvent) => {
    event.stopPropagation();
    onChange('');
  };

  return (
    <div
      className="advantage-icon-picker"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      ref={rootRef}
    >
      <div
        ref={triggerRef}
        className={[
          'advantage-icon-picker__trigger',
          hasError ? 'advantage-icon-picker__trigger--error' : '',
          open ? 'advantage-icon-picker__trigger--active' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        onClick={() => setOpen((current) => !current)}
      >
        <div className="advantage-icon-picker__preview-badge">
          {displayValue ? (
            <AdvantageIcon icon={displayValue} size={20} />
          ) : (
            <AdvantageIcon
              icon="image-search-outline"
              size={18}
              className="advantage-icon-picker__placeholder-icon"
            />
          )}
        </div>
        <div className="advantage-icon-picker__value-text">
          {value ? (
            <span className="advantage-icon-picker__name" dir="ltr">
              {value}
            </span>
          ) : (
            <span className="advantage-icon-picker__placeholder">
              {placeholder || tr('اختر أيقونة أو اكتب اسمها...')}
            </span>
          )}
        </div>
        <div className="advantage-icon-picker__actions">
          {value ? (
            <button
              type="button"
              className="advantage-icon-picker__clear-btn"
              title={tr('مسح')}
              onClick={clearSelection}
            >
              <AdvantageIcon icon="close" size={14} />
            </button>
          ) : null}
          <AdvantageIcon
            icon="chevron-down"
            size={18}
            className={[
              'advantage-icon-picker__chevron',
              open ? 'advantage-icon-picker__chevron--open' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          />
        </div>
      </div>

      {open && menuBox
        ? createPortal(
            <div
              ref={menuRef}
              className="advantage-icon-picker__menu"
              style={{
                position: 'fixed',
                top: menuBox.top,
                left: menuBox.left,
                right: menuBox.right,
                width: menuBox.width,
                maxHeight: menuBox.maxHeight,
                zIndex: 3200,
              }}
            >
              <div className="advantage-icon-dropdown" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          <div className="advantage-icon-dropdown__search-box">
            <div className="advantage-icon-dropdown__search-input-wrap">
              <AdvantageIcon
                icon="magnify"
                size={18}
                className="advantage-icon-dropdown__search-icon"
              />
              <input
                type="text"
                className="advantage-icon-dropdown__search-input"
                placeholder={tr('ابحث باسم الأيقونة أو المعنى (مثل: star, store)...')}
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault();
                    applyTyped();
                  }
                }}
              />
              {search ? (
                <button
                  type="button"
                  className="advantage-icon-dropdown__clear-search"
                  onClick={() => setSearch('')}
                >
                  <AdvantageIcon icon="close" size={14} />
                </button>
              ) : null}
            </div>
          </div>

          {search.trim() ? (
            <div className="advantage-icon-dropdown__custom-action">
              <div className="advantage-icon-dropdown__custom-preview">
                <AdvantageIcon icon={customName} size={20} className="text-primary" />
                <span className="advantage-icon-dropdown__custom-name" dir="ltr">
                  {customName}
                </span>
              </div>
              <button
                type="button"
                className="advantage-icon-dropdown__custom-btn"
                onClick={applyTyped}
              >
                <AdvantageIcon icon="check" size={14} className="me-1" />
                <span>{tr('استخدام هذا الاسم')}</span>
              </button>
            </div>
          ) : null}

          <div className="advantage-icon-dropdown__categories">
            {CATEGORIES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={[
                  'advantage-icon-dropdown__cat-pill',
                  category === item.id ? 'advantage-icon-dropdown__cat-pill--active' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => setCategory(item.id)}
              >
                {lang === 'ar' ? item.titleAr : item.titleEn}
              </button>
            ))}
          </div>

          <div className="advantage-icon-dropdown__grid-container">
            {filtered.length > 0 ? (
              <div className="advantage-icon-dropdown__grid">
                {filtered.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    className={[
                      'advantage-icon-dropdown__icon-btn',
                      value === item.name ? 'advantage-icon-dropdown__icon-btn--selected' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    title={`${lang === 'ar' ? item.titleAr : item.titleEn} (${item.name})`}
                    onClick={() => chooseIcon(item.name)}
                  >
                    <AdvantageIcon icon={item.name} size={22} />
                  </button>
                ))}
              </div>
            ) : (
              <div className="advantage-icon-dropdown__empty">
                <AdvantageIcon
                  icon="information-outline"
                  size={28}
                  className="mb-1 text-medium-emphasis"
                />
                <p className="mb-2 text-sm text-medium-emphasis">
                  {tr('لم نجد أيقونة مطابقة لهذا البحث')}
                </p>
                <button
                  type="button"
                  className="advantage-icon-dropdown__empty-btn"
                  onClick={applyTyped}
                >
                  <AdvantageIcon icon={customName} size={18} className="me-1" />
                  <span>
                    {tr('استخدام الاسم:')} <strong>{customName}</strong>
                  </span>
                </button>
              </div>
            )}
          </div>

          <div className="advantage-icon-dropdown__footer">
            <div className="advantage-icon-dropdown__manual-box">
              <span className="advantage-icon-dropdown__manual-label">
                {tr('أو أضف اسم أيقونة يدوياً من المكتبة:')}
              </span>
              <div className="advantage-icon-dropdown__manual-input-wrap">
                <div className="advantage-icon-dropdown__manual-preview">
                  <AdvantageIcon icon={manualPreview} size={18} className="text-primary" />
                </div>
                <input
                  type="text"
                  className="advantage-icon-dropdown__manual-input"
                  placeholder={lang === 'ar' ? 'mdi:store أو rocket...' : 'mdi:store or rocket...'}
                  dir="ltr"
                  value={manual}
                  onChange={(event) => setManual(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      event.preventDefault();
                      applyManual();
                    }
                  }}
                />
                <button
                  type="button"
                  className="advantage-icon-dropdown__manual-btn"
                  disabled={!manual.trim()}
                  onClick={applyManual}
                >
                  <AdvantageIcon icon="plus" size={14} className="me-1" />
                  <span>{tr('إضافة')}</span>
                </button>
              </div>
            </div>
            <div className="advantage-icon-dropdown__footer-hint">
              <AdvantageIcon icon="lightbulb-outline" size={14} className="me-1 text-primary" />
              <span>
                {tr('يمكنك كتابة أي اسم أيقونة مثل: mdi:store أو mdi:chart-bar وسيتم تطبيقها مباشرة.')}
              </span>
            </div>
          </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
};
