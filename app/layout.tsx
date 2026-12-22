import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Navigation } from './navigation';
import { SocialIconLinks } from './social-icons';
import { socialLinks, threads, email, studios, whatsapp } from './studio';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://sst-studio-seven.vercel.app'),
  title: { default: 'Southern Star Tattoo | Sri Lanka', template: '%s | Southern Star Tattoo' },
  description: 'Award-winning tattoo and piercing studio in Hikkaduwa and Kadawatha, Sri Lanka. Explore our work and arrange your consultation.',
  icons: { icon: '/logo.webp' },
  openGraph: { siteName: 'Southern Star Tattoo', type: 'website', images: ['/logo.webp'] },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>
    <a className="skip" href="#main">Skip to content</a>
    <Navigation />
    <main id="main">{children}</main>
    <footer className="footer shell">
      <div className="footer-cta"><div><p className="eyebrow">Make it personal.</p><h2>YOUR SKIN.<br/>YOUR STORY.</h2></div><div className="cta-copy">
        <p>Have a design in mind? Tell us about the placement, size and style, or ask our team about your next piercing.</p>
        <div className="actions"><Link className="button" href="/booking">Book a session ↗</Link><Link className="button outline" href="/studio">Find a studio</Link></div>
        <SocialIconLinks/>
      </div></div>
      <div className="footer-grid">
        <Link href="/" aria-label="Southern Star Tattoo home"><Image src="/logo.webp" width={124} height={130} alt="Southern Star Tattoo" /></Link>
        <div><p className="eyebrow">Explore</p><Link href="/work">Our work</Link><Link href="/tattoo-styles">Tattoo styles</Link><Link href="/piercing">Piercing</Link><Link href="/studio">The studio</Link></div>
        <div><p className="eyebrow">Information</p><Link href="/artists">Artists</Link><Link href="/aftercare">Aftercare</Link><Link href="/journal">Journal</Link><Link href="/reviews">Reviews</Link><Link href="/booking">Contact & booking</Link></div>
        <div><p className="eyebrow">Connect</p>{socialLinks.map(s=><a key={s.name} href={s.href}>{s.name}<span className="outbound" aria-hidden="true"/></a>)}<a href={threads}>Threads<span className="outbound" aria-hidden="true"/></a><a href={'mailto:'+email}>Email<span className="outbound" aria-hidden="true"/></a></div>
        {studios.map(s=><div className="footer-studio" key={s.name}>
          <Link href={'/studio#'+s.name.toLowerCase()}>{s.name}</Link>
          <address>{s.address[0]}<br/>{s.address.slice(1).join(', ')}</address>
          <a href={'tel:+'+s.number}>{s.displayPhone}</a><div><a href={whatsapp(s)}>WhatsApp<span className="outbound" aria-hidden="true"/></a><a href={s.map}>Directions<span className="outbound" aria-hidden="true"/></a></div>
        </div>)}
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Southern Star Tattoo</span><span>Hikkaduwa • Kadawatha, Sri Lanka</span><a href="#main">Back to top ↑</a></div>
    </footer>
  </body></html>;
}
