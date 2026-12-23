import type {Metadata} from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {PageHeading} from '../components';
import {instagram} from '../studio';
import {PageSeoJsonLd} from '../page-seo-json-ld';

export const metadata:Metadata={title:'Tattoo Artist Rukshan (Loku Malli)',description:'Meet Rukshan (Loku Malli), Master Artist at Southern Star Tattoo. Explore his tattoo and piercing experience since 2010 and national award recognition.',alternates:{canonical:'/artists'}};

export default function Artists(){
  return <><PageSeoJsonLd path="/artists" name="Tattoo Artist Rukshan (Loku Malli)" description="Meet Rukshan (Loku Malli), Master Artist at Southern Star Tattoo, with tattooing and piercing experience since 2010." entity={{'@type':'Person',name:'Rukshan',alternateName:'Loku Malli',jobTitle:'Master Tattoo Artist',description:'National award-winning tattoo artist with experience in tattooing and piercing since 2010.',image:'https://sst-studio-seven.vercel.app/artists/rukshan.webp',knowsAbout:['Tattooing','Body piercing','Colour tattoo','Blackwork tattoo'],worksFor:{'@id':'https://sst-studio-seven.vercel.app/#organization'}}}/>
    <PageHeading
      label="The people behind the art"
      title={["Meet the artist.","Rukshan."]}
      description="National award-winning tattoo artist · Tattooing and piercing · Experience since 2010"
      href="/work"
      cta="Explore the portfolio"
    />
    <section className="artist-profile shell">
      <figure className="artist-profile-image">
        <Image src="/artists/rukshan.webp" alt="Rukshan (Loku Malli), tattoo artist at Southern Star Tattoo" width={1400} height={1794} sizes="(max-width: 760px) 100vw, 46vw" priority/>
        <figcaption><span>Rukshan</span>Loku Malli · Tattoo artist</figcaption>
      </figure>
      <div className="artist-profile-copy">
        <p className="eyebrow">Meet the artist</p>
        <h2>Rukshan<br/><span>(Loku Malli)</span></h2>
        <p className="artist-role">Master Artist <span>·</span> Experience since 2010</p>
        <p>Rukshan is a national award-winning tattoo artist, recognised for his creativity, artistic skill and dedication to the craft.</p>
        <p>Introduced to the tattoo industry at a young age, Rukshan (Loku Malli) developed a lasting passion for tattooing and piercing and grew into an integral part of the industry.</p>
        <p>His experience running a local tattoo studio has given him a practical understanding of tattoo culture in Sri Lanka, along with a deep appreciation for the art, creativity and individuality behind every tattoo.</p>
        <div className="artist-actions"><Link className="button" href="/work">Explore the work ↗</Link><a className="underlink" href={instagram}>Follow the studio ↗</a></div>
      </div>
    </section>
    <section className="artist-credentials shell" aria-label="Artist highlights">
      <dl>
        <div><dt>Recognition</dt><dd>National Award Winner</dd></div>
        <div><dt>Experience</dt><dd>Since 2010</dd></div>
        <div><dt>Craft</dt><dd>Tattoo &amp; Piercing</dd></div>
      </dl>
    </section>
    <section className="artist-work shell" aria-labelledby="artist-work-title">
      <div className="artist-section-head">
        <div><p className="eyebrow">In the studio</p><h2 id="artist-work-title">Rukshan<br/><span>at work.</span></h2></div>
        <div className="artist-section-intro">
          <p>A session with Rukshan starts with your idea. He takes time to understand your references, preferred style and placement, so the design suits both you and the part of the body it will live on.</p>
          <p>With experience since 2010 across tattooing and piercing, he works with care from the first line to the finishing wipe, with safe practices and clear communication throughout. Watch the video to see a session come together.</p>
          <ol className="artist-steps">
            <li><span>01</span>Talk through your idea</li>
            <li><span>02</span>Agree design and placement</li>
            <li><span>03</span>Ink with care</li>
          </ol>
        </div>
      </div>
      <div className="artist-work-grid">
        <figure className="artist-work-photo">
          <Image src="/artists/rukshan-tattooing.webp" alt="Rukshan concentrating while tattooing a client in the studio" fill sizes="(max-width: 900px) 100vw, 66vw"/>
        </figure>
        <video className="artist-work-video" controls playsInline preload="none" poster="/artists/rukshan-video-poster.webp" aria-label="Video of Rukshan tattooing at Southern Star Tattoo">
          <source src="/artists/rukshan-at-work.mp4" type="video/mp4"/>
        </video>
      </div>
    </section>
    <section className="artist-awards shell" aria-labelledby="artist-awards-title">
      <div className="artist-section-head">
        <div><p className="eyebrow">21st National Awards · 4 March 2018</p><h2 id="artist-awards-title">Recognised<br/><span>nationally.</span></h2></div>
        <div className="artist-section-intro">
          <p>Rukshan&apos;s work has been honoured on a national stage. At the 21st National Awards, held on 4 March 2018, he took home two trophies in two very different disciplines.</p>
          <p>He won the Colour Tattoo category and placed first runner up in Black Work, recognition of his range with both rich colour and bold black ink.</p>
        </div>
      </div>
      <ul className="artist-award-list">
        <li><span>Colour Tattoo</span><strong>Winner</strong></li>
        <li><span>Black Work Tattoo</span><strong>1st Runner Up</strong></li>
      </ul>
      <div className="artist-award-gallery">
        <figure><Image src="/artists/award-presentation.webp" alt="Rukshan holding both National Awards trophies beside a client showing a sea turtle tattoo" width={741} height={1258} sizes="(max-width: 760px) 100vw, 27vw"/></figure>
        <figure><Image src="/artists/award-trophies.webp" alt="Trophies for Colour Tattoo winner and Black Work Tattoo first runner up" width={505} height={679} sizes="(max-width: 760px) 50vw, 33vw"/></figure>
        <figure><Image src="/artists/award-stage.webp" alt="Rukshan and his client with the sea turtle tattoo and its reference artwork" width={505} height={566} sizes="(max-width: 760px) 50vw, 40vw"/></figure>
      </div>
    </section>
    <section className="artist-approach shell">
      <figure className="artist-approach-photo"><Image src="/artists/rukshan-design.webp" alt="Rukshan reviewing a design on a tablet in front of a studio mural" width={1000} height={1750} sizes="(max-width: 760px) 100vw, 40vw"/></figure>
      <div className="artist-approach-copy">
        <p className="eyebrow">The Southern Star approach</p>
        <h2>Built for<br/><span>creativity.</span></h2>
        <p>Every tattoo starts with a conversation. Rukshan values the story behind an idea and the details that make a design personal—from its style and composition to its placement.</p>
        <p>Southern Star brings together different artists and categories, so clients can explore the approach that best suits their vision. If you have a reference or an idea taking shape, get in touch and start the conversation.</p>
        <Link className="underlink" href="/booking">Discuss your idea ↗</Link>
      </div>
    </section>
  </>;
}
