import AppPageHeader from "@/components/global/AppPageHeader";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";

export default function ServicesPage() {
  return (
    <div dir="rtl">
      <AppPageHeader
        label="خدماتنا"
        title="خدمات نظام حل المحاسبي"
        subDescription="مجموعة الخدمات المتكاملة"
      />
      <AppSection bg="white" py="lg">
        <AppContainer>
          <p className="text-[#4A5565]">محتوى الخدمات</p>
        </AppContainer>
      </AppSection>
    </div>
  );
}
