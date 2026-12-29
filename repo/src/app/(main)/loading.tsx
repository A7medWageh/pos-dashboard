export default function MainLoading() {
  return (
    <div className="min-h-screen bg-white" dir="rtl">
      <section className="relative bg-[#6C97C50D] pt-[clamp(40px,4.16vw,60px)] pb-[clamp(32px,3.61vw,52px)]">
        <div className="max-w-[1920px] mx-auto px-[clamp(1.25rem,5vw,100px)] flex flex-col items-center text-center gap-3">
          <div className="h-9 w-32 rounded-full skeleton-shimmer" />
          <div className="h-7 w-[min(90%,600px)] rounded-lg skeleton-shimmer" />
          <div className="h-5 w-[min(70%,500px)] rounded-md skeleton-shimmer" />
        </div>
      </section>

      <div className="max-w-[1920px] mx-auto px-[clamp(1.25rem,5vw,100px)] py-[clamp(2rem,4vw,60px)]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl border border-[#f0f0f0] p-6 flex flex-col gap-4"
            >
              <div className="w-full aspect-[16/10] rounded-xl skeleton-shimmer" />
              <div className="h-5 w-3/4 rounded-md skeleton-shimmer" />
              <div className="flex flex-col gap-2">
                <div className="h-4 w-full rounded skeleton-shimmer" />
                <div className="h-4 w-5/6 rounded skeleton-shimmer" />
                <div className="h-4 w-2/3 rounded skeleton-shimmer" />
              </div>
              <div className="h-10 w-32 rounded-full skeleton-shimmer mt-2" />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .skeleton-shimmer {
          background: linear-gradient(
            -135deg,
            #f6f7f8 0%,
            #edeef1 20%,
            #f6f7f8 40%,
            #f6f7f8 100%
          );
          background-size: 1000px 100%;
          background-position: -500px 0;
          animation: shimmer 1.5s linear infinite;
        }
        @keyframes shimmer {
          to { background-position: 500px 0; }
        }
      `}</style>
    </div>
  );
}
