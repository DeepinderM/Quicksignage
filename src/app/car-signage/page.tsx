import type { Metadata } from 'next';
import { LandingPageView } from '@/components/landing-page';
import { landingPages } from '@/data/landing-pages';
import '../simple.css';
import '../business/[slug]/business.css';

const page = landingPages['car-signage'];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: '/car-signage' },
};

export default function Page() {
  return <LandingPageView page={page} />;
}
