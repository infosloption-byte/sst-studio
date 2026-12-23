import Image from 'next/image';
import Link from 'next/link';
import type {Metadata} from 'next';
import {PageHeading,Locations} from '../components';

export const metadata:Metadata={title:'Tattoo Studios in Hikkaduwa & Kadawatha',description:'Discover Southern Star Tattoo, established in 2010. Explore our tattoo culture, experienced artists and studio locations in Hikkaduwa and Kadawatha, Sri Lanka.',alternates:{canonical:'/studio'}};

export default function Studio(){
  return <>
    <PageHeading
      label="Southern Star Tattoo · Est. 2010"
      title={["More than ink.","A culture."]}
      description="A professional tattoo and piercing studio shaped by creativity, experience and a worldwide love of tattoo culture."
      href="/booking"
      cta="Arrange a visit"
    />
    <section className="studio-story shell">
      <div className="studio-story-copy">
        <p className="eyebrow">Our story · Since 2010</p>
        <h2>Rooted in craft.<br/><span>Open to the world.</span></h2>
      </div>
      <div className="studio-story-body">
        <p>Southern Star Tattoo is a professional tattoo and piercing studio established in 2010. Our experienced artists bring care, creativity and a strong respect for the art to every consultation and every piece.</p>
        <p>Our studios in Hikkaduwa and Kadawatha welcome clients looking for thoughtful custom artwork, a new tattoo or a piercing. We believe the right result starts with listening: understanding your idea, the style you love and what the piece means to you.</p>
      </div>
    </section>

    <section className="studio-culture shell">
      <div className="studio-culture-image">
        <Image src="/work/studio-interior.webp" alt="Interior of a Southern Star Tattoo studio" fill sizes="(max-width: 980px) 100vw, 56vw"/>
      </div>
      <div className="studio-culture-copy">
        <p className="eyebrow">A space for creativity</p>
        <h2>A little world of tattoo culture.</h2>
        <p className="studio-culture-lead">Our studio is a treasure trove of tattoo art, memorabilia and sculptures collected from around the world, creating a unique atmosphere inspired by creativity and tattoo culture.</p>
        <ul className="studio-highlights">
          <li>
            <h3>Tattoo &amp; piercing since 2010</h3>
            <p>Our experienced artists deliver quality artwork, safe practices and friendly service. We proudly welcome clients in both Hikkaduwa and Kadawatha.</p>
          </li>
          <li>
            <h3>Different artists, different categories</h3>
            <p>Our talented artists specialise in different tattoo styles, helping every client find the right artist for their preferred design.</p>
          </li>
          <li>
            <h3>Award-winning artists</h3>
            <p>We are proud of our award-winning artists and their creativity, artistic skill and dedication to delivering exceptional tattoos.</p>
          </li>
        </ul>
      </div>
    </section>

    <section className="studio-values shell">
      <div><p className="eyebrow">What matters to us</p><h2>Good art.<br/><span>Good practice.</span></h2></div>
      <div className="studio-value-list">
        <article><span>01</span><div><h3>Personal artwork</h3><p>We take time to understand your references, ideas, placement and preferred style before moving ahead.</p></div></article>
        <article><span>02</span><div><h3>Experienced artists</h3><p>Our artists work across different tattoo categories, helping you find the right creative fit for your design.</p></div></article>
        <article><span>03</span><div><h3>Professional care</h3><p>Safe practices, clear communication and a friendly studio experience are central to the way we work.</p></div></article>
      </div>
    </section>

    <section className="studio-locations-section">
      <div className="shell">
        <div className="studio-location-heading">
          <div><p className="eyebrow">Find your Southern Star studio</p><h2>Two locations.<br/><span>One shared passion.</span></h2></div>
          <p>Visit us in Hikkaduwa or Kadawatha. Contact your preferred location to discuss your idea and arrange a consultation.</p>
        </div>
        <Locations/>
      </div>
    </section>

    <section className="studio-visit-note shell" aria-labelledby="visit-note-title">
      <div className="studio-visit-invite">
        <p className="eyebrow">Plan your visit</p>
        <h2 id="visit-note-title">Come as you are.<br/><span>Bring your idea.</span></h2>
        <p>Ready to talk through your design? Tell us what you have in mind and we will help you find the right artist.</p>
        <div className="actions">
          <Link className="button" href="/booking">Book a consultation ↗</Link>
          <Link className="underlink" href="/work">See our work ↗</Link>
        </div>
      </div>
      <aside className="studio-guest-note">
        <p className="eyebrow">A small request</p>
        <strong aria-hidden="true">+1</strong>
        <h3>One guest per client</h3>
        <p>As our studio can get busy and space is limited, we kindly ask you to bring no more than one accompanying guest. Thank you for your understanding.</p>
      </aside>
    </section>
  </>;
}
