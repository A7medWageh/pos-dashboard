import { Icon } from "@iconify/react";

interface AdvantageFeatureCardProps {
  title: string;
  description: string;
  icon: string;
  iconKind: "iconify" | "image";
  list: string[];
}

export default function AdvantageFeatureCard({
  title,
  description,
  icon,
  iconKind,
  list,
}: AdvantageFeatureCardProps) {
  return (
    <div className="feature-card group h-full min-w-0 overflow-hidden bg-white border border-[#6C97C533] rounded-[14px] p-[clamp(20px,1.66vw,24px)] transition-all duration-500 hover:shadow-[0_24px_50px_-15px_rgba(36,58,150,0.1)] hover:-translate-y-2">
      <div className="flex h-full min-w-0 flex-col gap-[18px]">
        <div className="w-[clamp(48px,4.44vw,64px)] h-[clamp(48px,4.44vw,64px)] rounded-[16px] bg-[#F7FAFC] flex items-center justify-center transition-colors duration-300 group-hover:bg-[#e4e9ec]">
          {iconKind === "iconify" ? (
            <Icon
              icon={icon}
              className=" transition-colors group-hover:text-[#1e2f7a] size-[clamp(24px,2.22vw,32px)]"
              aria-hidden
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={icon}
              alt={title}
              className="w-[50%] h-[50%] object-contain"
              loading="lazy"
            />
          )}
        </div>

        <div className="flex min-w-0 grow flex-col gap-[10px]">
          <h3 className="text-[clamp(15px,1.25vw,18px)] font-bold text-[#131313] transition-colors group-hover:text-[#243A96]">
            {title}
          </h3>
          <p className="text-[clamp(12px,1.11vw,14px)] text-[#13131380] leading-[1.7]">
            {description}
          </p>
        </div>

        {list.length > 0 && (
          <div className="flex min-w-0 flex-wrap gap-x-6 gap-y-3 border-t border-[#13131310] pt-[10px]">
            {list.map((sub, si) => (
              <div key={si} className="flex min-w-0 max-w-full items-start gap-2">
                <div className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#243A96]/70 transition-colors group-hover:bg-[#243A96]" />
                <span className="min-w-0 text-[clamp(11px,0.97vw,13px)] font-medium text-[#13131380] transition-colors group-hover:text-[#131313]">
                  {sub}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
