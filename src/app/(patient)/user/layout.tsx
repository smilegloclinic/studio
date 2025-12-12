
"use client";

import { PatientDashboardLayout } from '@/components/patient-dashboard/patient-dashboard-layout';
import React from 'react';


export default function PatientUserLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <PatientDashboardLayout>
        {children}
    </PatientDashboardLayout>
  );
}
