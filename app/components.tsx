import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { studios, whatsapp } from './studio';
import type { Work } from './work';

type HeadingAction={href:string;cta:string};

export function HeadingCopy({description,href,cta,children}:{description:string;href:string;cta:string;children?:ReactNode}) {
  return <div className="heading-copy"><p>{description}</p><div className="heading-actions"><Link className="underlink" href={href}>{cta} ↗</Link>{children}</div></div>
}

export function SectionHeading({title,eyebrow,description,href,cta,children}:{title:ReactNode;eyebrow?:string;description:string;href:string;cta:string;children?:ReactNode}) {
  return <div className="section-head heading-row"><div className="heading-title">{eyebrow&&<p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2></div><HeadingCopy description={description} href={href} cta={cta}>{children}</HeadingCopy></div>
}

export type TitleLines = readonly [string,string];

// Advance widths of the bundled Barlow Condensed 800 display face, in em.
// Reserve a little room for fallback glyphs and avoid wrapping either authored line.
const displayWidths:Record<string,number>={A:.508,B:.477,C:.47,D:.48,E:.441,F:.427,G:.473,H:.483,I:.235,J:.462,K:.505,L:.437,M:.558,N:.522,O:.479,P:.474,Q:.467,R:.481,S:.454,T:.485,U:.48,V:.506,W:.707,X:.49,Y:.492,Z:.419,' ':.2,'.':.235,'&':.624};
export function TwoLineTitle({lines}:{lines:TitleLines}){
  const widest=Math.max(...lines.map(line=>[...line.toUpperCase()].reduce((sum,ch)=>sum+(displayWidths[ch]??.5),0)));
  const fit={ '--headline-fit': (97/widest).toFixed(2)+'cqi' } as CSSProperties;
  return <h1 className="two-line-title" style={fit}>{lines.map((line,index)=><span className="headline-line" key={index}>{line.replace(/\.$/,'')}{line.endsWith('.')&&<span className={index===1?'headline-accent':'headline-period'}>.</span>}</span>)}</h1>
}

export function PageHeading({label,title,description,href,cta}:{label:string;title:TitleLines;description:string}&HeadingAction) {
  return <section className="page-heading shell heading-row"><div className="heading-title"><p className="eyebrow">{label}</p><TwoLineTitle lines={title}/></div><HeadingCopy description={description} href={href} cta={cta}/></section>
}
export function WorkCard({item}:{item:Work}){
 return <Link href={'/work/'+item.id} className="project-card"><div className="project-image"><Image src={item.src} alt={item.alt} fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"/></div><div className="project-caption"><span><strong>{item.title}</strong><small>{item.category}</small></span><span aria-hidden="true">↗</span></div></Link>
}
export function Locations({service}:{service?:string}){
 return <div className="location-grid">{studios.map(studio=><article key={studio.name} className="location" id={studio.name.toLowerCase()}><h2>{studio.name}</h2><address>{studio.address.map(line=><span key={line}>{line}</span>)}</address><a className="phone" href={'tel:+'+studio.number}>{studio.displayPhone}</a><div className="actions"><a className="button" href={whatsapp(studio,service)}>WhatsApp ↗</a><a className="underlink" href={studio.map}>Directions ↗</a></div></article>)}</div>
}
export function EditorialSection({title,children}:{title:string;children:ReactNode}){
 return <section className="editorial-section shell"><h2>{title}</h2><div className="editorial-body">{children}</div></section>
}
