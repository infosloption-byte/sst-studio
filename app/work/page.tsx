import {PageSeoJsonLd} from '../page-seo-json-ld';
import {pageMetadata} from '../seo';
import Link from 'next/link';
import { Gallery } from '../gallery';
import { HeadingCopy, TwoLineTitle } from '../components';
import { Stories } from '../stories';
import { work } from '../work';
import { instagram } from '../studio';

export const metadata=pageMetadata("/work", "Tattoo Portfolio & Tattoo Inspiration", "Explore the Southern Star Tattoo portfolio, with custom tattoo photography and videos across fine line, blackwork, ornamental, wildlife and other styles.", "/work/kingfisher.webp");
export default function WorkPage(){
  return <>
    <PageSeoJsonLd path="/work" name={metadata.title} description={metadata.description}/>
    <section className="shell collection">
      <div className="collection-head heading-row"><div className="heading-title"><TwoLineTitle lines={["Art on skin.","Made to last."]}/></div><HeadingCopy description="Browse tattoo photography and studio videos. Select one or more styles to find ideas for your next design." href="/tattoo" cta="Explore tattoo styles"/></div>
      <Gallery work={work}/>
      <div className="archive-end"><a className="underlink" href={instagram}>More on Instagram ↗</a><Link className="underlink" href="/booking">Plan your tattoo ↗</Link></div>
    </section>
    <Stories items={work}/>
  </>
}
