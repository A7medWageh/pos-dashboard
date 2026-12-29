"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect } from "react";

export default function HtmlLangDir() {
  const locale = useLocale();
  const t = useTranslations("locale");
  const dir = t("dir") as "ltr" | "rtl";

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale === "ar" ? "ar" : "en";
      document.documentElement.dir = dir;
      localStorage.setItem("lang", locale);
    }
  }, [locale, dir]);

  return null;
}
