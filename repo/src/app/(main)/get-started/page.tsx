import AppPageHeader from "@/components/global/AppPageHeader";
import AppSection from "@/components/global/AppSection";
import AppContainer from "@/components/global/AppContainer";
import AppButton from "@/components/global/AppButton";

export default function GetStartedPage() {
  return (
    <div dir="rtl">
      <AppPageHeader
        label="ابدأ الآن"
        title="ابدأ مع نظام حل المحاسبي"
        subDescription="سجّل الآن وابدأ إدارة أعمالك باحترافية"
      />
      <AppSection bg="white" py="lg">
        <AppContainer>
          <AppButton href="/register" variant="filled" size="lg">
            إنشاء حساب
          </AppButton>
        </AppContainer>
      </AppSection>
    </div>
  );
}
