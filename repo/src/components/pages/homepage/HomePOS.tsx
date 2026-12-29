"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";
import AppSectionHeader from "@/components/global/AppSectionHeader";
import AppButton from "@/components/global/AppButton";
import AppSkeleton from "@/components/global/AppSkeleton";
import DeviceListCard from "@/components/devices/DeviceListCard";
import { get as apiGet } from "@/lib/api";
import { env } from "@/lib/env";
import {
  type DeviceListRow,
  isDeviceActive,
  requestDevicesList,
  toDeviceListRow,
} from "@/services/devices";
import type { UiLang } from "@/services/applications";

export default function HomePOS() {
  const locale = useLocale();
  const lang = (locale.split("-")[0] || "ar") as UiLang;

  const [rows, setRows] = useState<DeviceListRow[]>([]);
  const [pending, setPending] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const parsed = await requestDevicesList(apiGet, 1, 1);
      if (cancelled) return;
      if (parsed) {
        const next = parsed.rows
          .filter(isDeviceActive)
          .slice(0, 4)
          .map((d) => toDeviceListRow(d, lang, env.baseUrl));
        setRows(next);
      }
      setPending(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [lang]);

  return (
    <AppSection bg="gradient-teal" py="sm" className="home-pos">
      <AppContainer>
        <AppSectionHeader
          label="الأجهزة"
          title="نقدم لك أحدث الأجهزة المخصصة لدعم النظام المحاسبي"
          highlights={["دعم"]}
          description="قسم الأجهزة يقدم لك أحدث الأجهزة المخصصة لدعم النظام المحاسبي، مع مواصفات عالية وأسعار تنافسية، لتضمن تشغيل سلس وفعال."
          align="center"
          className="mb-[40px]"
        />

        {pending ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-[clamp(40px,4vw,60px)] gap-x-[clamp(20px,2vw,30px)]">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="device-item-skel pb-[24px] border-b border-[#243A96]"
              >
                <div className="rounded-[24px] p-[24px]">
                  <div className="flex flex-col lg:flex-row items-center gap-[24px]">
                    <div className="flex flex-col items-start gap-[12px] flex-grow w-full">
                      <AppSkeleton type="header" width="30%" />
                      <AppSkeleton type="header" width="60%" />
                      <AppSkeleton type="p" />
                      <AppSkeleton type="p" width="90%" />
                    </div>
                    <div className="w-full lg:w-[clamp(200px,17.36vw,250px)] flex-shrink-0">
                      <AppSkeleton
                        type="rect"
                        customClass="w-full h-[200px] rounded-[16px]"
                      />
                    </div>
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  <AppSkeleton type="header" width="50%" />
                  <AppSkeleton type="p" />
                  <AppSkeleton type="p" width="95%" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-[clamp(40px,4vw,60px)] gap-x-[clamp(20px,2vw,30px)]">
            {rows.map((device, index) => (
              <div key={device.slug} data-aos="fade-up" data-aos-delay={index * 100} className="grid min-w-0">
                <DeviceListCard device={device} />
              </div>
            ))}
          </div>
        )}

        <div className="mt-[40px] flex justify-center pos-btn" data-aos="fade-up" data-aos-delay="400">
          <AppButton variant="filled" href="/devices">
            عرض كل الأجهزة
          </AppButton>
        </div>
      </AppContainer>
    </AppSection>
  );
}
