import type { Metadata } from 'next';
import Link from 'next/link';
import { Gallery } from '../gallery';
import { Stories } from '../stories';
import { work } from '../work';
import { instagram } from '../studio';

export const metadata: Metadata = {
  title:'Our Work',
  description:'Explore Southern Star Tattoo projects by style, from delicate fine line tattoos to shaded wildlife and botanical pieces.'
};
export default function WorkPage(){
  return <>
    <section className="shell collection">
      <div className="collection-head"><h1>Our work<span>.</span></h1><Link href="/tattoo-styles" className="underlink">Explore tattoo styles ↗</Link></div>
      <Gallery work={[work[0],work[1],work[2],work[4],work[3]]}/>
      <div className="archive-end"><a className="underlink" href={instagram}>More on Instagram ↗</a><Link className="underlink" href="/booking">Plan your tattoo ↗</Link></div>
    </section>
    <Stories items={work}/>
  </>
}
