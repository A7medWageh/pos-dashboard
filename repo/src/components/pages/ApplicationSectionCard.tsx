import { Link } from "@/i18n/navigation";
import { withPlaceholder } from "@/lib/image-placeholder";

interface ApplicationSectionCardProps {
  title: string;
  descriptionPlain: string;
  image: string;
  to: string;
  dateLabel?: string;
}

export default function ApplicationSectionCard({
  title,
  descriptionPlain,
  image,
  to,
  dateLabel,
}: ApplicationSectionCardProps) {
  const displayImage = withPlaceholder(image);

  const descriptionDisplay = descriptionPlain.trim() ? descriptionPlain : "\u00A0";

  return (
    <Link
      href={to}
      className="app-card flex h-full min-h-0 flex-col group bg-white border border-[#CFD2D8] rounded-[20px] overflow-hidden transition-all duration-500 hover:shadow-[0_24px_50px_rgba(36,58,150,0.06)]"
    >
      <div className="relative m-[24px] h-[240px] shrink-0 overflow-hidden rounded-[16px] bg-[#F7FAFC] flex items-center justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={displayImage}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
      </div>

      <div className="flex min-h-0 flex-1 flex-col px-[24px] pb-[24px]">
        <div className="flex min-h-[1rem] items-start justify-between gap-2">
          <h3 className="line-clamp-2 flex-1 text-right text-[clamp(14px,1.11vw,16px)] font-semibold leading-snug text-[#131313]">
            {title}
          </h3>
          {dateLabel?.trim() && (
            <span className="shrink-0 text-[clamp(12px,0.97vw,14px)] text-[#969696]">
              {dateLabel}
            </span>
          )}
        </div>
        <p className="mt-3 min-h-[1.8rem] text-right text-[clamp(12px,0.97vw,14px)] leading-[1.6] text-[#4A5565] line-clamp-2">
          {descriptionDisplay}
        </p>

        <div className="mt-auto flex cursor-pointer items-center justify-start gap-2 pt-4 group/read">
          <span className="text-[clamp(13px,1.11vw,15px)] text-[#131313] transition-colors group-hover/read:text-[#243A96]">
            عرض المزيد
          </span>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              opacity="0.5"
              d="M13.1705 4.5062C12.8975 4.13562 12.3759 4.05646 12.0053 4.32939C11.7175 4.54138 11.4439 4.75343 11.2055 4.9394C10.7299 5.31066 10.0927 5.82177 9.45319 6.37706C8.81777 6.92876 8.16085 7.54045 7.65627 8.11153C7.40485 8.39608 7.1736 8.69024 7.00069 8.97708C6.8416 9.24099 6.66619 9.60366 6.66619 10.0004C6.66619 10.3972 6.8416 10.7599 7.00069 11.0238C7.1736 11.3107 7.40485 11.6047 7.65627 11.8893C8.16085 12.4604 8.81777 13.0721 9.45319 13.6238C10.0927 14.1791 10.7299 14.6902 11.2055 15.0615C11.4439 15.2474 11.7175 15.4595 12.0053 15.6715C12.3759 15.9444 12.8975 15.8652 13.1705 15.4947C13.2802 15.3457 13.333 15.1723 13.3328 15.0005L13.3329 10.0004V5.00038C13.333 4.82855 13.2802 4.65517 13.1705 4.5062Z"
              fill="#131313"
            />
            <path
              d="M7.65627 8.11153C7.40485 8.39608 7.1736 8.69024 7.00069 8.97708C6.8416 9.24099 6.66619 9.60366 6.66619 10.0004C6.66619 10.3972 6.8416 10.7599 7.00069 11.0238C7.1736 11.3107 7.40485 11.6047 7.65627 11.8893C8.16085 12.4604 8.81777 13.0721 9.45319 13.6238C10.0927 14.1791 10.7299 14.6902 11.2055 15.0615C11.4439 15.2474 11.7175 15.4595 12.0053 15.6715C12.3759 15.9444 12.8975 15.8652 13.1705 15.4947C13.2802 15.3457 13.333 15.1723 13.3328 15.0005L13.3329 10.8337L9.12377 6.66699C8.59594 7.13829 8.07394 7.63883 7.65627 8.11153Z"
              fill="#131313"
            />
          </svg>
        </div>
      </div>
    </Link>
  );
}
