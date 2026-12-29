export const DEFAULT_LOCALE = "ar" as const;

export type AppLocale = typeof DEFAULT_LOCALE;

export function toUiLang(locale: string = DEFAULT_LOCALE): "ar" | "en" {
  const code = locale.split("-")[0] || DEFAULT_LOCALE;
  return code === "en" ? "en" : "ar";
}
