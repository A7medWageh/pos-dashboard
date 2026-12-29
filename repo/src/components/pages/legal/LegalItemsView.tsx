"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import AppPageHeader from "@/components/global/AppPageHeader";
import AppSectionHeader from "@/components/global/AppSectionHeader";
import { TermsListSkeleton } from "@/components/skeletons/PageSkeletons";
import { get } from "@/lib/api";
import {
  WEB_SETTINGS_PATH,
  parseWebSettingsBody,
} from "@/services/web-settings";
import type { UiLang } from "@/services/applications";

interface LegalItem {
  translation: {
    description: { ar?: string; en?: string };
  };
}

interface LegalBlock {
  items?: LegalItem[];
}

type LegalNamespace = "terms" | "privacy";
type LegalField = "terms" | "Privacy";

interface LegalItemsViewProps {
  namespace: LegalNamespace;
  bodyField: LegalField;
  highlights: string[];
}

export default function LegalItemsView({
  namespace,
  bodyField,
  highlights,
}: LegalItemsViewProps) {
  const t = useTranslations(namespace);
  const locale = useLocale();
  const lang = (locale.split("-")[0] || "ar") as UiLang;

  const [items, setItems] = useState<LegalItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const res = await get(WEB_SETTINGS_PATH, { omitAuthorization: true });
      if (cancelled) return;
      const body = parseWebSettingsBody(res.data);
      const block = (body?.[bodyField] ?? null) as LegalBlock | null;
      setItems(block?.items ?? []);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [bodyField, lang]);

  return (
    <div className={`${namespace}-page overflow-x-hidden pb-20`} dir="rtl">
      <AppPageHeader
        label={t("label")}
        title={t("title")}
        highlights={highlights}
        subDescription={t("sub_description")}
      />

      <section className={`${namespace}-content pt-[clamp(40px,5vw,80px)]`}>
        <div className="mx-auto max-w-[1920px] px-[clamp(1.25rem,5vw,100px)]">
          <AppSectionHeader
            title={t("sectionTitle")}
            highlights={[highlights[0] ?? ""]}
            description={t("sectionSubDescription")}
          />

          {loading ? (
            <TermsListSkeleton />
          ) : items.length > 0 ? (
            <div className={`${namespace}-sections-wrapper pt-[20px]`}>
              <div className="grid grid-cols-1 gap-10">
                {items.map((item, index) => (
                  <div
                    key={index}
                    className={`${namespace}-item group relative pb-6 [&:not(:last-child)]:after:absolute [&:not(:last-child)]:after:bottom-0 [&:not(:last-child)]:after:right-12 [&:not(:last-child)]:after:h-px [&:not(:last-child)]:after:w-[calc(100%-48px)] [&:not(:last-child)]:after:bg-[#13131310] [&:not(:last-child)]:after:content-['']`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#243A96]/5 text-sm font-bold text-[#243A96]">
                        {index + 1}
                      </div>
                      <div
                        className="text-justify text-[clamp(14px,1.11vw,16px)] leading-[2] text-[#131313]/80"
                        dangerouslySetInnerHTML={{
                          __html:
                            item.translation.description[lang] ??
                            item.translation.description.ar ??
                            "",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="py-20 text-center italic text-[#131313]/40">
              {t("loading")}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
