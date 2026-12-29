import type { Metadata } from "next";
import AuthLayout from "@/components/AuthLayout";
import LoginForm from "@/components/forms/LoginForm";

export const metadata: Metadata = {
  title: "تسجيل الدخول - حل التقنية",
};

export default function LoginPage() {
  return (
    <AuthLayout
      title="سجّل دخولك وابدأ إدارة أعمالك بسهولة"
      titleHighlight="مرحباً بعودتك !"
      description="أهلاً بك مجدداً في نظام حل ! سجل دخولك الآن للوصول إلى حسابك وإدارة أعمالك بكل سهولة"
      backLink="/"
    >
      <LoginForm />
    </AuthLayout>
  );
}
