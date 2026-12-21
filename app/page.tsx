import Image from 'next/image';
import { Gallery } from './gallery';
import { work, hero } from './work';
import { email, instagram, studios, threads, whatsapp } from './studio';

function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" className={className} aria-hidden="true">
      <path d="M32 1l5 22 14-11-9 15 21 5-21 5 9 15-14-10-5 21-5-21-14 10 9-15L1 32l21-5-9-15 14 11z" />
      <circle cx="32" cy="32" r="4" fill="var(--star-center, #142725)" />
    </svg>
  );
}

const navigation = [
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Services', href: '#services' },
  { label: 'Studios', href: '#studios' },
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="header">
        <div className="shell header-inner">
          <a className="wordmark" href="#" aria-label="Southern Star Tattoo home">
            <Star />
            <span>Southern Star<small>Tattoo</small></span>
          </a>
          <nav aria-label="Main navigation">
            {navigation.map(({ label, href }) => <a href={href} key={href}>{label}</a>)}
          </nav>
          <a className="header-book" href="#studios">Book a session <span aria-hidden="true">↗</span></a>
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <div className="shell hero-grid">
            <div className="hero-copy">
              <p className="label hero-label"><span /> Hikkaduwa &amp; Kadawatha, Sri Lanka</p>
              <h1>Southern <br />Star Tattoo<span>.</span></h1>
              <p className="hero-description">Award-winning tattoo and piercing shop. Bring us your idea and we’ll help you turn it into a piece of your own.</p>
              <div className="hero-actions">
                <a className="button button-bright" href="#portfolio">Explore our work <span aria-hidden="true">↘</span></a>
                <a className="text-link" href="#studios">Find your studio <span aria-hidden="true">↗</span></a>
              </div>
            </div>
            <figure className="hero-feature">
              <div className="hero-image">
                <Image src={hero.src} alt={hero.alt} fill preload sizes="(max-width: 760px) 100vw, 55vw" />
                <Star className="hero-star" />
              </div>
              <figcaption><span>Tattoo studio illustration</span><span>Sri Lanka <span aria-hidden="true">✦</span></span></figcaption>
            </figure>
          </div>
        </section>

        <section className="portfolio section" id="portfolio">
          <div className="shell">
            <div className="section-head">
              <div>
                <p className="label"><span /> Portfolio</p>
                <h2>Selected work<span>.</span></h2>
              </div>
              <a className="text-link" href={instagram}>More on Instagram <span aria-hidden="true">↗</span></a>
            </div>
            <Gallery work={work} />
          </div>
        </section>

        <section className="services section" id="services">
          <div className="shell service-grid">
            <div>
              <p className="label"><span /> Services</p>
              <h2>Your next <br />piece<span>.</span></h2>
            </div>
            <div className="service-list">
              <article>
                <h3>Custom tattoos</h3>
                <p>From delicate fine line and dotwork to black-and-grey shading and full colour. Share your reference, placement and approximate size with us.</p>
                <a className="text-link" href={whatsapp(studios[0], 'tattoo')}>Ask about a tattoo <span aria-hidden="true">↗</span></a>
              </article>
              <article>
                <h3>Piercing</h3>
                <p>Tell us which piercing you have in mind. We can discuss placement, jewellery options and appointment availability.</p>
                <a className="text-link" href={whatsapp(studios[0], 'piercing')}>Ask about piercing <span aria-hidden="true">↗</span></a>
              </article>
            </div>
          </div>
        </section>

        <section className="studios section" id="studios">
          <div className="shell">
            <div className="section-head">
              <div>
                <p className="label"><span /> Locations</p>
                <h2>Find your studio<span>.</span></h2>
              </div>
              <p>Message the studio you’d like to visit to discuss your idea and confirm availability.</p>
            </div>
            <div className="location-grid">
              {studios.map((studio) => (
                <article key={studio.name} className="location">
                  <div className="location-heading">
                    <h3>{studio.name}</h3>
                    <Star />
                  </div>
                  <address>{studio.address.map(line => <span key={line}>{line}</span>)}</address>
                  <a className="phone" href={`tel:+${studio.number}`}>{studio.displayPhone}</a>
                  <div className="location-actions">
                    <a className="button button-dark" href={whatsapp(studio)}>WhatsApp <span aria-hidden="true">↗</span></a>
                    <a className="text-link" href={studio.map}>Get directions <span aria-hidden="true">↗</span></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="shell">
          <div className="footer-top">
            <a className="wordmark" href="#" aria-label="Southern Star Tattoo home"><Star /><span>Southern Star<small>Tattoo</small></span></a>
            <div className="footer-links">
              <a href={`mailto:${email}`}>{email}</a>
              <a href="tel:+94112345678">Studio line · +94 11 234 5678</a>
            </div>
            <div className="footer-links">
              <a href={instagram}>Instagram <span aria-hidden="true">↗</span></a>
              <a href={threads}>Threads <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div className="footer-bottom"><small>© Southern Star Tattoo</small><a href="#">Back to top ↑</a></div>
        </div>
      </footer>
    </>
  );
}
