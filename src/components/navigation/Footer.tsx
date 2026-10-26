import React from 'react';
import { getCmsWebsiteSettings } from '@/lib/cms/websiteSettings';
import { getCmsThemeSettings } from '@/lib/cms/theme';
import { FooterClient } from './FooterClient';

export default async function Footer() {
  const [settings, theme] = await Promise.all([
    getCmsWebsiteSettings(),
    getCmsThemeSettings(),
  ]);

  const logoUrl = theme?.logo_media?.public_url || undefined;
  const logoAlt = theme?.logo_media?.alt_text || undefined;

  return <FooterClient settings={settings} logoUrl={logoUrl} logoAlt={logoAlt} />;
}
