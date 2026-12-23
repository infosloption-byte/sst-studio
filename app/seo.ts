export const siteUrl = 'https://sst-studio-seven.vercel.app';
export const siteName = 'Southern Star Tattoo';
export const defaultDescription =
  'Professional tattoo and piercing studio in Hikkaduwa and Kadawatha, Sri Lanka. Explore custom tattoo styles, artist work and arrange a consultation.';

export function absoluteUrl(path = '/') {
  return new URL(path, siteUrl).toString();
}
