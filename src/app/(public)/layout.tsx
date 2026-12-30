import React from 'react';
import { Navbar } from '@/components/public/shared/Navbar';
import { Footer } from '@/components/public/shared/Footer';
import { PublicApiService } from '@/services/public-api.service';
import { ScrollProgressBar } from '@/components/ui/animations';

export const revalidate = 3600;

export default async function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [navProducts, navServices, companyProfile] = await Promise.all([
    PublicApiService.getProducts({ placement: 'nav' }),
    PublicApiService.getServices({ placement: 'nav' }),
    PublicApiService.getCompanyProfile(),
  ]);

  return (
    <div className="min-h-screen flex flex-col w-full bg-[var(--theme-bg-canvas)] text-[var(--theme-text-primary)] transition-colors duration-150">
      <ScrollProgressBar />
      <Navbar initialProducts={navProducts} initialServices={navServices} />
      <main id="main-content" className="flex-1 w-full">{children}</main>
      <Footer initialCompany={companyProfile} initialProducts={navProducts} initialServices={navServices} />
    </div>
  );
}
