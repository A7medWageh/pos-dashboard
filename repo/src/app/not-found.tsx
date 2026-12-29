import { Link } from "@/i18n/navigation";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white" dir="rtl">
      <div className="text-center px-6">
        <div className="mb-8">
          <span className="text-[120px] md:text-[180px] font-bold text-[#243A96]/10 leading-none select-none">
            404
          </span>
        </div>
        <h1 className="text-[clamp(20px,2.5vw,32px)] font-semibold text-[#131313] mb-4">
          الصفحة غير موجودة
        </h1>
        <p className="text-[clamp(14px,1.2vw,16px)] text-[#131313]/60 mb-8 max-w-md mx-auto leading-relaxed">
          عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها إلى عنوان آخر.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-[#243A96] hover:bg-[#1a2d7a] text-white text-[15px] font-medium transition-colors shadow-lg"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="rotate-180">
            <path d="M4.167 10h11.666M10 4.167L15.833 10 10 15.833" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          العودة للرئيسية
        </Link>
      </div>
    </div>
  );
}
