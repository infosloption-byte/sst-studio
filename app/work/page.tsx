import type { Metadata } from 'next';
import Link from 'next/link';
import { Gallery } from '../gallery';
import { HeadingCopy, TwoLineTitle } from '../components';
import { Stories } from '../stories';
import { work } from '../work';
import { instagram } from '../studio';

export const metadata: Metadata = {
  title:'Our Work',
  description:'Explore Southern Star Tattoo projects by style, from delicate fine line tattoos to shaded wildlife and ornamental pieces.'
};
export default function WorkPage(){
  return <>
    <section className="shell collection">
      <div className="collection-head heading-row"><div className="heading-title"><TwoLineTitle lines={["Art on skin.","Made to last."]}/></div><HeadingCopy description="Browse tattoo photography and studio videos. Select one or more styles to find ideas for your next design." href="/tattoo-styles" cta="Explore tattoo styles"/></div>
      <Gallery work={work}/>
      <div className="archive-end"><a className="underlink" href={instagram}>More on Instagram ↗</a><Link className="underlink" href="/booking">Plan your tattoo ↗</Link></div>
    </section>
    <Stories items={work}/>
  </>
}
