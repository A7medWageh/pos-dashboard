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
  areaOfWorksListUrl,
  isAreaActive,
  parseAreaOfWorksList,
  toAreaCard,
  type AreaOfWorkPaginate,
} from "@/services/industries";
import type { UiLang } from "@/services/applications";

const PAGE_LABEL = "مجالات العمل";
const PAGE_TITLE =
  "نحن نعمل في مجالات متنوعة تلبي احتياجات العملاء وتفتح آفاقًا جديدة للابتكار والنمو";
const PAGE_DESCRIPTION =
  "نقدم حلولاً متكاملة لإدارة العمليات اليومية، مع التركيز على الكفاءة والدقة، ما يضمن سير العمل بسلاسة ويعزز إنتاجية فرق العمل  نطور أنظمة مبتكرة وأدوات رقمية متقدمة";

export default function IndustriesListView() {
  const locale = useLocale();
  const lang = (locale.split("-")[0] || "ar") as UiLang;
  const page = useQueryPage();

  const [cards, setCards] = useState<ReturnType<typeof toAreaCard>[]>([]);
  const [paginate, setPaginate] = useState<AreaOfWorkPaginate | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    (async () => {
      const res = await get(areaOfWorksListUrl(page), { omitAuthorization: true });
      if (cancelled) return;
      const parsed = parseAreaOfWorksList(res.data);
      setCards(
        (parsed?.rows ?? [])
          .filter(isAreaActive)
          .map((row) => toAreaCard(row, lang, env.baseUrl)),
      );
      setPaginate(parsed?.paginate ?? null);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [page, lang]);

  return (
    <div className="industries-page" dir="rtl">
      <AppPageHeader
        label={PAGE_LABEL}
        title={PAGE_TITLE}
        highlights={["مجالات متنوعة"]}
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
                    key={card.slug}
                    className="h-full min-h-0"
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                  >
                    <ApplicationSectionCard
                      title={card.title}
                      descriptionPlain={card.descriptionPlain}
                      image={card.image}
                      to={`/industries/?slug=${encodeURIComponent(card.slug)}`}
                    />
                  </div>
                ))}
              </div>

              {paginate && paginate.last_page > 1 && (
                <ListPagination
                  basePath="/industries"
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
