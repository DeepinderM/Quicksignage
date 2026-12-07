import type { Metadata } from 'next';
import { LandingPageView } from '@/components/landing-page';
import { landingPages } from '@/data/landing-pages';
import '../simple.css';
import '../business/[slug]/business.css';

const page = landingPages['signage-geelong'];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: '/signage-geelong' },
};

export default function Page() {
  return <LandingPageView page={page} />;
}
