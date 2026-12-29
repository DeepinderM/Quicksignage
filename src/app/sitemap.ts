import type { MetadataRoute } from 'next';
import { allPackages } from '@/data/businesses';
import { caseStudies } from '@/data/case-studies';
import { landingPages } from '@/data/landing-pages';

const baseUrl = 'https://quicksignage.com.au';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: baseUrl, changeFrequency: 'monthly', priority: 1 },

    // Google Ads landing pages — these carry the campaign spend.
    ...Object.keys(landingPages).map((slug) => ({
      url: `${baseUrl}/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),

    { url: `${baseUrl}/quote`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/gallery`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/contact`, changeFrequency: 'yearly', priority: 0.7 },
    { url: `${baseUrl}/about`, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${baseUrl}/faq`, changeFrequency: 'yearly', priority: 0.5 },

    ...allPackages.map((business) => ({
      url: `${baseUrl}/business/${business.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),

    ...caseStudies.map((study) => ({
      url: `${baseUrl}/gallery/${study.slug}`,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
  ];
}
