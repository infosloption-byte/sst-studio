export const instagram = 'https://www.instagram.com/southernstartattoo_/';
export const socialLinks = [
  { name: 'Instagram', handle: '@southernstartattoo_', href: instagram, description: 'Finished pieces, fresh ink and studio moments.', action: 'Follow on Instagram' },
  { name: 'TikTok', handle: '@southernstartattoostudio', href: 'https://www.tiktok.com/@southernstartattoostudio', description: 'Explore tattoo art in motion and short-form studio content.', action: 'Watch on TikTok' },
  { name: 'YouTube', handle: '@southernstartattoo4648', href: 'https://www.youtube.com/@southernstartattoo4648', description: 'Discover our tattoo videos and studio channel.', action: 'Watch on YouTube' },
  { name: 'Facebook', handle: 'Southern Star Tattoo Hikkaduwa', href: 'https://www.facebook.com/SouthernStarTattooHikkaduwa', description: 'Stay in touch with our Hikkaduwa studio and its community.', action: 'Connect on Facebook' },
] as const;
export const threads = 'https://www.threads.com/@southernstartattoo_';
export const email = 'info.southernstartattoo@gmail.com';

export const tattooPriceRange = 'US$10+';
export const tattooPricing = 'Tattoos start at US$10 at both studios. Your final quote depends on the design, size and technique.';

export const studios = [
  {
    name: 'Hikkaduwa', postalCode: '80240',
    address: ['327, Galle Road', 'Pannamgoda, Hikkaduwa 80240', 'Sri Lanka'],
    map: 'https://maps.app.goo.gl/8hCJ8diwsXh75JFq5',
    number: '94771049485',
    displayPhone: '+94 77 104 9485',
  },
  {
    name: 'Kadawatha', postalCode: '11850',
    address: ['175/6/C/2 New Kandy Road', 'Kadawatha 11850', 'Sri Lanka'],
    map: 'https://maps.app.goo.gl/wpBDTMgpb7RjnheC8',
    number: '94771047735',
    displayPhone: '+94 77 104 7735',
  },
] as const;

export function whatsapp(studio: (typeof studios)[number], service?: string) {
  const subject = service ? `a ${service} appointment` : 'an appointment';
  const message = `Hi Southern Star Tattoo! I'd like to ask about ${subject} at your ${studio.name} studio.`;
  return `https://wa.me/${studio.number}?text=${encodeURIComponent(message)}`;
}
