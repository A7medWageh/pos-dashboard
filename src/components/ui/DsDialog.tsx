import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/utils/cn';

export interface DsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  maxWidth?: number | string;
  persistent?: boolean;
  className?: string;
  dir?: 'rtl' | 'ltr';
  /** Mirrors Vuetify's scroll-strategy: `block` hides the page scrollbar, `none` leaves it. */
  scrollStrategy?: 'block' | 'none';
}

interface DialogEntry {
  id: symbol;
  onClose: () => void;
  persistent: boolean;
  blockScroll: boolean;
}

/** Open dialogs, lowest first — Escape only closes the top-most one. */
const dialogStack: DialogEntry[] = [];
let listening = false;
let blockingCount = 0;
let savedBodyOverflow = '';
let savedHtmlOverflow = '';
let savedGutter = 0;

const getActiveGutter = () => savedGutter;

const lockBodyScroll = () => {
  if (blockingCount === 1) {
    savedBodyOverflow = document.body.style.overflow;
    savedHtmlOverflow = document.documentElement.style.overflow;
    savedGutter = window.innerWidth - document.documentElement.clientWidth;
    // Live Vuetify hides the page scrollbar, then centers the overlay inside
    // the gutter-preserved area (scrollbar sits on the left in RTL).
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
  }
};

const unlockBodyScroll = () => {
  if (blockingCount === 0) {
    document.body.style.overflow = savedBodyOverflow;
    document.documentElement.style.overflow = savedHtmlOverflow;
    savedGutter = 0;
  }
};

const handleKeyDown = (event: KeyboardEvent) => {
  if (event.key !== 'Escape') return;
  const top = dialogStack[dialogStack.length - 1];
  if (!top || top.persistent) return;
  top.onClose();
};

/**
 * Portal dialog that mirrors the live `ds-dialog` markup
 * (`.ds-modal-root > backdrop + container > .ds-dialog`).
 */
export const DsDialog: React.FC<DsDialogProps> = ({
  isOpen,
  onClose,
  children,
  maxWidth,
  persistent = false,
  className,
  dir,
  scrollStrategy = 'block',
}) => {
  const entryRef = useRef<DialogEntry>({
    id: Symbol('ds-dialog'),
    onClose,
    persistent,
    blockScroll: scrollStrategy !== 'none',
  });
  entryRef.current.onClose = onClose;
  entryRef.current.persistent = persistent;
  const [gutter, setGutter] = useState(0);

  useEffect(() => {
    if (!isOpen) return;

    const entry = entryRef.current;
    entry.blockScroll = scrollStrategy !== 'none';
    dialogStack.push(entry);
    if (!listening) {
      document.addEventListener('keydown', handleKeyDown);
      listening = true;
    }
    if (entry.blockScroll) {
      blockingCount += 1;
      lockBodyScroll();
    }
    setGutter(getActiveGutter());

    return () => {
      const index = dialogStack.indexOf(entry);
      if (index !== -1) dialogStack.splice(index, 1);
      if (entry.blockScroll) {
        blockingCount = Math.max(0, blockingCount - 1);
        unlockBodyScroll();
      }
      if (dialogStack.length === 0) {
        document.removeEventListener('keydown', handleKeyDown);
        listening = false;
      }
    };
  }, [isOpen, scrollStrategy]);

  if (!isOpen) return null;

  const rtl = (dir ?? document.documentElement.dir) !== 'ltr';

  return createPortal(
    <div
      className="ds-modal-root"
      role="presentation"
      style={gutter ? { [rtl ? 'paddingLeft' : 'paddingRight']: gutter } : undefined}
    >
      <div
        className="ds-modal-backdrop"
        onClick={persistent ? undefined : onClose}
        aria-hidden="true"
      />
      <div className="ds-modal-container">
        <div
          className={cn('ds-dialog', className)}
          role="dialog"
          aria-modal="true"
          dir={dir}
          style={maxWidth !== undefined ? { maxWidth } : undefined}
        >
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
};
