"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AppPageHeader from "@/components/global/AppPageHeader";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";
import AppButton from "@/components/global/AppButton";
import { repairApplicationShortDescriptionHtml } from "@/lib/shared/short-description-html";
import { ABOUT_IMAGE_PLACEHOLDER } from "@/lib/image-placeholder";
import { env } from "@/lib/env";
import { get as apiGet } from "@/lib/api";
import { useWebSetting } from "@/hooks/useWebSetting";
import { useAuthStore } from "@/stores/auth";
import {
  extractAboutPage,
  extractCeoMessage,
  requestAboutPageWebSettings,
} from "@/services/web-settings";
import type { CompanyMilestoneItem } from "@/services/company-milestones";
import {
  isMilestoneActive,
  milestoneDescription,
  milestoneImageUrl,
  milestoneTitle,
  requestCompanyMilestonesList,
} from "@/services/company-milestones";
import type { TeamMemberItem } from "@/services/team-members";
import {
  isTeamMemberActive,
  normalizeSocialUrl,
  requestTeamMembersList,
  teamMemberName,
  teamMemberPhotoUrl,
  teamMemberPosition,
} from "@/services/team-members";
import type { WebsiteSectionRecord } from "@/services/website-sections/types";
import {
  requestCoreValuesSection,
  sectionLocalizedTitle,
  sectionLocalizedDescription,
  itemLocalizedTitle,
  itemLocalizedDescription,
  coreValuesIconRing,
  coreValuesIconVisualIndex,
} from "@/services/website-sections";
import type { UiLang } from "@/services/applications";

gsap.registerPlugin(ScrollTrigger);

const FB_HERO_TITLE = "نجاح عملائنا هو محور اهتمامنا";
const FB_HERO_HTML =
  '<p class="mb-4">نجاح عملائنا هو محور اهتمامنا وأساس كل خطوة نخطوها، حيث نؤمن بأن تقدمنا الحقيقي يتحقق عندما نكون جزءًا من إنجازاتهم ونمو أعمالهم.</p><p>نلتزم ببناء شراكات طويلة الأمد تقوم على الثقة والشفافية، ونعمل باستمرار على تطوير خدماتنا لتواكب تطلعات عملائنا وتدعم خططهم المستقبلية.</p>';
const FB_OVERLAY = "استشارة فنية مع نظام حل المحاسبي";
const FB_JOURNEY_TITLE_HTML =
  'رحلة نظام <span class="text-[#243A96]">حل</span> المحاسبي نحو <span class="text-[#243A96]">النمو</span> في المملكة العربية السعودية';
const FB_JOURNEY_DESC =
  "رحلة نظام حل المحاسبي نحو النمو هي قصة نجاح تُجسّد الالتزام بالابتكار وتقديم حلول مالية ذكية تدعم تطور الأعمال، وتواكب التحول الرقمي، وتمكّن الشركات من إدارة مواردها بكفاءة وثقة";
const FB_JOURNEY_IMG_CAPTION =
  "في حديقة الإنجاز، يزهر الجهد الدؤوب الأحلام ويحولها إلى حقيقة.";
const FB_CEO_MSG =
  "يسعدني أن أرحب بكم في رحلتنا نحو التميز والابتكار في مجال الحلول المحاسبية. منذ تأسيس شركتنا، كان هدفنا واضحًا: تقديم خدمات محاسبية موثوقة وذكية تساعد عملائنا على تحقيق نمو مستدام وإدارة مواردهم المالية بكفاءة.";
const FB_CEO_NAME = "عبدالله يحيى العسيري";
const FB_CEO_ROLE = "المؤسس و الرئيس التنفيذي لشركة حل";

const FB_VALUES_SECTION_TITLE = "تعرف على قيمنا الأساسية";
const FB_VALUES_SECTION_DESC =
  "في نظام حل المحاسبي ، تنطلق كل خطوة نخطوها من مجموعة قيم راسخة تمثل جوهر عملنا، وهي رؤيتنا و رسالتنا و قيمنا";

const fallbackValueCards = [
  {
    id: 0,
    title: "رؤيتنا",
    desc: "نسعى لأن نكون الشريك المحاسبي الأول والأكثر ثقة في المملكة العربية السعودية، من خلال الريادة في الحلول التقنية، ورفع جودة الخدمات المحاسبية، والمساهمة الفاعلة في دعم التحول الرقمي",
    iconRing: "bg-[rgba(36,58,150,0.10)]",
    iconIndex: 0,
  },
  {
    id: 1,
    title: "رسالتنا",
    desc: "تتمثل رسالتنا في تمكين الشركات والمؤسسات من إدارة شؤونها المالية بكفاءة ووضوح، عبر تقديم حلول محاسبية ذكية ومتطورة تواكب متطلبات السوق السعودي، وتساهم في تسهيل اتخاذ القرار",
    iconRing: "bg-[rgba(101,183,224,0.16)]",
    iconIndex: 1,
  },
  {
    id: 2,
    title: "قيمنا",
    desc: "نؤمن بأن النزاهة والشفافية أساس كل تعامل، ونحرص على الابتكار المستمر والعمل بروح الفريق لنقدم حلولاً محاسبية موثوقة، دقيقة، وقابلة للتطوير، نضع مصلحة العميل في مقدمة أولوياتنا",
    iconRing: "bg-[rgba(129,224,139,0.18)]",
    iconIndex: 2,
  },
] as const;

const fallbackJourneyParagraphs = [
  "تأسست الشركة على أسس راسخة ورؤية استراتيجية طموحة تهدف إلى إعادة تعريف مفهوم الحلول المحاسبية وتطوير آليات الإدارة المالية للشركات بمختلف أحجامها.",
  "وجاء تأسيس الشركة استجابةً للحاجة المتزايدة إلى حلول مالية ذكية تواكب التطورات المتسارعة في بيئة الأعمال.",
  "وعلى مدار رحلتها، لم يكن هدف الشركة مجرد تقديم خدمات محاسبية، بل المساهمة في بناء بيئة أعمال أكثر تنظيمًا واستدامة.",
];

function ValueIcon({ iconIndex }: { iconIndex: number }) {
  const index = iconIndex % 3;
  if (index === 0) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="20" viewBox="0 0 24 20" fill="none" className="shrink-0" aria-hidden>
        <path opacity="0.5" d="M0 9.6C0 11.5673 0.509952 12.2298 1.52987 13.5548C3.56635 16.2005 6.98173 19.2 12 19.2C17.0183 19.2 20.4336 16.2005 22.4701 13.5548C23.49 12.2298 24 11.5673 24 9.6C24 7.63272 23.49 6.97024 22.4701 5.6452C20.4336 2.99947 17.0183 0 12 0C6.98173 0 3.56635 2.99947 1.52987 5.6452C0.509952 6.97024 0 7.63272 0 9.6Z" fill="#243A96" />
        <path fillRule="evenodd" clipRule="evenodd" d="M7.5 9.60181C7.5 7.11652 9.51472 5.10181 12 5.10181C14.4853 5.10181 16.5 7.11652 16.5 9.60181C16.5 12.0871 14.4853 14.1018 12 14.1018C9.51472 14.1018 7.5 12.0871 7.5 9.60181ZM9.3 9.60181C9.3 8.11069 10.5089 6.90181 12 6.90181C13.4911 6.90181 14.7 8.11069 14.7 9.60181C14.7 11.0929 13.4911 12.3018 12 12.3018C10.5089 12.3018 9.3 11.0929 9.3 9.60181Z" fill="#243A96" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="shrink-0" aria-hidden>
        <path opacity="0.4" d="M0 13.164V5.988C0 2.676 2.688 0 6 0H18C21.312 0 24 2.676 24 5.988V14.364C24 17.664 21.312 20.34 18 20.34H16.2C15.828 20.34 15.468 20.52 15.24 20.82L13.44 23.208C12.648 24.264 11.352 24.264 10.56 23.208L8.76 20.82C8.568 20.556 8.136 20.34 7.8 20.34H6C2.688 20.34 0 17.664 0 14.364V13.164Z" fill="#65B7E0" />
        <path d="M18.0001 8.10054H6.0001C5.5081 8.10054 5.1001 7.69254 5.1001 7.20054C5.1001 6.70854 5.5081 6.30054 6.0001 6.30054H18.0001C18.4921 6.30054 18.9001 6.70854 18.9001 7.20054C18.9001 7.69254 18.4921 8.10054 18.0001 8.10054Z" fill="#65B7E0" />
        <path d="M13.2001 14.1005H6.0001C5.5081 14.1005 5.1001 13.6925 5.1001 13.2005C5.1001 12.7085 5.5081 12.3005 6.0001 12.3005H13.2001C13.6921 12.3005 14.1001 12.7085 14.1001 13.2005C14.1001 13.6925 13.6921 14.1005 13.2001 14.1005Z" fill="#65B7E0" />
      </svg>
    );
  }
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="shrink-0" aria-hidden>
      <path opacity="0.4" d="M23.586 9.32005C23.118 8.64788 22.2898 8.2638 21.3417 8.2638H16.4208C16.0968 8.2638 15.7967 8.13178 15.5927 7.89173C15.3767 7.65168 15.2926 7.3156 15.3407 6.96753L15.9528 3.03071C16.2168 1.85447 15.4367 0.53421 14.2605 0.138128C13.1683 -0.269957 11.8841 0.282158 11.368 1.06232L6.30308 8.58788L6.15906 8.82793V19.4381L6.33909 19.6182L10.1438 22.5588C10.6479 23.0629 11.7881 23.339 12.5922 23.339H17.273C18.8812 23.339 20.5015 22.1267 20.8616 20.6504L23.8141 11.6605C24.1261 10.8084 24.0421 9.98019 23.586 9.32005Z" fill="#81E08B" />
      <path d="M3.85265 4.93774H2.61644C0.756127 4.93774 0 5.65789 0 7.43426V19.5088C0 21.2852 0.756127 22.0053 2.61644 22.0053H3.85265C5.71296 22.0053 6.46909 21.2852 6.46909 19.5088V7.43426C6.46909 5.65789 5.71296 4.93774 3.85265 4.93774Z" fill="#81E08B" />
    </svg>
  );
}

export default function AboutView() {
  const rootRef = useRef<HTMLDivElement>(null);
  const locale = useLocale();
  const lang = (locale.split("-")[0] || "ar") as UiLang;
  const { settings } = useWebSetting();

  const [aboutPageBody, setAboutPageBody] = useState<Record<
    string,
    unknown
  > | null>(null);
  const [milestones, setMilestones] = useState<CompanyMilestoneItem[]>([]);
  const [teamMembers, setTeamMembers] = useState<TeamMemberItem[]>([]);
  const [coreValuesSection, setCoreValuesSection] = useState<WebsiteSectionRecord | null>(
    null,
  );
  /** معلم الرحلة المعروض في النص والصورة (يُزامن مع سنة الخط الزمني) */
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<number | null>(
    null,
  );

  const authStore = useAuthStore();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const showRegisterButton = useMemo(() => {
    return !isAuthenticated;
  }, [isAuthenticated]);
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [mRes, tRes, coreSec, aboutRes] = await Promise.all([
        requestCompanyMilestonesList(apiGet, 1, 50),
        requestTeamMembersList(apiGet, 1, 100),
        requestCoreValuesSection(apiGet),
        requestAboutPageWebSettings(apiGet),
      ]);
      if (cancelled) return;
      if (aboutRes) setAboutPageBody(aboutRes);
      if (mRes?.rows) setMilestones(mRes.rows);
      if (tRes?.rows) setTeamMembers(tRes.rows);
      if (coreSec) setCoreValuesSection(coreSec);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const body = settings as Record<string, unknown> | null | undefined;
  const aboutPage = useMemo(() => {
    if (aboutPageBody) return extractAboutPage(aboutPageBody, lang, env.baseUrl);
    if (body) return extractAboutPage(body, lang, env.baseUrl);
    return null;
  }, [aboutPageBody, body, lang]);
  const ceo = body ? extractCeoMessage(body, lang, env.baseUrl) : null;

  const heroTitle = aboutPage?.heroTitle?.trim() || FB_HERO_TITLE;
  const heroDescription = aboutPage?.heroDescription?.trim() || "";
  const heroHtml = useMemo(() => {
    const raw = aboutPage?.heroDescription?.trim();
    if (!raw) return repairApplicationShortDescriptionHtml(FB_HERO_HTML);
    return repairApplicationShortDescriptionHtml(raw);
  }, [aboutPage?.heroDescription]);

  const heroImageSrc = aboutPage?.heroImage ?? ABOUT_IMAGE_PLACEHOLDER;
  /** شريط أسفل صورة الهيرو: بدون API منفصل نستخدم النص الافتراضي لتجنب تكرار success_title مع عنوان قسم الرحلة */
  const overlayBar = FB_OVERLAY;
  const smallBanners = aboutPage?.smallBanners ?? [];

  const valuesHeading = aboutPage?.valuesTitle?.trim();
  const valuesSub = aboutPage?.valuesDescription?.trim();

  const coreValueCards = useMemo(() => {
    if (!coreValuesSection?.website_section_items?.length) {
      return [...fallbackValueCards];
    }
    return [...coreValuesSection.website_section_items]
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      .map((item) => ({
        id: item.id,
        title: itemLocalizedTitle(item, lang),
        desc: itemLocalizedDescription(item, lang),
        iconRing: coreValuesIconRing(item.icon),
        iconIndex: coreValuesIconVisualIndex(item.icon),
      }));
  }, [coreValuesSection, lang]);

  const valuesSectionTitle = useMemo(() => {
    if (coreValuesSection) {
      const t = sectionLocalizedTitle(coreValuesSection, lang);
      if (t) return t;
    }
    return valuesHeading || FB_VALUES_SECTION_TITLE;
  }, [coreValuesSection, lang, valuesHeading]);

  const valuesSectionDescription = useMemo(() => {
    if (coreValuesSection) {
      const d = sectionLocalizedDescription(coreValuesSection, lang);
      if (d) return d;
    }
    return valuesSub || FB_VALUES_SECTION_DESC;
  }, [coreValuesSection, lang, valuesSub]);

  const journeyHeadingText = aboutPage?.successTitle?.trim();
  const journeyDesc =
    aboutPage?.successDescription?.trim() || FB_JOURNEY_DESC;

  const milestoneRows = useMemo(() => {
    return milestones
      .filter(isMilestoneActive)
      .sort((a, b) => {
        const orderDiff = (a.order ?? 0) - (b.order ?? 0);
        if (orderDiff !== 0) return orderDiff;
        const yearA = Number.parseInt(String(a.year ?? ""), 10);
        const yearB = Number.parseInt(String(b.year ?? ""), 10);
        if (!Number.isNaN(yearA) && !Number.isNaN(yearB) && yearA !== yearB) {
          return yearA - yearB;
        }
        return a.id - b.id;
      });
  }, [milestones]);

  useEffect(() => {
    if (milestoneRows.length === 0) {
      setSelectedMilestoneId(null);
      return;
    }
    setSelectedMilestoneId((prev) => {
      if (prev != null && milestoneRows.some((m) => m.id === prev)) {
        return prev;
      }
      return milestoneRows[0]!.id;
    });
  }, [milestoneRows]);

  const activeMilestone = useMemo(() => {
    if (!milestoneRows.length) return null;
    const hit =
      selectedMilestoneId != null
        ? milestoneRows.find((m) => m.id === selectedMilestoneId)
        : null;
    return hit ?? milestoneRows[0] ?? null;
  }, [milestoneRows, selectedMilestoneId]);

  const journeyHeroSrc = activeMilestone
    ? milestoneImageUrl(activeMilestone, env.baseUrl)
    : ABOUT_IMAGE_PLACEHOLDER;

  const activeMilestoneTitle = useMemo(() => {
    if (!activeMilestone) return "";
    return milestoneTitle(activeMilestone, lang);
  }, [activeMilestone, lang]);

  const activeMilestoneYear = activeMilestone?.year?.trim() ?? "";

  const journeyBodyText = useMemo(() => {
    if (activeMilestone) return milestoneDescription(activeMilestone, lang);
    return fallbackJourneyParagraphs.join("\n\n");
  }, [activeMilestone, lang]);

  const teamRows = useMemo(() => {
    return teamMembers
      .filter(isTeamMemberActive)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  }, [teamMembers]);

  const ceoName = ceo?.name?.trim() || FB_CEO_NAME;
  const ceoRole = ceo?.position?.trim() || FB_CEO_ROLE;
  const ceoMsgHtml = useMemo(() => {
    const raw = ceo?.message?.trim();
    if (!raw) return repairApplicationShortDescriptionHtml(`<p>${FB_CEO_MSG}</p>`);
    return repairApplicationShortDescriptionHtml(raw);
  }, [ceo?.message]);
  const ceoPhoto = ceo?.image ?? ABOUT_IMAGE_PLACEHOLDER;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const st = (trigger: string) => ({
      trigger,
      start: "top 80%" as const,
      once: true,
    });

    const ctx = gsap.context(() => {
      gsap.to(".about-hero", {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "expo.out",
        delay: 0.08,
      });

      gsap.to(".about-gallery-cell", {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.07,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".about-gallery",
          start: "top 86%",
          once: true,
        },
      });

      gsap.to(".about-values-header", {
        opacity: 1,
        y: 0,
        duration: 0.75,
        ease: "power2.out",
        scrollTrigger: st(".about-values"),
      });

      gsap.to(".about-value-card", {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: ".about-values",
          start: "top 76%",
          once: true,
        },
      });

      gsap.to(".about-journey-header", {
        opacity: 1,
        y: 0,
        duration: 0.75,
        ease: "power2.out",
        scrollTrigger: st(".about-journey"),
      });

      gsap.to([".about-journey-media", ".about-journey-timeline", ".about-journey-copy"], {
        opacity: 1,
        y: 0,
        duration: 0.78,
        stagger: 0.11,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".about-journey",
          start: "top 72%",
          once: true,
        },
      });

      gsap.to(".about-team-header", {
        opacity: 1,
        y: 0,
        duration: 0.75,
        ease: "power2.out",
        scrollTrigger: st(".about-team"),
      });

      gsap.to(".about-team-swiper", {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".about-team",
          start: "top 76%",
          once: true,
        },
      });

      gsap.to([".about-ceo-text", ".about-ceo-photo"], {
        opacity: 1,
        y: 0,
        duration: 0.82,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".about-ceo",
          start: "top 78%",
          once: true,
        },
      });

      ScrollTrigger.refresh();
    }, root);

    return () => ctx.revert();
  }, [settings, milestones, teamMembers, coreValueCards.length]);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [
    milestoneRows.length,
    teamRows.length,
    selectedMilestoneId,
    coreValueCards.length,
    smallBanners.length,
  ]);

  return (
    <div ref={rootRef} className="about-page overflow-x-hidden" dir="rtl">
      <AppPageHeader
        label="من نحن"
        title="نحن في نظام حل المحاسبي نبني حلولاً محاسبية تصنع الفرق"
        highlights={["حلولاً محاسبية", "حل"]}
        subDescription="نحن رواد في تقديم الحلول المحاسبية المتكاملة للشركات في المملكة العربية السعودية. نجمع بين الخبرة الطويلة والابتكار التقني لنقدم أنظمة محاسبية تلبي أعلى المعايير وتواكب التطورات المحلية والعالمية"
        breadcrumb={[{ label: "الرئيسية", to: "/" }, { label: "من نحن" }]}
      />

      <AppSection bg="white" py="sm" className="pb-[0px]">
        <div
          className="relative w-full overflow-hidden pb-[35px]"
          style={{
            background:
              "linear-gradient(149.65deg, rgba(249, 250, 251, 0.5) 0%, rgba(255, 255, 255, 0.5) 50%, rgba(36, 58, 150, 0.1) 100%)",
          }}
        >
          <AppContainer>
            <div className="about-hero relative z-10 flex translate-y-8 flex-col items-start justify-around gap-[40px] opacity-0 lg:flex-row lg:gap-[60px]">
              <div className="flex min-h-[524px] w-full max-w-full flex-1 flex-col items-start gap-[20px] text-start lg:max-w-[590px]">
                <div className="flex w-full flex-col gap-2">
                  <h2 className="w-full text-[28px] font-medium leading-[76px] tracking-[0.56px] text-[#131313]">
                    {heroTitle}
                  </h2>
                  <div
                    className="text-start text-[18px] leading-[30px]"
                    style={{ color: "rgba(19, 19, 19, 0.5)" }}
                  >
                    {aboutPage?.heroDescription}
                  </div>
                </div>
                {showRegisterButton && (  
                  <div className="mt-4 self-start">
                    <AppButton variant="filled" href="/register" size="md" arrow>
                      انضم إلينا الآن مجاناً
                    </AppButton>
                  </div>
                )}
              </div>
              <div className="relative isolate mx-auto w-full max-w-[550px] shrink-0 lg:mx-0" style={{ aspectRatio: "550/484" }}>
                <div className="group absolute inset-0 z-0 overflow-hidden rounded-bl-[24px] rounded-br-[24px]">
                  <img
                    src={heroImageSrc}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </div>
                <div
                  className="pointer-events-none absolute left-[40px] top-[40px] z-[1] hidden h-[484px] w-full max-w-[546px] rounded-[24px] border-2 border-[#243A96] lg:block"
                  style={{ aspectRatio: "550/484" }}
                  aria-hidden
                />
                <div
                  className="absolute bottom-0 left-0 right-0 z-[2] flex h-[112px] items-center justify-center rounded-bl-[24px] rounded-br-[24px] px-9 py-10"
                  style={{
                    background:
                      "linear-gradient(to bottom, rgba(16, 15, 27, 0.2), #100f1b 92.188%)",
                    backdropFilter: "blur(2px)",
                  }}
                >
                  <p className="text-center text-[24px] font-normal leading-8 text-white" dir="rtl">
                    {overlayBar}
                  </p>
                </div>
              </div>
            </div>

            {smallBanners.length > 0 && (
              <div className="about-gallery relative z-10 mt-[40px] flex min-h-[195px] flex-wrap items-center justify-center gap-[21px]">
                {smallBanners.map((banner) => (
                  <div
                    key={banner.id}
                    className="about-gallery-cell group h-[195px] w-full max-w-[223px] shrink-0 translate-y-8 overflow-hidden rounded-[12px] opacity-0 md:h-[195.2px] md:w-[222.933px]"
                  >
                    <img
                      src={banner.src}
                      alt={banner.description || "صورة من نحن"}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            )}
          </AppContainer>
        </div>
      </AppSection>

      <AppSection bg="white" py="sm">
        <AppContainer>
          <div className="about-values w-full">
            <div className="about-values-header mb-10 flex w-full max-w-[920px] translate-y-8 flex-col items-start gap-4 text-right opacity-0 md:mb-12">
              <span className="inline-flex items-center justify-center rounded-full bg-[#F3F5F9] px-4 py-2 text-[13px] font-medium text-[#243A96]">
                قيمنا الأساسية
              </span>
              <h2 className="text-[clamp(20px,2.2vw,25px)] font-medium leading-[1.35] text-[#131313]">
                تعرف على قيمنا الأساسية
              </h2>
              <p className="text-[15px] font-normal leading-[1.75] text-[#13131380] md:text-[16px]">
                {valuesSectionDescription}
              </p>
            </div>

            <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
              {coreValueCards.map((card) => (
                <div
                  key={card.id}
                  className="about-value-card group flex min-h-[220px] translate-y-8 flex-col items-center gap-5 rounded-[16px] border border-[#CFD2D8] p-6 text-center opacity-0 transition-all duration-300 hover:-translate-y-1 hover:border-[#243A96]/30 hover:shadow-[0_24px_50px_-15px_rgba(36,58,150,0.1)] md:gap-6 md:p-8"
                  style={{
                    background:
                      "linear-gradient(127deg, rgba(14, 12, 21, 0.04) 0.73%, rgba(14, 12, 21, 0) 99.05%)",
                    backdropFilter: "blur(1px)",
                  }}
                >
                  <div
                    className={`flex h-[62px] w-[62px] shrink-0 items-center justify-center rounded-[50px] px-[11px] py-[15px] ${card.iconRing}`}
                  >
                    <ValueIcon iconIndex={card.iconIndex} />
                  </div>
                  <div className="flex w-full flex-1 flex-col gap-3">
                    <h3 className="text-center text-[16px] font-semibold text-[#131313] transition-colors duration-300 group-hover:text-[#243A96] md:text-[17px]">
                      {card.title}
                    </h3>
                    <p className="text-center text-[13px] leading-[1.65] text-[#4A556580] transition-colors duration-300 group-hover:text-[#131313]/80 md:text-[14px]">
                      {card.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AppContainer>
      </AppSection>

      <AppSection bg="white" py="sm">
        <AppContainer>
          <div className="about-journey">
            <div className="about-journey-header mx-auto mb-10 flex max-w-[900px] translate-y-8 flex-col gap-3 text-center opacity-0 md:mb-12 md:gap-4">
              <span className="inline-flex items-center justify-center self-center rounded-full bg-[#F3F5F9] px-4 py-2 text-[14px] font-medium text-[#243A96]">
                رحلة نظام حل المحاسبي
              </span>
              {journeyHeadingText ? (
                <h2 className="text-center text-[clamp(20px,2.2vw,26px)] font-medium leading-[1.4] text-[#131313]">
                  رحلة نظام حل المحاسبي نحو النمو في المملكة العربية السعودية
                </h2>
              ) : (
                <h2
                  className="text-center text-[clamp(20px,2.2vw,26px)] font-medium leading-[1.4] text-[#131313]"
                  dangerouslySetInnerHTML={{ __html: FB_JOURNEY_TITLE_HTML }}
                />
              )}
              <p className="text-[15px] font-normal leading-[1.85] text-[#13131380] md:text-[16px]">رحلة نظام حل المحاسبي نحو النمو هي قصة نجاح تُجسّد الالتزام بالابتكار وتقديم حلول مالية ذكية تدعم تطور الأعمال، وتواكب التحول الرقمي، وتمكّن الشركات من إدارة مواردها بكفاءة وثقة </p>
            </div>

            <div className="flex w-full flex-col gap-8 lg:flex-row lg:items-start lg:gap-6 xl:gap-10">
              <div className="about-journey-media group relative mx-auto h-[min(70vw,400px)] w-full max-w-[550px] translate-y-8 shrink-0 overflow-hidden rounded-b-[24px] bg-[#E5E7EB] opacity-0 sm:h-[460px] lg:mx-0 lg:h-[520px]">
                <img
                  key={activeMilestone?.id ?? "journey-fallback"}
                  src={journeyHeroSrc}
                  alt={activeMilestoneTitle || "رحلة الشركة"}
                  className="absolute inset-0 z-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  className="pointer-events-none absolute inset-0 z-[1] rounded-b-[24px]"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(19, 19, 19, 0.35) 0%, rgba(36, 58, 150, 0.15) 45%, rgba(36, 58, 150, 0.45) 100%)",
                  }}
                />
                {activeMilestoneTitle ? (
                  <div className="relative z-[2] flex h-full flex-col justify-center px-6 pt-8 sm:px-8 sm:pt-10 lg:px-10 lg:pt-12">
                    <p className="max-w-full text-right text-[clamp(18px,3.2vw,30px)] font-bold leading-[1.45] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]">
                      {activeMilestoneTitle}
                    </p>
                  </div>
                ) : (
                  <div className="relative z-[2] flex h-full items-center justify-end px-6 py-10 sm:px-8 lg:px-10">
                    <p className="max-w-[95%] text-right text-[clamp(18px,4vw,34px)] font-bold leading-[1.55] text-white">
                      {FB_JOURNEY_IMG_CAPTION}
                    </p>
                  </div>
                )}
              </div>

              <div className="about-journey-timeline mx-auto flex translate-y-8 flex-col items-center gap-3 self-center opacity-0 lg:mx-0 lg:self-start">
                {milestoneRows.flatMap((milestone, i) => {
                  const selected = milestone.id === activeMilestone?.id;
                  const circle = (
                    <button
                      type="button"
                      key={`y-${milestone.id}`}
                      onClick={() => setSelectedMilestoneId(milestone.id)}
                      aria-pressed={selected}
                      aria-label={`عرض محتوى سنة ${milestone.year}`}
                      className={
                        selected
                          ? "flex h-20 w-20 shrink-0 cursor-pointer flex-col items-center justify-center rounded-[200px] border border-[#243A96] bg-[#243A96] text-[18px] font-normal leading-none text-white outline-none ring-offset-2 transition-transform duration-200 hover:scale-105 focus-visible:ring-2 focus-visible:ring-[#243A96]"
                          : "flex h-[50px] w-[50px] shrink-0 cursor-pointer flex-col items-center justify-center rounded-[125px] border-[1.875px] border-[#243A96] bg-white text-[11.25px] font-normal leading-none text-[#131313] outline-none ring-offset-2 transition-transform duration-200 hover:scale-105 hover:border-[#243A96] focus-visible:ring-2 focus-visible:ring-[#243A96]"
                      }
                    >
                      {milestone.year}
                    </button>
                  );
                  if (i < milestoneRows.length - 1) {
                    return [
                      circle,
                      <svg key={`dot-${milestone.id}`} width="6" height="6" viewBox="0 0 6 6" fill="none" className="shrink-0" aria-hidden>
                        <circle cx="3" cy="3" r="3" fill="#243A96" />
                      </svg>,
                    ];
                  }
                  return [circle];
                })}
              </div>

              <div className="about-journey-copy min-w-0 flex-1 translate-y-8 space-y-4 text-right opacity-0">
                {activeMilestone ? (
                  <>
                    {journeyBodyText ? (
                      <p className="whitespace-pre-line text-[16px] font-normal leading-[1.75] text-[#131313] md:text-[18px]">
                        {journeyBodyText}
                      </p>
                    ) : null}
                  </>
                ) : (
                  fallbackJourneyParagraphs.map((block, ji) => (
                    <p
                      key={ji}
                      className="text-[16px] font-normal leading-[1.6] text-[#131313] md:text-[18px]"
                    >
                      {block}
                    </p>
                  ))
                )}
              </div>
            </div>
          </div>
        </AppContainer>
      </AppSection>

      <AppSection bg="white" py="sm" className="hidden">
        <AppContainer>
          <div className="about-team">
            <div className="about-team-header mx-auto mb-10 flex max-w-[900px] translate-y-8 flex-col gap-3 text-center opacity-0 md:mb-12 md:gap-4">
              <span className="inline-flex items-center justify-center self-center rounded-full bg-[#F3F5F9] px-4 py-2 text-[14px] font-medium text-[#243A96]">
                فريق عمل نظام حل المحاسبي
              </span>
              <h2 className="text-center text-[clamp(20px,2.2vw,26px)] font-medium leading-[1.4] text-[#131313]">
                تعريف <span className="text-[#243A96]">فريق</span> عمل نظام حل المحاسبي
              </h2>
              <p className="text-[15px] font-normal leading-[1.85] text-[#13131380] md:text-[16px]">
                تعرف على القوى الدافعة وراء نظام حل المحاسبي ، الفريق الذي يساهم تفانيه وخبرته في نجاحنا وابتكارنا كل يوم
              </p>
            </div>

            <div className="about-team-swiper w-full min-w-0 translate-y-8 opacity-0">
              <Swiper
                modules={[Autoplay]}
                dir="rtl"
                slidesPerView="auto"
                spaceBetween={24}
                loop={teamRows.length >= 4}
                autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
                breakpoints={{ 0: { spaceBetween: 16 }, 640: { spaceBetween: 24 } }}
                className="team-swiper pb-2"
              >
                {teamRows.map((member) => {
                  const sl = member.social_links ?? {};
                  const photo = teamMemberPhotoUrl(member, env.baseUrl);
                  const name = teamMemberName(member, lang);
                  const role = teamMemberPosition(member, lang);
                  return (
                    <SwiperSlide key={member.id} style={{ width: "auto" }}>
                      <article className="group flex h-[540px] w-[360px] max-w-[85vw] shrink-0 flex-col overflow-hidden rounded-[16px] border border-transparent bg-[#F6F6F680] transition-all duration-300 hover:-translate-y-1 hover:border-[#243A96]/15 hover:shadow-[0_24px_50px_-15px_rgba(36,58,150,0.12)]">
                        <div className="relative h-[360px] w-full shrink-0 overflow-hidden rounded-t-[16px] bg-[#E5E7EB]">
                          <img src={photo} alt={name} className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]" loading="lazy" />
                        </div>
                        <div className="flex min-h-0 flex-1 flex-col px-5 pb-6 pt-5">
                          <h3 className="text-right text-[22px] font-normal leading-snug text-[#131313]">{name}</h3>
                          <p className="mb-6 mt-1 text-right text-[18px] font-normal leading-relaxed text-[#131313]">{role}</p>
                          <div className="mt-auto flex flex-wrap items-start justify-start gap-5 text-[#131313]" dir="ltr" aria-label="روابط التواصل">
                            {sl.linkedin ? (
                              <a href={normalizeSocialUrl(sl.linkedin)} target="_blank" rel="noopener noreferrer" className="inline-flex h-[30px] w-[30px] items-center justify-center text-[#131313] transition-colors duration-200 hover:text-[#243A96]" aria-label="LinkedIn">
                                <svg className="h-[30px] w-[30px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                                  <circle cx="4" cy="4" r="2" />
                                </svg>
                              </a>
                            ) : null}
                            {sl.facebook ? (
                              <a href={normalizeSocialUrl(sl.facebook)} target="_blank" rel="noopener noreferrer" className="inline-flex h-[30px] w-[30px] items-center justify-center text-[#131313] transition-colors duration-200 hover:text-[#243A96]" aria-label="Facebook">
                                <svg className="h-[30px] w-[30px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                                </svg>
                              </a>
                            ) : null}
                            {sl.twitter ? (
                              <a href={normalizeSocialUrl(sl.twitter)} target="_blank" rel="noopener noreferrer" className="inline-flex h-[30px] w-[30px] items-center justify-center text-[#131313] transition-colors duration-200 hover:text-[#243A96]" aria-label="X">
                                <svg className="h-[30px] w-[30px]" viewBox="0 0 24 24" fill="currentColor">
                                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                              </a>
                            ) : null}
                            {sl.instagram ? (
                              <a href={normalizeSocialUrl(sl.instagram)} target="_blank" rel="noopener noreferrer" className="inline-flex h-[30px] w-[30px] items-center justify-center text-[#131313] transition-colors duration-200 hover:text-[#243A96]" aria-label="Instagram">
                                <svg className="h-[30px] w-[30px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                  <rect x="2" y="2" width="20" height="20" rx="5" />
                                  <circle cx="12" cy="12" r="4" />
                                  <path d="M17.5 6.5h.01" />
                                </svg>
                              </a>
                            ) : null}
                          </div>
                        </div>
                      </article>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </div>
          </div>
        </AppContainer>
      </AppSection>

      <AppSection bg="white" py="sm">
        <AppContainer>
          <div className="about-ceo">
            <div className="flex flex-col items-stretch justify-around gap-10 lg:flex-row lg:items-start lg:gap-12 xl:gap-14">
              <div className="about-ceo-text order-2 flex min-w-0 flex-1 translate-y-8 flex-col gap-8 opacity-0 lg:order-1 lg:max-w-[52%]">
                <div className="flex items-center gap-4" dir="rtl">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#243A96] shadow-sm transition-transform duration-200 hover:scale-105" aria-hidden>
                    <span className="font-serif text-[30px] font-bold leading-none text-white">&#x201C;</span>
                  </div>
                  <h2 className="text-[clamp(22px,2.2vw,28px)] font-bold leading-tight text-[#131313]">كلمة الرئيس التنفيذي</h2>
                </div>

                <div className="text-right text-[17px] font-normal leading-[1.85] text-[#131313] md:text-[18px]">
                  {ceo?.message}
                </div>

                <div className="mt-1 flex flex-col gap-1 text-right">
                  <span className="text-[18px] font-medium leading-snug text-[#131313]">{ceoName}</span>
                  <span className="text-[16px] font-normal leading-relaxed text-[#131313]">{ceoRole}</span>
                </div>
              </div>

              <div className="about-ceo-photo order-1 w-full shrink-0 translate-y-8 opacity-0 lg:order-2 lg:w-[48%] lg:max-w-[680px]">
                <div className="group relative aspect-[380/460] max-h-[420px] w-full overflow-hidden rounded-[24px] bg-[#E5E7EB] shadow-[0_8px_40px_rgba(0,0,0,0.06)]">
                  <img src={ceoPhoto} alt={ceoName} className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]" />
                </div>
              </div>
            </div>
          </div>
        </AppContainer>
      </AppSection>
    </div>
  );
}
