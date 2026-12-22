import type {Metadata} from 'next';
import Link from 'next/link';
import {PageHeading} from '../components';
import {instagram} from '../studio';

export const metadata:Metadata={title:'Artist · Rukshan (Loku Malli)',description:'Meet Rukshan (Loku Malli), master tattoo and piercing artist at Southern Star Tattoo, with experience since 2010.'};

export default function Artists(){
  return <>
    <PageHeading
      label="The people behind the art"
      title={["Meet the artist.","Rukshan."]}
      description="Master Artist · Tattooing and piercing · Experience since 2010"
      href="/work"
      cta="Explore the portfolio"
    />
    <section className="artist-profile shell">
      <div className="artist-profile-portrait" role="img" aria-label="Artist profile for Rukshan, also known as Loku Malli">
        <span className="artist-portrait-monogram">R</span>
        <span className="artist-portrait-caption"><strong>Rukshan</strong><small>LOKU MALLI · MASTER ARTIST</small></span>
      </div>
      <div className="artist-profile-copy">
        <p className="eyebrow">Meet the artist</p>
        <h2>Rukshan<br/><span>(Loku Malli)</span></h2>
        <p className="artist-role">Master Artist <span>·</span> Experience since 2010</p>
        <p>Introduced to the tattoo industry at a young age, Rukshan (Loku Malli) developed a lasting passion for tattooing and piercing and grew into an integral part of the industry.</p>
        <p>His experience running a local tattoo studio has given him a practical understanding of tattoo culture in Sri Lanka, along with a deep appreciation for the art, creativity and individuality behind every tattoo.</p>
        <div className="artist-actions"><Link className="button" href="/work">Explore the work ↗</Link><a className="underlink" href={instagram}>Follow the studio ↗</a></div>
      </div>
    </section>
    <section className="artist-approach shell">
      <div><p className="eyebrow">The Southern Star approach</p><h2>Built for<br/><span>creativity.</span></h2></div>
      <div className="artist-approach-copy">
        <p>Every tattoo starts with a conversation. Rukshan values the story behind an idea and the details that make a design personal—from its style and composition to its placement.</p>
        <p>Southern Star brings together different artists and categories, so clients can explore the approach that best suits their vision. If you have a reference or an idea taking shape, get in touch and start the conversation.</p>
        <Link className="underlink" href="/booking">Discuss your idea ↗</Link>
      </div>
    </section>
  </>;
}
