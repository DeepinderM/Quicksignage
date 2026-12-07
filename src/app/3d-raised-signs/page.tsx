import type { Metadata } from 'next';
import { LandingPageView } from '@/components/landing-page';
import { landingPages } from '@/data/landing-pages';
import '../simple.css';
import '../business/[slug]/business.css';

const page = landingPages['3d-raised-signs'];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: '/3d-raised-signs' },
};

export default function Page() {
  return <LandingPageView page={page} />;
}
