"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import AppPageHeader from "@/components/global/AppPageHeader";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";
import DeviceListCard from "@/components/devices/DeviceListCard";
import ListPagination from "@/components/ui/ListPagination";
import { CardGridSkeleton } from "@/components/skeletons/PageSkeletons";
import { useQueryPage } from "@/hooks/useQueryPage";
import { get } from "@/lib/api";
import { env } from "@/lib/env";
import {
  devicesListUrl,
  isDeviceActive,
  parseDevicesList,
  toDeviceListRow,
  type DevicePaginate,
} from "@/services/devices";
import type { UiLang } from "@/services/applications";

const PAGE_TITLE = "نقدم لك أحدث الأجهزة المخصصة لدعم النظام المحاسبي";
const PAGE_LABEL = "الأجهزة";
const PAGE_DESCRIPTION =
  "قسم الأجهزة يقدم لك أحدث الأجهزة المخصصة لدعم النظام المحاسبي، مع مواصفات عالية وأسعار تنافسية، لتضمن تشغيل سلس وفعال وتحقيق أقصى استفادة من حلولنا المالية.";

export default function DevicesListView() {
  const locale = useLocale();
  const lang = (locale.split("-")[0] || "ar") as UiLang;
  const page = useQueryPage();

  const [rows, setRows] = useState<ReturnType<typeof toDeviceListRow>[]>([]);
  const [paginate, setPaginate] = useState<DevicePaginate | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    (async () => {
      const res = await get(devicesListUrl(page, 1), { omitAuthorization: true });
      if (cancelled) return;
      const parsed = parseDevicesList(res.data);
      setRows(
        (parsed?.rows ?? [])
          .filter(isDeviceActive)
          .map((d) => toDeviceListRow(d, lang, env.baseUrl)),
      );
      setPaginate(parsed?.paginate ?? null);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [page, lang]);

  return (
    <div className="devices-page" dir="rtl">
      <AppPageHeader
        label={PAGE_LABEL}
        title={PAGE_TITLE}
        highlights={["دعم"]}
        subDescription={PAGE_DESCRIPTION}
      />

      <AppSection bg="white" py="sm">
        <AppContainer>
          {loading ? (
            <CardGridSkeleton count={4} columns="grid-cols-1 md:grid-cols-2" />
          ) : (
            <>
              <div className="grid grid-cols-1 gap-x-[clamp(20px,2vw,30px)] gap-y-[clamp(40px,4vw,60px)] md:grid-cols-2">
                {rows.map((device, index) => (
                  <div
                    key={device.slug}
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                    className="grid min-w-0"
                  >
                    <DeviceListCard device={device} />
                  </div>
                ))}
              </div>

              {paginate && paginate.last_page > 1 && (
                <ListPagination
                  basePath="/devices"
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
