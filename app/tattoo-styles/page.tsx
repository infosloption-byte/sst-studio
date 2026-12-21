import type {Metadata} from 'next';
import Link from 'next/link';
import {PageHeading,WorkCard} from '../components';
import {work} from '../work';
export const metadata:Metadata={title:'Tattoo Styles'};
export default function Styles(){return <><PageHeading label="Custom tattoos" title="Find your style" description="A small mark or a bold composition. Explore different approaches to tattoo art and bring your references to a consultation."/><section className="shell style-list">{[['Fine line','Delicate lines, subtle details and minimalist compositions.'],['Black & grey','Contrast, depth and shading in monochrome.'],['Botanical','Leaves, flowers and organic forms inspired by nature.']].map(([name,copy])=><article key={name}><div><h2>{name}</h2><p className="intro">{copy}</p><Link className="underlink" href="/booking">Discuss this style ↗</Link></div><div className="featured-grid">{work.filter(w=>w.category===name).map(w=><WorkCard key={w.id} item={w}/>)}</div></article>)}</section></>}
