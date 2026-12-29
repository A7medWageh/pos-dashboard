"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import AppPageHeader from "@/components/global/AppPageHeader";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";
import ApplicationSectionCard from "@/components/pages/ApplicationSectionCard";
import ListPagination from "@/components/ui/ListPagination";
import { BlogCardGridSkeleton } from "@/components/skeletons/PageSkeletons";
import { useQueryPage } from "@/hooks/useQueryPage";
import { get } from "@/lib/api";
import { env } from "@/lib/env";
import {
  applicationsListUrl,
  isAppActive,
  parseApplicationsList,
  toAppCard,
  type AppPaginate,
} from "@/services/applications";
import type { UiLang } from "@/services/applications";

const PAGE_LABEL = "التطبيقات";
const PAGE_TITLE =
  "تطبيقات متكاملة تعزّز كفاءة أعمالك عبر تكامل ذكي يربط جميع أنظمتك في منصة واحد";
const PAGE_DESCRIPTION =
  "يوفّر نظام حل المحاسبي تكاملًا سلسًا مع مجموعة من التطبيقات والخدمات الأساسية التي يعتمد عليها نشاطك اليومي، مما يسهّل تبادل البيانات بشكل تلقائي ويقلّل من الأخطاء التشغيلية";

export default function AppsListView() {
  const locale = useLocale();
  const lang = (locale.split("-")[0] || "ar") as UiLang;
  const page = useQueryPage();

  const [cards, setCards] = useState<ReturnType<typeof toAppCard>[]>([]);
  const [paginate, setPaginate] = useState<AppPaginate | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    (async () => {
      const res = await get(applicationsListUrl(page), { omitAuthorization: true });
      if (cancelled) return;
      const parsed = parseApplicationsList(res.data);
      setCards(
        (parsed?.rows ?? [])
          .filter(isAppActive)
          .map((a) => toAppCard(a, lang, env.baseUrl)),
      );
      setPaginate(parsed?.paginate ?? null);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [page, lang]);

  return (
    <div className="apps-page" dir="rtl">
      <AppPageHeader
        label={PAGE_LABEL}
        title={PAGE_TITLE}
        highlights={["تكامل ذكي"]}
        subDescription={PAGE_DESCRIPTION}
      />

      <AppSection bg="white" py="sm">
        <AppContainer>
          {loading ? (
            <BlogCardGridSkeleton count={6} />
          ) : (
            <>
              <div className="grid grid-cols-1 items-stretch gap-[24px] md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                {cards.map((card, index) => (
                  <div
                    key={card.id}
                    className="h-full min-h-0"
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                  >
                    <ApplicationSectionCard
                      title={card.title}
                      descriptionPlain={card.descriptionPlain}
                      image={card.image}
                      to={`/apps/?id=${encodeURIComponent(card.slug)}`}
                    />
                  </div>
                ))}
              </div>

              {paginate && paginate.last_page > 1 && (
                <ListPagination
                  basePath="/apps"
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
