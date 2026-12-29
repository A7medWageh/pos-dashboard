import type { Metadata } from "next";
import AuthLayout from "@/components/AuthLayout";
import OtpForm from "@/components/forms/OtpForm";

export const metadata: Metadata = {
  title: "التحقق الثنائي - حل التقنية",
};

export default function OtpPage() {
  return (
    <AuthLayout
      title="التحقق الثنائي 💬"
      description="تم إرسال رمز التحقق إلى البريد الإلكتروني الذي أدخلته"
      backLink="/forgot-password"
    >
      <OtpForm />
    </AuthLayout>
  );
}
