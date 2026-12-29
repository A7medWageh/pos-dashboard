"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import AppPageHeader from "@/components/global/AppPageHeader";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";
import AdvantageFeatureCard from "@/components/pages/AdvantageFeatureCard";
import ListPagination from "@/components/ui/ListPagination";
import { AdvantageGridSkeleton } from "@/components/skeletons/PageSkeletons";
import { useQueryPage } from "@/hooks/useQueryPage";
import { get } from "@/lib/api";
import { env } from "@/lib/env";
import {
  advantagesListUrl,
  parseAdvantagesList,
  toAdvantageCard,
  type AdvantagePaginate,
} from "@/services/advantages";
import type { UiLang } from "@/services/applications";

const PAGE_LABEL = "المميزات";
const PAGE_TITLE =
  "مميزات نظام حل المحاسبي تمنحك أداءً أقوى، وإدارةً أذكى، ونتائج تتجاوز التوقعات";
const PAGE_DESCRIPTION =
  "يتميّز نظام حل المحاسبي بتوفير إدارة مالية متكاملة وسهلة الاستخدام، تمنحك تحكمًا دقيقًا في حساباتك وتقاريرك، وتساعدك على اتخاذ قرارات ذكية تدعم نمو أعمالك بثقة وكفاءة.";

export default function FeaturesListView() {
  const locale = useLocale();
  const lang = (locale.split("-")[0] || "ar") as UiLang;
  const page = useQueryPage();

  const [cards, setCards] = useState<
    ReturnType<typeof toAdvantageCard>[]
  >([]);
  const [paginate, setPaginate] = useState<AdvantagePaginate | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    (async () => {
      const res = await get(advantagesListUrl(page), { omitAuthorization: true });
      if (cancelled) return;
      const parsed = parseAdvantagesList(res.data);
      setCards(
        (parsed?.rows ?? []).map((item, i) =>
          toAdvantageCard(item, i, lang, env.baseUrl),
        ),
      );
      setPaginate(parsed?.paginate ?? null);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [page, lang]);

  return (
    <div className="features-page" dir="rtl">
      <AppPageHeader
        label={PAGE_LABEL}
        title={PAGE_TITLE}
        highlights={["حل", "أداءً أقوى", "إدارةً أذكى"]}
        subDescription={PAGE_DESCRIPTION}
      />

      <AppSection bg="white" py="sm">
        <AppContainer>
          {loading ? (
            <AdvantageGridSkeleton />
          ) : (
            <>
              <div className="grid grid-cols-1 gap-[clamp(16px,1.38vw,20px)] md:grid-cols-2 lg:grid-cols-3">
                {cards.map((item, index) => (
                  <div
                    key={item.id}
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                    className="grid min-w-0"
                  >
                    <AdvantageFeatureCard
                      title={item.title}
                      description={item.description}
                      icon={item.icon}
                      iconKind={item.iconKind}
                      list={item.list}
                    />
                  </div>
                ))}
              </div>

              {paginate && paginate.last_page > 1 && (
                <ListPagination
                  basePath="/features"
                  currentPage={paginate.current_page}
                  lastPage={paginate.last_page}
                  hasPrev={!!paginate.prev_page_url}
                  hasNext={!!paginate.next_page_url}
                />
              )}
            </>
          )}
        </AppContainer>
      </AppSection>
    </div>
  );
}
