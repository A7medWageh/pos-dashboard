import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  const heights = {
    sm: 'h-6',
    md: 'h-8',
    lg: 'h-10',
  };

  return (
    <div className={`inline-flex items-center gap-1 font-bold select-none ${className}`}>
      <svg
        viewBox="0 0 160 55"
        className={`${heights[size]} w-auto`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Shaddah on top */}
        <path
          d="M32 18 C32 14, 35 14, 35 18 C35 14, 38 14, 38 18"
          stroke="#1E3A8A"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="dark:stroke-sky-400"
        />

        {/* Diagonal stroke over 7 */}
        <line
          x1="62"
          y1="10"
          x2="78"
          y2="7"
          stroke="#1E3A8A"
          strokeWidth="3.5"
          strokeLinecap="round"
          className="dark:stroke-sky-400"
        />

        {/* Arabic Haa & Lam curve */}
        <path
          d="M 32 23 L 32 38 C 32 46, 44 46, 48 38 L 48 23"
          stroke="#1E3A8A"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="dark:stroke-sky-400"
        />
        <path
          d="M 48 36 L 82 36"
          stroke="#1E3A8A"
          strokeWidth="5"
          strokeLinecap="round"
          className="dark:stroke-sky-400"
        />

        {/* Small colorful vertical stripes next to 7 */}
        <line x1="58" y1="18" x2="58" y2="24" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        <line x1="61" y1="18" x2="61" y2="24" stroke="#FB7185" strokeWidth="2" strokeLinecap="round" />
        <line x1="64" y1="18" x2="64" y2="24" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />

        {/* Stylized Cyan '7' */}
        <path
          d="M 61 17 L 82 17 C 82 22, 78 28, 73 44"
          stroke="#00A3E0"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Latin 'A' */}
        <path
          d="M 87 44 L 97 17 L 108 44"
          stroke="#1E3A8A"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="dark:stroke-sky-400"
        />
        <line
          x1="91"
          y1="34"
          x2="104"
          y2="34"
          stroke="#1E3A8A"
          strokeWidth="4"
          className="dark:stroke-sky-400"
        />

        {/* Latin 'L' */}
        <path
          d="M 116 17 L 116 44 L 134 44"
          stroke="#1E3A8A"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="dark:stroke-sky-400"
        />
      </svg>
    </div>
  );
};

