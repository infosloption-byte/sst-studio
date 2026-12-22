import Image from 'next/image';
import Link from 'next/link';
import { hero, work } from './work';
import { Stories } from './stories';
import { studios } from './studio';

export default function Home() {
  return <div className="front">
    <section className="cover">
      <div className="cover-art"><Image src={hero.src} alt={hero.alt} fill preload sizes="(max-width: 760px) 100vw, 76vw"/></div>
      <div className="shell cover-copy">
        <p className="eyebrow">Tattoo &amp; piercing studio · Sri Lanka</p>
        <h1>Southern<br/>Star Tattoo<span>.</span></h1>
        <div className="actions">
          <Link className="button" href="/booking">Book a session ↗</Link>
          <a href="#selected" className="underlink">Explore the work ↓</a>
        </div>
      </div>
      <div className="shell cover-foot">{studios.map(s=><Link key={s.name} href={'/studio#'+s.name.toLowerCase()}>{s.name} ↗</Link>)}</div>
    </section>

    <section className="shell picks" id="selected">
      <div className="section-head"><h2>Selected work<span>.</span></h2><Link href="/work" className="underlink">Full portfolio ↗</Link></div>
      <div className="prints">
        {[work[1],work[2],work[3]].map(item=>
          <Link key={item.id} href={'/work/'+item.id}>
            <Image src={item.src} alt={item.alt} fill sizes="(max-width: 650px) 100vw, 50vw"/>
            <div><small className="eyebrow">{item.category}</small><strong>{item.title}</strong><span aria-hidden="true">↗</span></div>
          </Link>
        )}
      </div>
    </section>

    <section className="paper"><div className="shell spread">
      <div><p className="eyebrow">Southern Star Tattoo</p><h2>Plan your <br/>visit<span>.</span></h2></div>
      <div className="directory">
        <Link href="/tattoo-styles">Custom tattoos <span>↗</span></Link>
        <Link href="/piercing">Piercing <span>↗</span></Link>
        <Link href="/studio">Our studios <span>↗</span></Link>
        <Link href="/aftercare">Aftercare <span>↗</span></Link>
      </div>
    </div></section>
    <Stories items={work}/>
  </div>
}
