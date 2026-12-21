import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

const title = 'Southern Star Tattoo | Tattoos & Piercing in Sri Lanka';
const description = 'Explore work from Southern Star Tattoo, an award-winning tattoo and piercing shop in Hikkaduwa and Kadawatha. Find a studio and book on WhatsApp.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'website', siteName: 'Southern Star Tattoo' },
  twitter: { card: 'summary', title, description },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
