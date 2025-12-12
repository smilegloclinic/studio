
import type {Metadata} from 'next';
import '../globals.css';
import { Toaster } from "@/components/ui/toaster"
import { AppContextProvider } from '@/contexts/app-context';
import { PatientDashboardLayout } from '@/components/patient-dashboard/patient-dashboard-layout';

export const metadata: Metadata = {
  title: 'Patient Portal - ClinicFlow',
  description: 'Your personal health records and appointments.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <AppContextProvider>
          <PatientDashboardLayout>
            {children}
          </PatientDashboardLayout>
          <Toaster />
        </AppContextProvider>
      </body>
    </html>
  );
}
