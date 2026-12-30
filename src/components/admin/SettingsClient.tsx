'use client';

import React from 'react';
import { CompanyProfileForm } from '@/components/admin/forms/CompanyProfileForm';

export function SettingsClient() {
  return (
    <div className="space-y-6">
      <CompanyProfileForm />
    </div>
  );
}

export default SettingsClient;
