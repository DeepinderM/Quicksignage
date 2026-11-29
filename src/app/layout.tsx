import type { Metadata } from 'next';
import { SiteMotion } from '@/components/site-motion';
import { StickyCta } from '@/components/sticky-cta';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Quick Signage | Brand your business from one team', template: '%s | Quick Signage' },
  description: 'Signage, print, vehicle branding, apparel, banners, and neon from one Geelong-based team.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-AU" data-scroll-behavior="smooth"><body>{children}<StickyCta /><SiteMotion /></body></html>;
}
