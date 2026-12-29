import Image from 'next/image';
import Link from 'next/link';
import { styles } from './styles-data';
import { studios, whatsapp, tattooPricing } from './studio';
import { HeadingCopy, SectionHeading } from './components';

export function Flash(){
  return <section className="shell feature-block">
    <SectionHeading title={<>Tattoo styles<span>.</span></>} description="From delicate linework to expressive colour, explore fourteen approaches to tattoo art and discover the styles you connect with." href="/tattoo" cta="Compare tattoo styles"/>
    <div className="flash-row">{styles.map(s=>
      <Link href={'/tattoo#'+s.id} key={s.id}>
        <div className="drawing"><Image src={'/'+s.id+'.webp'} alt={s.art+' illustration'} fill sizes="(max-width:480px) 45vw, (max-width:900px) 24vw, 14vw"/></div>
        <div className="flash-label"><h3>{s.name}</h3><span aria-hidden="true">↗</span></div>
      </Link>
    )}</div>
  </section>
}

export function AboutStudio(){
  return <section className="shell feature-block studio-intro">
    <div className="studio-portrait">
      <Image src="/work/studio-interior.webp" alt="Southern Star Tattoo studio interior in Hikkaduwa" fill sizes="(max-width:760px) 94vw, 46vw"/>
      <a className="studio-image-credit" href="https://www.tripadvisor.com/Attraction_Review-g304134-d27430170-Reviews-Southern_Star_Tattoo-Hikkaduwa_Galle_District_Southern_Province.html">Studio photo · Tripadvisor ↗</a>
    </div>
    <div className="studio-intro-copy">
      <p className="eyebrow">Southern Star Tattoo · Sri Lanka</p>
      <h2>Art with<br/>a purpose<span>.</span></h2>
      <p className="intro">Established in 2010, Southern Star Tattoo brings together artists, ideas and individuality. From your first small tattoo to a larger custom piece, we help you explore a design that feels personal to you.</p>
      <div className="studio-facts">
        <div><strong>2010</strong><span>Established</span></div>
        <div><strong>02</strong><span>Studio locations</span></div>
        <div><strong>14</strong><span>Styles to explore</span></div>
      </div>
      <Link className="button" href="/studio">Meet Southern Star ↗</Link>
    </div>
  </section>
}

export function SessionProcess(){
  return <section className="shell feature-block session-process">
    <SectionHeading eyebrow="From consultation to aftercare" title={<>Your tattoo<br/>journey<span>.</span></>} description="We’ll help you shape the idea, talk through the design and prepare for your appointment. Know what to expect from the first conversation through to aftercare." href="/booking" cta="Start a consultation"/>
    <div className="process-grid">
      <article><h3>Share your idea.</h3><p>Send us your inspiration, placement, approximate size and preferred studio. Our team can discuss availability and a quote.</p><Link className="underlink" href="/booking">Book a consultation ↗</Link></article>
      <article><h3>Make it yours.</h3><p>Discuss the composition, size, linework and shading with your artist. Review the design and placement before your session.</p><Link className="underlink" href="/tattoo">Explore tattoo styles ↗</Link></article>
      <article><h3>Care for your art.</h3><p>Follow the aftercare guidance from your artist as your tattoo heals. Contact the studio if you have questions about caring for your new ink.</p><Link className="underlink" href="/aftercare">Read aftercare ↗</Link></article>
    </div>
    <div className="piercing-note"><div><h3>Interested in piercing?</h3><p>Get in touch about your preferred placement, jewellery options and appointment availability.</p></div><Link className="button" href="/piercing">Explore piercing ↗</Link></div>
  </section>
}

const questions=[
  ['How much does a tattoo cost?', tattooPricing],
  ['What should I send for a quote?', 'Tell us the subject, approximate size in centimetres, placement and preferred studio. Attach reference images in WhatsApp and point out what you like about each one.'],
  ['Do I need a finished drawing?', 'A few words or a rough sketch are enough to start. Tell us which details matter most and what you would like to leave to the artist.'],
  ['Can I plan a visit while travelling?', 'Share your arrival and departure dates along with your preferred location. Check availability with the team before making travel plans around a session.'],
  ['How do I confirm a booking?', 'Choose a studio on the booking page and send your enquiry through WhatsApp. Your appointment is confirmed when the studio agrees on a date and time with you.']
];

export function VisitGuide(){
  return <>
    <section className="shell feature-block visit-questions">
      <div><p className="eyebrow">Booking questions</p><h2>Before your<br/>session<span>.</span></h2></div>
      <div className="visit-content"><HeadingCopy description="A little preparation helps make the most of your consultation. Here are answers to common booking questions." href="/booking" cta="Contact the studio"/><div>{questions.map(([q,a])=><details key={q} name="visit"><summary>{q}</summary><p>{a}</p></details>)}</div></div>
    </section>
    <section className="visit-studios" id="find-us"><div className="shell visit-studios-inner">
      <SectionHeading title={<>Find us<span>.</span></>} description="Two studios, one Southern Star. Choose the location that works for you and speak directly with our team." href="/studio" cta="Explore our studios"/>
      <div className="visit-studios-grid">
        {studios.map(s=><article className="visit-studio-card" key={s.name}>
          <div className="visit-studio-main"><div><h3>{s.name}</h3><address>{s.address[0]}<br/>{s.address.slice(1).join(', ')}</address></div>
            <a className="visit-map-icon" href={s.map} aria-label={'Open '+s.name+' on Google Maps'} target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 5.5-8 11-8 11S4 15.5 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg></a>
          </div>
          <a className="visit-phone" href={'tel:+'+s.number}>{s.displayPhone}</a>
          <div className="visit-studio-actions"><a className="button visit-directions" href={s.map} target="_blank" rel="noopener noreferrer">Get directions <span aria-hidden="true">↗</span></a><a className="button visit-whatsapp" href={whatsapp(s)} target="_blank" rel="noopener noreferrer">WhatsApp <span aria-hidden="true">↗</span></a></div>
        </article>)}
      </div>
    </div></section>
  </>
}
