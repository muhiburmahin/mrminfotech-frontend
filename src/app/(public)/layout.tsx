import React from 'react';
import { Navbar } from '@/components/public/shared/Navbar';
import { Footer } from '@/components/public/shared/Footer';
import { PublicApiService } from '@/services/public-api.service';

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

  const validEmail =
    companyProfile?.email && companyProfile.email !== 'contact@mrminfotech.com'
      ? companyProfile.email
      : null;

  return (
    <div className="min-h-screen flex flex-col w-full bg-[#F7F5F0] text-[#0A1628]">
      <Navbar
        initialProducts={navProducts}
        initialServices={navServices}
        contactEmail={validEmail}
      />
      <main id="main-content" className="flex-1 w-full">
        {children}
      </main>
      <Footer
        initialCompany={companyProfile}
        initialProducts={navProducts}
        initialServices={navServices}
      />
    </div>
  );
}
