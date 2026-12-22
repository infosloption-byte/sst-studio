import Image from 'next/image';
import type {Metadata} from 'next';
import {PageHeading,Locations,HeadingCopy} from '../components';

export const metadata:Metadata={title:'The Studio',description:'Discover Southern Star Tattoo, established in 2010, with studios in Hikkaduwa and Kadawatha, Sri Lanka.'};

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
      <div className="studio-culture-image studio-culture-image-main">
        <Image src="/work/studio-interior.webp" alt="Interior of a Southern Star Tattoo studio" fill sizes="(max-width: 760px) 100vw, 58vw"/>
      </div>
      <div className="studio-culture-copy">
        <p className="eyebrow">A space for creativity</p>
        <h2>A little world of tattoo culture.</h2>
        <p>Our studios are a treasure trove of tattoo art, memorabilia and sculptures collected from around the world. Each piece adds to an atmosphere built around creativity, curiosity and the history of tattooing.</p>
        <p>Different artists bring different strengths. We help match each client with an artist whose experience and preferred categories are right for the design they have in mind.</p>
      </div>
      <div className="studio-culture-image studio-culture-image-secondary">
        <Image src="/work/studio-hero.webp" alt="Tattoo-inspired artwork in the Southern Star Tattoo studio" fill sizes="(max-width: 760px) 100vw, 42vw"/>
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

    <section className="studio-visit-note shell">
      <p className="eyebrow">A small request</p>
      <h2>Come as you are.<br/><span>Bring your idea.</span></h2>
      <div><p>Our studios can get busy and space is limited, so we kindly ask each client to bring no more than one accompanying guest. Thank you for understanding and helping us keep the studio comfortable for everyone.</p><HeadingCopy description="Ready to talk through your design?" href="/booking" cta="Book a consultation"/></div>
    </section>
  </>;
}
