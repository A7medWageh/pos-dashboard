"use client";

import { useRef, useEffect, useState } from "react";

export type SelectOption = { label: string; value: string };

type Props = {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  error?: boolean;
  dir?: "rtl" | "ltr";
  className?: string;
  "aria-label"?: string;
};

const baseButton =
  "w-full h-[40px] rounded-[10px] border px-[12px] text-[13px] bg-transparent outline-none transition-colors text-[#131313] text-right flex items-center justify-between gap-2 min-h-[40px]";
const normalBorder = "border-[#D1D5DC] focus:border-[#243A96] hover:border-[#D0D9F5]";
const errorBorder = "border-red-400 bg-red-50/50";

export default function AppSelect({
  value,
  onChange,
  options,
  placeholder = "اختر",
  error = false,
  dir = "rtl",
  className = "",
  "aria-label": ariaLabel,
}: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selected = options.find((o) => o.value === value);
  const display = selected ? selected.label : placeholder;

  return (
    <div ref={ref} className={`relative ${className}`} dir={dir}>
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className={`${baseButton} ${error ? errorBorder : normalBorder} ${open ? "border-[#243A96] ring-1 ring-[#243A96]/20" : ""}`}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={ariaLabel}
      >
        <span className={selected ? "text-[#131313]" : "text-[#717182]"}>{display}</span>
        <span
          className={`flex-shrink-0 w-4 h-4 flex items-center justify-center transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          aria-hidden
        >
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1.41 0L6 4.58L10.59 0L12 1.41L6 7.41L0 1.41L1.41 0Z" fill="#4A5565" />
          </svg>
        </span>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute z-50 w-full mt-1 py-1 bg-white border border-[#D1D5DC] rounded-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.08)] max-h-[240px] overflow-auto"
          style={{ top: "100%" }}
        >
          <li
            role="option"
            aria-selected={!value}
            className={`px-[12px] py-2 text-[13px] text-right cursor-pointer hover:bg-[#F3F5F9] transition-colors ${!value ? "bg-[#F3F5F9] text-[#131313]" : "text-[#131313]"}`}
            onClick={() => {
              onChange("");
              setOpen(false);
            }}
          >
            {placeholder}
          </li>
          {options.map((opt) => (
            <li
              key={opt.value}
              role="option"
              aria-selected={value === opt.value}
              className={`px-[12px] py-2 text-[13px] text-right cursor-pointer hover:bg-[#F3F5F9] transition-colors ${value === opt.value ? "bg-[#EEF1FF] text-[#243A96] font-medium" : "text-[#131313]"}`}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
