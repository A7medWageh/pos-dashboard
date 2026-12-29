"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocale } from "next-intl";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";
import AppSectionHeader from "@/components/global/AppSectionHeader";
import AppButton from "@/components/global/AppButton";
import AppSkeleton from "@/components/global/AppSkeleton";
import ApplicationSectionCard from "@/components/pages/ApplicationSectionCard";
import { get as apiGet } from "@/lib/api";
import { env } from "@/lib/env";
import {
  type BlogItem,
  requestBlogsList,
  toBlogCard,
} from "@/services/blog";
import type { UiLang } from "@/services/applications";

export default function HomeBlog() {
  const locale = useLocale();
  const lang = (locale.split("-")[0] || "ar") as UiLang;

  const [rows, setRows] = useState<BlogItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const parsed = await requestBlogsList(apiGet, 1);
      if (cancelled) return;
      if (parsed) setRows(parsed.rows);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const homeCards = useMemo(
    () => rows.slice(0, 4).map((b) => toBlogCard(b, lang, env.baseUrl)),
    [rows, lang],
  );

  return (
    <AppSection className="home-blog" bg="white" py="sm">
      <AppContainer>
        <div className="flex flex-col lg:flex-row items-start justify-between gap-[clamp(1.5rem,3vw,2.5rem)] mb-[clamp(2.5rem,4.16vw,60px)]">
          <AppSectionHeader
            label="المدونة"
            title="تابع مدونتنا للحصول على أحدث المقالات، النصائح المالية"
            highlights={["أحدث المقالات"]}
            description="تقدم مدونتنا محتوى غنيًا يغطي أحدث المقالات، النصائح المالية، وأفضل الممارسات في عالم المحاسبة الرقمية، لتزويدك بالمعلومات التي تساعدك على تحسين إدارة أعمالك واتخاذ قرارات مالية أكثر ذكاءً."
            className="max-w-[900px]"
          />
          <div className="blog-btn-all flex-shrink-0 self-center lg:self-start lg:mt-2" data-aos="fade-left">
            <AppButton variant="outlined" href="/blog">
              شوف الكل
            </AppButton>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 items-stretch md:grid-cols-2 lg:grid-cols-4 gap-[24px]">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="flex h-full min-h-0 flex-col rounded-[20px] border border-[#CFD2D8] overflow-hidden"
              >
                <div className="m-[24px] h-[240px] rounded-[16px] bg-[#F7FAFC]">
                  <AppSkeleton type="header" customClass="h-full rounded-[16px]" />
                </div>
                <div className="px-[24px] pb-[24px] space-y-3">
                  <AppSkeleton type="header" width="60%" />
                  <AppSkeleton type="p" />
                  <AppSkeleton type="p" width="80%" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 items-stretch md:grid-cols-2 lg:grid-cols-4 gap-[24px]">
            {homeCards.map((card, index) => (
              <div key={card.slug} className="h-full min-h-0" data-aos="fade-up" data-aos-delay={index * 100}>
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
        )}
      </AppContainer>
    </AppSection>
  );
}
