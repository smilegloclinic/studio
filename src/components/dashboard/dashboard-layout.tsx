"use client";

import { AppContextProvider } from '@/contexts/app-context';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/dashboard/sidebar-nav';
import { DashboardHeader } from '@/components/dashboard/header';
import { Toaster } from "@/components/ui/toaster";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppContextProvider>
      <SidebarProvider>
        <div className="min-h-screen w-full">
            <Sidebar>
                <div className="flex h-full flex-col">
                    <SidebarNav />
                </div>
            </Sidebar>
            <SidebarInset>
                <div className="flex h-full max-h-screen flex-col">
                    <DashboardHeader />
                    <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
                        {children}
                    </main>
                </div>
            </SidebarInset>
        </div>
        <Toaster />
      </SidebarProvider>
    </AppContextProvider>
  );
}
