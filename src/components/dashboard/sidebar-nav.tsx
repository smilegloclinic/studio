"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Calendar,
  Users,
  FileText,
  DollarSign,
  PenSquare,
  Building,
} from "lucide-react";

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { useAppContext } from "@/hooks/use-app-context";
import { Role } from "@/lib/types";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard", roles: ["Admin", "Doctor", "Receptionist", "Finance", "Author"] },
  { href: "/dashboard/appointments", icon: Calendar, label: "Appointments", roles: ["Admin", "Doctor", "Receptionist"] },
  { href: "/dashboard/patients", icon: Users, label: "Patients", roles: ["Admin", "Doctor", "Receptionist", "Author"] },
  { href: "/dashboard/billing", icon: DollarSign, label: "Billing", roles: ["Admin", "Finance"] },
  { href: "/dashboard/records", icon: FileText, label: "EMR", roles: ["Admin", "Doctor"] },
  { href: "/dashboard/content", icon: PenSquare, label: "Content", roles: ["Admin", "Author"] },
];

export function SidebarNav() {
  const pathname = usePathname();
  const { role } = useAppContext();

  const isNavItemVisible = (itemRoles: Role[]) => {
    return itemRoles.includes(role);
  };

  return (
    <>
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6 text-primary"
            >
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
            </svg>
            <span className="text-lg font-semibold font-headline">ClinicFlow</span>
        </Link>
      </SidebarHeader>
      <SidebarMenu className="flex-1">
        {navItems.map((item) =>
          isNavItemVisible(item.roles) ? (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ) : null
        )}
      </SidebarMenu>
      <SidebarFooter>
        {/* Placeholder for footer items */}
      </SidebarFooter>
    </>
  );
}
