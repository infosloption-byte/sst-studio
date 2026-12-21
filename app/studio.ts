export const instagram = 'https://www.instagram.com/southernstartattoo_/';
export const threads = 'https://www.threads.com/@southernstartattoo_';
export const email = 'info.southernstartattoo@gmail.com';

export const studios = [
  {
    name: 'Hikkaduwa',
    address: ['327, Galle Road', 'Pannamgoda, Hikkaduwa', 'Sri Lanka'],
    map: 'https://maps.app.goo.gl/8hCJ8diwsXh75JFq5',
    number: '94771049485',
    displayPhone: '+94 77 104 9485',
  },
  {
    name: 'Kadawatha',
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
