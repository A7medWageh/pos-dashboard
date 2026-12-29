import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { DEFAULT_LOCALE } from "@/lib/locale";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";

export const metadata: Metadata = {
  title: "الصفحة تحت الصيانة",
  robots: { index: false, follow: false },
};

export default async function UnderMaintenancePage() {
  setRequestLocale(DEFAULT_LOCALE);

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      dir="rtl"
    >
      <AppSection bg="light" py="lg">
        <AppContainer>
          <div className="text-center max-w-md mx-auto">
            <h1 className="text-2xl font-bold text-[#243A96] mb-4">
              الصفحة تحت الصيانة
            </h1>
            <p className="text-[#4A5565]">
              نعمل على تحسين الخدمة. سنعود قريباً.
            </p>
          </div>
        </AppContainer>
      </AppSection>
    </div>
  );
}
