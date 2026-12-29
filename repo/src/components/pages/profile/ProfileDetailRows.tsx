import { Icon } from "@iconify/react";

const PROFILE_LABEL_COL =
  "w-[clamp(120px,28vw,180px)] shrink-0 text-[13px] font-normal leading-snug text-[#64748B]";

export function ProfileInfoRow({
  label,
  value,
  valueDir,
  icon,
  isRtl,
}: {
  label: string;
  value: string;
  valueDir?: "ltr" | "rtl";
  icon: string;
  isRtl: boolean;
}) {
  const valueAlign = isRtl ? "text-right" : "text-left";
  const labelAlign = isRtl ? "text-right" : "text-left";

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="flex w-full items-center gap-x-[clamp(10px,1.5vw,16px)] py-[12px]"
    >
      <Icon icon={icon} className="size-[19px] shrink-0 text-[#94A3B8]" aria-hidden />
      <span className={`${PROFILE_LABEL_COL} ${labelAlign}`}>{label}</span>
      <span
        className="shrink-0 px-[2px] text-[14px] font-normal leading-none text-[#8a98a8]"
        aria-hidden
      >
        :
      </span>
      <span
        dir={valueDir ?? (isRtl ? "rtl" : "ltr")}
        className={`min-w-0 flex-1 text-[14px] font-normal leading-relaxed text-[#475569] ${valueAlign} ${
          valueDir === "ltr" ? "unicode-bidi-plaintext" : ""
        }`}
      >
        {value}
      </span>
    </div>
  );
}

export function ProfileStoreLinkRow({
  label,
  storeUrl,
  isRtl,
}: {
  label: string;
  storeUrl: string;
  isRtl: boolean;
}) {
  const labelAlign = isRtl ? "text-right" : "text-left";
  const valueAlign = isRtl ? "text-right" : "text-left";

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="flex w-full items-center gap-x-[clamp(10px,1.5vw,16px)] py-[12px]"
    >
      <Icon icon="mdi:link-variant" className="size-[19px] shrink-0 text-[#94A3B8]" aria-hidden />
      <span className={`${PROFILE_LABEL_COL} ${labelAlign}`}>{label}</span>
      <span
        className="shrink-0 px-[2px] text-[14px] font-normal leading-none text-[#8a98a8]"
        aria-hidden
      >
        :
      </span>
      <div
        className={`flex min-w-0 flex-1 items-center gap-[6px] ${isRtl ? "justify-start" : "justify-start"}`}
      >
        {storeUrl ? (
          <>
            <Icon icon="mdi:open-in-new" className="size-[17px] shrink-0 text-[#2563EB] mr-[6px]" aria-hidden />
            <a
              href={storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className={`min-w-0 truncate text-[14px] font-normal text-[#2563EB] underline decoration-[#2563EB]/30 underline-offset-[2px] hover:text-[#1d4ed8] ${valueAlign}`}
            >
              {storeUrl}
            </a>
          </>
        ) : (
          <span className={`text-[14px] font-normal text-[#475569] ${valueAlign}`}>.......</span>
        )}
      </div>
    </div>
  );
}
