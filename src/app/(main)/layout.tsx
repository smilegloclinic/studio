
import type {Metadata} from 'next';
import '../globals.css';
import { Toaster } from "@/components/ui/toaster"
import { Header } from '@/components/main/header';
import { AppContextProvider } from '@/contexts/app-context';
import { Footer } from '@/components/main/footer';

export const metadata: Metadata = {
  title: 'Smile & Glo',
  description: 'The all-in-one management solution for modern clinics.',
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
      <body>
        <AppContextProvider>
            <Header />
            {children}
            <Footer />
          <Toaster />
        </AppContextProvider>
      </body>
    </html>
  );
}
