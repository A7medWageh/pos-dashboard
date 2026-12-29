import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './ds-select.css';

export interface DsSelectOption {
  value: string;
  label: string;
}

export interface DsSelectProps {
  value: string;
  options: DsSelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  hasError?: boolean;
  dir?: 'rtl' | 'ltr';
}

const ChevronIcon: React.FC<{ open: boolean }> = ({ open }) => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    aria-hidden="true"
    className={`ds-select__chevron${open ? ' ds-select__chevron--open' : ''}`}
  >
    <path
      d="M3.5 5.25L7 8.75L10.5 5.25"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const DsSelect: React.FC<DsSelectProps> = ({
  value,
  options,
  onChange,
  placeholder,
  disabled = false,
  hasError = false,
  dir,
}) => {
  const [open, setOpen] = useState(false);
  const [menuBox, setMenuBox] = useState<{ top: number; left: number; width: number; maxHeight: number } | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const selected = options.find((option) => option.value === value);

  useEffect(() => {
    if (!open) {
      setMenuBox(null);
      return;
    }
    const rect = rootRef.current?.getBoundingClientRect();
    if (!rect) return;
    const width = rect.width;
    const top = rect.bottom + 4;
    setMenuBox({
      top,
      left: Math.min(Math.max(8, rect.left), window.innerWidth - width - 8),
      width,
      maxHeight: Math.max(160, Math.min(280, window.innerHeight - top - 12)),
    });
  }, [open]);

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

  const choose = (next: string) => {
    onChange(next);
    setOpen(false);
  };

  return (
    <div className="ds-select" ref={rootRef} dir={dir}>
      <button
        type="button"
        className={[
          'ds-select__trigger',
          open ? 'ds-select__trigger--active' : '',
          hasError ? 'ds-select__trigger--error' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => !disabled && setOpen((current) => !current)}
      >
        <span className={selected ? 'ds-select__value' : 'ds-select__placeholder'}>
          {selected ? selected.label : placeholder ?? ''}
        </span>
        <ChevronIcon open={open} />
      </button>

      {open && menuBox
        ? createPortal(
            <div
              ref={menuRef}
              className="ds-select__menu"
              role="listbox"
              dir={dir}
              style={{
                position: 'fixed',
                top: menuBox.top,
                left: menuBox.left,
                width: menuBox.width,
                maxHeight: menuBox.maxHeight,
              }}
            >
              {options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={option.value === value}
                  className={[
                    'ds-select__option',
                    option.value === value ? 'ds-select__option--selected' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onClick={() => choose(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>,
            document.body
          )
        : null}
    </div>
  );
};
