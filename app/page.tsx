import Image from 'next/image';
import Link from 'next/link';
import { work } from './work';
import { WorkCard } from './components';
import { Stories } from './stories';
export default function Home(){
 return <>
  <section className="hero shell">
   <div className="hero-meta"><span>AWARD-WINNING TATTOO & PIERCING STUDIO</span><span>HIKKADUWA / KADAWATHA</span></div>
   <h1 className="hero-title">SOUTHERN <span>STAR.</span><em>TATTOO</em></h1>
   <div className="hero-art">
     <div className="hero-photo"><Image src={work[1].src} alt={work[1].alt} fill preload sizes="(max-width: 760px) 100vw, 55vw"/><div className="hero-photo-label">BLACK & GREY / <Link href="/work/lion-and-eagle">VIEW WORK ↗</Link></div></div>
     <div className="hero-brand"><Image src="/logo.webp" alt="Original Southern Star Tattoo skull and triangle logo" width={524} height={548} priority/><p>Art that stays with you.</p></div>
   </div>
   <div className="hero-bottom"><p>Custom tattoos and professional piercing in Sri Lanka. Bring us an idea; we'll make it yours.</p><Link href="/work" className="button">Explore our work ↗</Link></div>
  </section>
  <Stories items={work}/>
  <section className="statement shell"><p className="eyebrow">The art of being yourself</p><h2>MORE THAN INK.<br/><span>A PART OF YOU.</span></h2><div><p>Every mark begins with a conversation. From delicate linework to bold black-and-grey pieces, find a direction that feels like you.</p><Link href="/studio" className="underlink">Meet Southern Star ↗</Link></div></section>
  <section className="shell section"><div className="section-head"><h2>SELECTED WORK<span>.</span></h2><Link className="underlink" href="/work">All projects ↗</Link></div><div className="featured-grid">{work.slice(0,4).map(item=><WorkCard key={item.id} item={item}/>)}</div></section>
  <section className="shell section"><div className="section-head"><h2>MAKE IT YOURS<span>.</span></h2></div><div className="service-rows">{[['Custom tattoos','/tattoo-styles','Discover the styles and find your direction.'],['Piercing','/piercing','Discuss placement, jewellery and availability.'],['Visit the studio','/studio','Find us in Hikkaduwa or Kadawatha.']].map(([name,href,description])=><Link href={href} key={href}><strong>{name}</strong><p>{description}</p><span>↗</span></Link>)}</div></section>
 </>
}
