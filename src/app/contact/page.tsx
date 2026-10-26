import React from 'react';
import type { Metadata } from 'next';
import { getCmsWebsiteSettings } from '@/lib/cms/websiteSettings';
import { ContactPageClient } from '@/components/contact/ContactPageClient';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Contact Grow Invicta | Sprint Inquiries & Architecture Calls',
  description: 'Direct engineering inquiries and architectural consultations. No account managers or sales bureaucracy.',
  alternates: {
    canonical: 'https://growinvicta.com/contact/',
  },
};

export default async function ContactPage() {
  const settings = await getCmsWebsiteSettings();
  return <ContactPageClient settings={settings} />;
}
