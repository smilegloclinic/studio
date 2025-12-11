
"use client";

import { AppContextProvider } from '@/contexts/app-context';
import { PatientHeader } from '@/components/patient-dashboard/patient-header';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/hooks/use-app-context';
import React, { useEffect } from 'react';

function PatientDashboardWrapper({ children }: { children: React.ReactNode }) {
    const { role } = useAppContext();
    const router = useRouter();

    useEffect(() => {
        if (role !== 'Patient') {
            router.replace('/login');
        }
    }, [role, router]);

    if (role !== 'Patient') {
        return <div className="flex h-screen items-center justify-center">Redirecting to login...</div>;
    }

    return (
        <div className="min-h-screen w-full flex flex-col bg-muted/40">
            <PatientHeader />
            <main className="flex-1 p-4 md:p-6 lg:p-8">
                {children}
            </main>
        </div>
    )
}

export function PatientDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppContextProvider>
        <PatientDashboardWrapper>
            {children}
        </PatientDashboardWrapper>
    </AppContextProvider>
  );
}
