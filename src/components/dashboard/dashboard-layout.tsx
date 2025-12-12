

"use client";

import { Sidebar, SidebarProvider } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/dashboard/sidebar-nav';
import { DashboardHeader } from '@/components/dashboard/header';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/hooks/use-app-context';
import React, { useEffect } from 'react';

function DashboardWrapper({ children }: { children: React.ReactNode }) {
    const { role } = useAppContext();
    const router = useRouter();

    useEffect(() => {
        if (role === 'Patient') {
            router.replace('/login');
        }
    }, [role, router]);

    if (role === 'Patient') {
        return <div className="flex h-screen items-center justify-center">Redirecting to login...</div>;
    }

    return (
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
    );
}

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
      <DashboardWrapper>
          {children}
      </DashboardWrapper>
  );
}
