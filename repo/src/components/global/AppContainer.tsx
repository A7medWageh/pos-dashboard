import { type ReactNode } from "react";

export default function AppContainer({ children }: { children: ReactNode }) {
  return (
    <div className="w-full max-w-[1920px] mx-auto px-[clamp(1.25rem,5.2vw,100px)] relative z-10">
      {children}
    </div>
  );
}
