import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { SidebarProvider, Sidebar, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex flex-1">
        <Sidebar>
          <DashboardSidebar />
        </Sidebar>
        <div className="flex flex-col flex-1">
            <header className="flex h-14 lg:h-[60px] items-center gap-4 border-b bg-background/95 px-6 sticky top-16 md:top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <SidebarTrigger className="md:hidden" />
                <h1 className="text-lg font-semibold md:text-2xl">Dashboard</h1>
            </header>
            <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
                {children}
            </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
