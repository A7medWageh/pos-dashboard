import { Fragment } from "react";
import { getHighlightedParts } from "@/lib/textHighlight";
import { Link } from "@/i18n/navigation";

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

type Props = {
  label: string;
  title: string;
  highlights?: string[];
  subDescription: string;
  breadcrumb?: BreadcrumbItem[];
};

export default function AppPageHeader({
  label,
  title,
  highlights = [],
  subDescription,
  breadcrumb = [],
}: Props) {
  const titleParts = getHighlightedParts(title, highlights);

  return (
    <section className="page-header relative bg-[#6C97C50D] pt-[clamp(40px,4.16vw,60px)] pb-[clamp(32px,3.61vw,52px)] overflow-hidden" dir="rtl">
      <div className="absolute top-0 right-0 h-full w-1/3 pointer-events-none hidden md:block">
        <div className="header-shape absolute top-0 right-0 w-[200px] h-[200px] opacity-100" data-aos="fade" data-aos-delay="200">
          <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
            <path d="M200 97.1722C200 153.962 153.962 200 97.1722 200H0V0H102.828C156.495 0 200 43.5055 200 97.1722Z" fill="white" fillOpacity="0.8" />
          </svg>
        </div>
        <div className="header-shape absolute top-0 right-[200px] w-[200px] h-[200px] opacity-100" data-aos="fade" data-aos-delay="300">
          <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
            <rect width="200" height="200" rx="100" fill="white" fillOpacity="0.8" />
          </svg>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 h-full w-1/3 pointer-events-none hidden md:block">
        <div className="header-shape absolute bottom-0 left-0 w-[150px] h-[150px] opacity-100" data-aos="fade" data-aos-delay="400">
          <svg width="150" height="150" viewBox="0 0 150 150" fill="none">
            <rect width="150" height="150" rx="100" fill="white" fillOpacity="0.8" />
          </svg>
        </div>
        <div className="header-shape absolute bottom-0 left-[150px] w-[150px] h-[150px] opacity-100" data-aos="fade" data-aos-delay="500">
          <svg width="150" height="150" viewBox="0 0 150 150" fill="none">
            <path d="M150 72.8792C150 115.472 115.472 150 72.8792 150H0V0H77.1208C117.371 0 150 32.6291 150 72.8792Z" fill="white" fillOpacity="0.8" />
          </svg>
        </div>
      </div>

      <div className="max-w-[1920px] mx-auto px-[clamp(1.25rem,5vw,100px)] relative z-10 flex flex-col items-center text-center">
        {breadcrumb.length > 0 ? (
          <nav className="header-content flex items-center flex-wrap justify-center gap-3 mb-6" data-aos="fade-up" data-aos-delay="100">
            {breadcrumb.map((crumb, ci) => (
              <Fragment key={ci}>
                {ci > 0 && (
                  <div className="flex h-[10px] items-center justify-center w-[12px] text-[#243A96]/50 opacity-60 shrink-0">
                    <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                      <path d="M11 5L1 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M5 9L1 5L5 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                )}
                {crumb.to ? (
                  <Link href={crumb.to} className="bg-[#f3f5f9]/50 hover:bg-[#f3f5f9] transition-colors flex items-center justify-center px-4 py-2 rounded-full shrink-0 group">
                    <span className="text-[#243a96]/50 group-hover:text-[#243a96] transition-colors text-[14px] font-normal leading-tight">{crumb.label}</span>
                  </Link>
                ) : (
                  <div className="bg-[#f3f5f9] flex items-center justify-center px-4 py-2 rounded-full shrink-0">
                    <span className="text-[#243a96] text-[14px] font-normal leading-tight">{crumb.label}</span>
                  </div>
                )}
              </Fragment>
            ))}
          </nav>
        ) : (
          <div className="header-content mb-4" data-aos="fade-up" data-aos-delay="100">
            <div className="inline-flex items-center justify-center bg-[#F3F5F9] px-4 py-2 rounded-full">
              <span className="text-[#243A96] text-[14px] font-normal leading-none">{label}</span>
            </div>
          </div>
        )}

        <h1 className="header-content text-[clamp(20px,1.66vw,24px)] font-medium text-[#131313] leading-[1.6] mb-3 max-w-[900px]" data-aos="fade-up" data-aos-delay="200">
          {titleParts.map((part, index) => (
            <span key={index} className={part.isHighlight ? "text-[#243A96]" : undefined}>
              {part.text}
            </span>
          ))}
        </h1>

        <p className="header-content text-[clamp(14px,1.11vw,16px)] text-[#131313]/50 font-normal leading-relaxed max-w-[850px]" data-aos="fade-up" data-aos-delay="300">
          {subDescription}
        </p>
      </div>
    </section>
  );
}
