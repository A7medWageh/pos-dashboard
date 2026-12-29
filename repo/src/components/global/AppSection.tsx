import { type CSSProperties, type ReactNode } from "react";

const bgMap = {
  white: "bg-white",
  light: "bg-[#F9FAFB]",
  "gradient-teal":
    "bg-[linear-gradient(135deg,#64ccc50d_0%,#ffffff0d_50%,#64ccc50d_100%)]",
  none: "",
} as const;

const pyMap = {
  sm: "py-[clamp(30px,3.47vw,50px)]",
  md: "py-[clamp(40px,4.86vw,70px)]",
  lg: "py-[clamp(60px,6.25vw,90px)]",
} as const;

interface AppSectionProps {
  bg?: keyof typeof bgMap;
  py?: keyof typeof pyMap;
  children: ReactNode;
  className?: string;
  id?: string;
  style?: CSSProperties;
}

export default function AppSection({
  bg = "white",
  py = "lg",
  children,
  className = "",
  id,
  style,
}: AppSectionProps) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden ${pyMap[py]} ${bgMap[bg]} ${className}`}
      dir="rtl"
      style={style}
    >
      {children}
    </section>
  );
}
