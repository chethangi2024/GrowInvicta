import React from 'react';
import { SpotlightNavbar, NavItem } from '@/components/ui/spotlight-navbar';
import { getCmsNavigation } from '@/lib/cms/navigation';
import { getCmsThemeSettings } from '@/lib/cms/theme';

export default async function Navbar() {
  const [cmsNav, theme] = await Promise.all([
    getCmsNavigation(),
    getCmsThemeSettings(),
  ]);

  const items: NavItem[] | undefined =
    cmsNav && cmsNav.length > 0
      ? cmsNav.map((item) => ({
          label: item.label,
          href: item.href,
          isSolutions: item.isSolutions,
        }))
      : undefined;

  const logoUrl = theme?.logo_media?.public_url || undefined;
  const logoAlt = theme?.logo_media?.alt_text || undefined;

  return <SpotlightNavbar items={items} logoUrl={logoUrl} logoAlt={logoAlt} />;
}
