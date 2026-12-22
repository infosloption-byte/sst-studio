import Image from 'next/image';
import Link from 'next/link';
import { styles } from './styles-data';
import { studios, whatsapp } from './studio';

export function Flash(){
  return <section className="shell feature-block">
    <div className="section-head"><h2>Tattoo styles<span>.</span></h2><Link className="underlink" href="/tattoo-styles">Compare styles ↗</Link></div>
    <div className="flash-row">{styles.map(s=>
      <Link href={'/tattoo-styles#'+s.id} key={s.id}>
        <div className="drawing"><Image src={'/'+s.id+'.webp'} alt={s.art+' illustration'} fill sizes="(max-width:650px) 75vw, 32vw"/></div>
        <div className="flash-label"><h3>{s.name}</h3><span aria-hidden="true">↗</span></div>
      </Link>
    )}</div>
  </section>
}

const questions=[
  ['What should I send for a quote?', 'Tell us the subject, approximate size in centimetres, placement and preferred studio. Attach reference images in WhatsApp and point out what you like about each one.'],
  ['Do I need a finished drawing?', 'A few words or a rough sketch are enough to start. Tell us which details matter most and what you would like to leave to the artist.'],
  ['Can I plan a visit while travelling?', 'Share your arrival and departure dates along with your preferred location. Check availability with the team before making travel plans around a session.'],
  ['How do I confirm a booking?', 'Choose a studio on the booking page and send your enquiry through WhatsApp. Your appointment is confirmed when the studio agrees on a date and time with you.']
];

export function VisitGuide(){
  return <>
    <section className="shell feature-block visit-questions">
      <div><p className="eyebrow">Booking questions</p><h2>Before your<br/>session<span>.</span></h2></div>
      <div>{questions.map(([q,a])=><details key={q} name="visit"><summary>{q}</summary><p>{a}</p></details>)}</div>
    </section>
    <section className="studio-band"><div className="shell studio-choices">
      <h2>Find us<span>.</span></h2>
      {studios.map(s=><article key={s.name}><h3>{s.name}</h3><p>{s.address.slice(0,2).join(', ')}</p>
        <div><a className="underlink" href={s.map}>Directions ↗</a><a className="underlink" href={whatsapp(s)}>WhatsApp ↗</a></div>
      </article>)}
    </div></section>
  </>
}
