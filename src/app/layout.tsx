import type { Metadata } from 'next';
import { SiteMotion } from '@/components/site-motion';
import { StickyCta } from '@/components/sticky-cta';
import { ChatWidget } from '@/components/chat-widget';
import { Analytics, AnalyticsNoScript } from '@/components/analytics';
import './globals.css';

export const metadata: Metadata = {
  // Drives canonical/OG absolute URLs. Set to the production domain the site
  // will live on after the DNS cutover, not the vercel.app preview host.
  metadataBase: new URL('https://quicksignage.com.au'),
  alternates: { canonical: '/' },
  title: { default: 'Quick Signage | Brand your business from one team', template: '%s | Quick Signage' },
  description: 'Signage, print, vehicle branding, apparel, banners, and neon from one Geelong-based team.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-AU" data-scroll-behavior="smooth"><body><AnalyticsNoScript />{children}<StickyCta /><ChatWidget /><SiteMotion /><Analytics /></body></html>;
}
