import type { MetadataRoute } from 'next';
import { portfolioMedia } from './portfolio-media';
import { siteUrl } from './seo';

const staticRoutes = [
  '/',
  '/work',
  '/tattoo',
  '/piercing',
  '/artists',
  '/studio',
  '/aftercare',
  '/journal',
  '/reviews',
  '/booking',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...staticRoutes, ...portfolioMedia.map((item) => '/work/' + item.id)].map((path) => ({
    url: siteUrl + path,
  }));
}
