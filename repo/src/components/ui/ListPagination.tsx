"use client";

import { Link } from "@/i18n/navigation";

interface ListPaginationProps {
  basePath: string;
  currentPage: number;
  lastPage: number;
  hasPrev: boolean;
  hasNext: boolean;
  extraQuery?: Record<string, string | undefined>;
}

function buildHref(
  basePath: string,
  page: number,
  extraQuery?: Record<string, string | undefined>,
): string {
  const params = new URLSearchParams();
  if (page > 1) params.set("page", String(page));
  if (extraQuery) {
    for (const [key, value] of Object.entries(extraQuery)) {
      if (value) params.set(key, value);
    }
  }
  const qs = params.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

export default function ListPagination({
  basePath,
  currentPage,
  lastPage,
  hasPrev,
  hasNext,
  extraQuery,
}: ListPaginationProps) {
  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
      {hasPrev ? (
        <Link
          href={buildHref(basePath, currentPage - 1, extraQuery)}
          rel="prev"
          className="min-w-[88px] rounded-[10px] border border-[#E7EAEE] px-4 py-2 text-center text-sm text-[#131313] transition-colors hover:border-[#243A96] hover:text-[#243A96]"
        >
          السابق
        </Link>
      ) : (
        <span className="min-w-[88px] cursor-not-allowed rounded-[10px] border border-[#E7EAEE] px-4 py-2 text-center text-sm text-[#131313] opacity-40">
          السابق
        </span>
      )}
      <span className="px-3 text-sm text-[#4A5565]">
        {currentPage} / {lastPage}
      </span>
      {hasNext ? (
        <Link
          href={buildHref(basePath, currentPage + 1, extraQuery)}
          rel="next"
          className="min-w-[88px] rounded-[10px] border border-[#E7EAEE] px-4 py-2 text-center text-sm text-[#131313] transition-colors hover:border-[#243A96] hover:text-[#243A96]"
        >
          التالي
        </Link>
      ) : (
        <span className="min-w-[88px] cursor-not-allowed rounded-[10px] border border-[#E7EAEE] px-4 py-2 text-center text-sm text-[#131313] opacity-40">
          التالي
        </span>
      )}
    </div>
  );
}
