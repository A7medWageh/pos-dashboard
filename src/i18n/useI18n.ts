import { create } from 'zustand';
import {
  getStoredLang,
  LANG_KEY,
  interpolateMessage,
  translate,
  translateKey,
  Lang,
} from './index';

interface LangState {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

const applyDirection = (lang: Lang) => {
  document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  document.documentElement.setAttribute('lang', lang);
  document.title = lang === 'ar' ? '7L Central | لوحة التحكم' : '7L Central | Dashboard';
};

const initialLang = getStoredLang();
applyDirection(initialLang);

export const useLangStore = create<LangState>((set) => ({
  lang: initialLang,
  // The live app persists `lang` and full-reloads so every provider re-reads it.
  setLang: (lang) => {
    localStorage.setItem(LANG_KEY, lang);
    applyDirection(lang);
    set({ lang });
    window.location.reload();
  },
}));

export interface I18n {
  lang: Lang;
  isRtl: boolean;
  /** Translate an Arabic source string (or pass through identical keys). */
  t: (source: string) => string;
  /** Translate a known catalog key, interpolating `{name}` placeholders. */
  tk: (key: string, vars?: Record<string, string | number>) => string;
}

export const useI18n = (): I18n => {
  const lang = useLangStore((s) => s.lang);
  return {
    lang,
    isRtl: lang === 'ar',
    t: (source: string) => translate(lang, source),
    tk: (key: string, vars?: Record<string, string | number>) =>
      vars ? interpolateMessage(translateKey(lang, key), vars) : translateKey(lang, key),
  };
};
