import type { Metadata } from "next";
import AuthLayout from "@/components/AuthLayout";
import ForgotPasswordForm from "@/components/forms/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "استرجاع كلمة المرور - حل التقنية",
};

export default function ForgotPasswordPage() {
  return (
    <AuthLayout
      title="استرجاع كلمة المرور 🔑"
      description="أدخل بريدك الإلكتروني وسنرسل إليك رمز التحقق لإعادة تعيين كلمة المرور"
      backLink="/login"
    >
      <ForgotPasswordForm />
    </AuthLayout>
  );
}
