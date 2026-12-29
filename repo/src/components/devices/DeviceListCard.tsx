import { Link } from "@/i18n/navigation";
import type { DeviceListRow } from "@/services/devices";

const POS_FALLBACK = "/assets/images/pos.webp";

interface DeviceListCardProps {
  device: DeviceListRow;
}

export default function DeviceListCard({ device }: DeviceListCardProps) {
  return (
    <Link
      href={`/devices/?slug=${encodeURIComponent(device.slug)}`}
      className="device-item flex min-w-0 flex-col gap-6 border-b border-[#243A96] pb-[24px]"
    >
      <div
        className="relative min-w-0 overflow-hidden rounded-[24px] px-[8px] md:px-[24px] py-[20px] md:py-[auto] transition-all duration-500 group"
        style={{
          background:
            "linear-gradient(109.08deg, rgba(230,219,255,0.2) 0%, rgba(246,246,246,0.2) 44.95%, rgba(216,215,255,0.2) 101.53%)",
        }}
      >
        <div className="absolute top-[18px] left-[16px] z-20">
          <div className="w-[35px] h-[35px] bg-white rounded-full shadow-sm flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-1 group-hover:-translate-x-1">
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
              <path
                d="M8.8163 0.000870161L1.38957 0.293461C1.25121 0.301925 1.11373 0.337581 0.985017 0.398382C0.725727 0.514963 0.51493 0.72576 0.398349 0.98505C0.337547 1.11376 0.301892 1.25124 0.293428 1.3896L0.000835705 8.81633C-0.00462057 8.95482 0.0172546 9.09088 0.0652121 9.21674C0.11317 9.3426 0.18627 9.4558 0.28034 9.54987C0.470324 9.73985 0.734187 9.8404 1.01388 9.82938C1.29358 9.81836 1.5662 9.69668 1.77176 9.49111C1.97733 9.28555 2.09901 9.01293 2.11003 8.73323L2.29542 3.83931L8.42364 9.96753C8.61285 10.1567 8.87563 10.2569 9.15419 10.2459C9.43275 10.2349 9.70425 10.1137 9.90898 9.90902C10.1137 9.70429 10.2349 9.43278 10.2459 9.15422C10.2568 8.87567 10.1567 8.61288 9.9675 8.42367L3.83928 2.29545L8.7332 2.11006C8.87183 2.10516 9.01028 2.07286 9.14056 2.01501C9.27085 1.95717 9.39039 1.87492 9.4923 1.77301C9.5942 1.67111 9.67645 1.55157 9.7343 1.42128C9.79215 1.29099 9.82445 1.15254 9.82934 1.01392C9.83537 0.875244 9.8139 0.738911 9.76615 0.612785C9.7184 0.486659 9.64533 0.373236 9.55116 0.279057C9.45698 0.184878 9.34355 0.111807 9.21743 0.0640611C9.0913 0.0163148 8.95497 -0.00516122 8.8163 0.000870161Z"
                fill="#030205"
              />
            </svg>
          </div>
        </div>

        <div className="flex min-w-0 items-center gap-[24px] lg:flex-row flex-col-reverse">
          <div className="flex min-w-0 grow flex-col items-start gap-[12px] w-full md:w-auto">
            {device.label && (
              <div className="max-w-full rounded-[32px] border border-[#243A96] px-[10px] py-[4px]">
                <span className="text-[12px] font-normal text-[#0A0C14]">
                  {device.label}
                </span>
              </div>
            )}
            <h2 className="w-full text-[clamp(18px,1.66vw,24px)] font-medium text-[#0A0C14]">
              {device.name}
            </h2>
            <p className="w-full text-[clamp(12px,1.11vw,14px)] leading-[24px] text-[#494C58]">
              {device.shortDesc}
            </p>
          </div>
          <div className="relative w-full lg:w-[clamp(200px,17.36vw,280px)] h-[clamp(160px,18vw,220px)] min-h-[211px] md:min-h-auto shrink-0 overflow-hidden rounded-[16px] bg-white/70">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={device.image || POS_FALLBACK}
              alt={device.name}
              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </Link>
  );
}
