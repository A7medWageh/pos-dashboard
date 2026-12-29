"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

interface FaqAccordionProps {
  question: string;
  answer: string;
}

export default function FaqAccordion({ question, answer }: FaqAccordionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    if (isOpen) {
      gsap.to(el, {
        height: "auto",
        opacity: 1,
        duration: 0.6,
        ease: "power3.out",
      });
    } else {
      gsap.to(el, {
        height: 0,
        opacity: 0,
        duration: 0.4,
        ease: "power3.inOut",
      });
    }
  }, [isOpen]);

  return (
    <div className="faq-item-wrapper mb-4 overflow-hidden">
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="w-full bg-[#F6F6F680] hover:bg-[#F6F6F6] transition-all duration-300 rounded-[20px] p-[clamp(16px,1.25vw,20px)] flex items-center justify-between text-start outline-none group"
        aria-expanded={isOpen}
      >
        <span className="text-[clamp(14px,1.11vw,16px)] font-medium text-[#131313] leading-relaxed max-w-[90%]">
          {question}
        </span>
        <div
          className={`icon-wrapper transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
            <path
              d="M1.41 0L6 4.58L10.59 0L12 1.41L6 7.41L0 1.41L1.41 0Z"
              fill="#131313"
            />
          </svg>
        </div>
      </button>

      <div
        ref={contentRef}
        className="faq-content-container h-0 opacity-0 overflow-hidden bg-[#F6F6F680] rounded-b-[20px] -mt-4 pt-4"
      >
        <div
          className="p-[clamp(16px,1.25vw,20px)] text-[clamp(13px,1vw,14.5px)] text-[#131313]/60 leading-[1.8]"
          dangerouslySetInnerHTML={{ __html: answer }}
        />
      </div>
    </div>
  );
}
