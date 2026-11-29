import type { MetadataRoute } from 'next';
import { allPackages } from '@/data/businesses';

const baseUrl = 'https://quicksignage.com.au';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: baseUrl, changeFrequency: 'monthly', priority: 1 },
    { url: `${baseUrl}/quote`, changeFrequency: 'monthly', priority: 0.9 },
    ...allPackages.map((business) => ({ url: `${baseUrl}/business/${business.slug}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
  ];
}
