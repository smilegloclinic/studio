
"use client";

import { AppContextProvider } from '@/contexts/app-context';
import { SidebarProvider, Sidebar, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/dashboard/sidebar-nav';
import { DashboardHeader } from '@/components/dashboard/header';

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppContextProvider>
      <SidebarProvider>
        <div className="min-h-screen w-full flex">
          <Sidebar>
            <SidebarNav />
          </Sidebar>
          <div className="flex-1 flex flex-col">
            <DashboardHeader />
            <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 bg-muted/30">
              {children}
            </main>
          </div>
        </div>
      </SidebarProvider>
    </AppContextProvider>
  );
}
