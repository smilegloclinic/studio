

"use client";

import { useAppContext } from "@/hooks/use-app-context";
import { AdminDashboard } from "@/components/dashboard/admin-dashboard";
import { DoctorDashboard } from "@/components/dashboard/doctor-dashboard";
import { ReceptionistDashboard } from "@/components/dashboard/receptionist-dashboard";


export default function DashboardPage() {
  const { role } = useAppContext();

  if (role === 'Doctor') {
    return <DoctorDashboard />;
  }

  if (role === 'Receptionist') {
    return <ReceptionistDashboard />;
  }
  
  return <AdminDashboard />;
}
