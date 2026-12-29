import AppNavbar from "@/components/ui/AppNavbar";
import AppSidebar from "@/components/ui/AppSidebar";
import AppFooter from "@/components/ui/AppFooter";
import AOSProvider from "@/components/providers/AOSProvider";
import LoadingScreen from "@/components/ui/LoadingScreen";
import PageTransition from "@/components/ui/PageTransition";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AOSProvider>
      <LoadingScreen />
      <PageTransition />
      <div className="min-h-screen bg-white overflow-x-hidden">
        <AppNavbar />
        <AppSidebar />
        <div className="min-h-screen flex flex-col pt-[66px]">
          <main className="flex-1">{children}</main>
          <AppFooter />
        </div>
        <FloatingWhatsApp />
      </div>
    </AOSProvider>
  );
}
