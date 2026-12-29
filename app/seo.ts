export const siteUrl = 'https://sst-studio-seven.vercel.app';
export const siteName = 'Southern Star Tattoo';
export const defaultDescription =
  'Professional tattoo and piercing studio in Hikkaduwa and Kadawatha, Sri Lanka. Explore custom tattoo styles, artist work and arrange a consultation.';

export function absoluteUrl(path = '/') {
  return new URL(path, siteUrl).toString();
}

export function pageMetadata(path:string,title:string,description:string,image='/logo.webp') {
  const socialTitle=title+' | '+siteName;
  return {
    title, description, alternates:{canonical:path},
    openGraph:{type:'website' as const,url:path,siteName,locale:'en_LK',title:socialTitle,description,images:[absoluteUrl(image)]},
    twitter:{card:'summary_large_image' as const,title:socialTitle,description,images:[absoluteUrl(image)]}
  };
}
