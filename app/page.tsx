import { Flash, VisitGuide, AboutStudio, SessionProcess } from './spotlights';
import Image from 'next/image';
import Link from 'next/link';
import { work } from './work';
import { Stories } from './stories';
import { Cover } from './cover';
import { SectionHeading } from './components';
import { SocialSection } from './social';
import { HomeReviews } from './review-components';
import { loadReviews } from './reviews-source';

export default async function Home() {
  const reviews=await loadReviews(undefined,6);
  return <div className="front">
    <Cover reviews={reviews}/>

    <section className="shell picks" id="selected">
      <SectionHeading title={<>Selected work<span>.</span></>} description="Explore detail, contrast and composition through a selection of finished tattoos. Find inspiration for your own piece." href="/work" cta="Explore the full portfolio"/>
      <div className="prints">
        {[work[1],work[2],work[7],work[4],work[3],work[6],work[9],work[0]].map(item=>
          <Link key={item.id} href={'/work/'+item.id}>
            <Image src={item.src} alt={item.alt} fill sizes="(max-width: 760px) 50vw, 25vw"/>
            <div><small className="eyebrow">{item.category}</small><strong>{item.title}</strong><span aria-hidden="true">↗</span></div>
          </Link>
        )}
      </div>
    </section>

    <section className="paper"><div className="shell spread">
      <div><p className="eyebrow">Southern Star Tattoo</p><h2>Plan your <br/>visit<span>.</span></h2></div>
      <div className="directory"><p className="directory-intro">Planning a session in Sri Lanka? Explore your options and find the right studio for your next tattoo or piercing.</p>
        <Link href="/tattoo">Custom tattoos <span>↗</span></Link>
        <Link href="/piercing">Piercing <span>↗</span></Link>
        <Link href="/studio">Our studios <span>↗</span></Link>
        <Link href="/aftercare">Aftercare <span>↗</span></Link>
      </div>
    </div></section>
    <AboutStudio/>
    <Flash/>
    <Stories items={work}/>
    <SessionProcess/>
    <HomeReviews/>
    <SocialSection/>
    <VisitGuide/>
  </div>
}
