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
  blogsListUrl,
  parseBlogsList,
  toBlogCard,
  type BlogPaginate,
} from "@/services/blog";
import type { UiLang } from "@/services/applications";

const PAGE_LABEL = "المدونة";
const PAGE_TITLE = "تابع مدونتنا للحصول على أحدث المقالات، النصائح المالية";
const PAGE_DESCRIPTION =
  "تقدم مدونتنا محتوى غنيًا يغطي أحدث المقالات، النصائح المالية، وأفضل الممارسات في عالم المحاسبة الرقمية، لتزويدك بالمعلومات التي تساعدك على تحسين إدارة أعمالك واتخاذ قرارات مالية أكثر ذكاءً.";

export default function BlogListView() {
  const locale = useLocale();
  const lang = (locale.split("-")[0] || "ar") as UiLang;
  const page = useQueryPage();

  const [cards, setCards] = useState<
    ReturnType<typeof toBlogCard>[]
  >([]);
  const [paginate, setPaginate] = useState<BlogPaginate | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    (async () => {
      const res = await get(blogsListUrl(page), { omitAuthorization: true });
      if (cancelled) return;
      const parsed = parseBlogsList(res.data);
      setCards((parsed?.rows ?? []).map((b) => toBlogCard(b, lang, env.baseUrl)));
      setPaginate(parsed?.paginate ?? null);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [page, lang]);

  return (
    <div className="blog-page" dir="rtl">
      <AppPageHeader
        label={PAGE_LABEL}
        title={PAGE_TITLE}
        highlights={["المقالات،"]}
        subDescription={PAGE_DESCRIPTION}
      />

      <AppSection bg="white" py="sm">
        <AppContainer>
          {loading ? (
            <BlogCardGridSkeleton />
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
                      dateLabel={card.dateLabel}
                      to={`/blog/?slug=${encodeURIComponent(card.slug)}`}
                    />
                  </div>
                ))}
              </div>

              {paginate && paginate.last_page > 1 && (
                <ListPagination
                  basePath="/blog"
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
