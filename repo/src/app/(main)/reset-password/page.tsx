import type { Metadata } from "next";
import AuthLayout from "@/components/AuthLayout";
import ResetPasswordForm from "@/components/forms/ResetPasswordForm";

export const metadata: Metadata = {
  title: "تغيير كلمة المرور - حل التقنية",
};

export default function ResetPasswordPage() {
  return (
    <AuthLayout
      title="استرجاع كلمة المرور 🔐"
      description="يجب أن تكون كلمة المرور الجديدة قوية يفضل استخدام ( & - # - * )"
      backLink="/login"
    >
      <ResetPasswordForm />
    </AuthLayout>
  );
}
