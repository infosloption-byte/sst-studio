import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { studios, whatsapp } from './studio';
import type { Work } from './work';

type HeadingAction={href:string;cta:string};

export function HeadingCopy({description,href,cta,children}:{description:string;href:string;cta:string;children?:ReactNode}) {
  return <div className="heading-copy"><p>{description}</p><div className="heading-actions"><Link className="underlink" href={href}>{cta} ↗</Link>{children}</div></div>
}

export function SectionHeading({title,eyebrow,description,href,cta,children}:{title:ReactNode;eyebrow?:string;description:string;href:string;cta:string;children?:ReactNode}) {
  return <div className="section-head heading-row"><div className="heading-title">{eyebrow&&<p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2></div><HeadingCopy description={description} href={href} cta={cta}>{children}</HeadingCopy></div>
}

export function PageHeading({label,title,description,href,cta}:{label:string;title:string;description:string}&HeadingAction) {
  return <section className="page-heading shell heading-row"><div className="heading-title"><p className="eyebrow">{label}</p><h1>{title}<span>.</span></h1></div><HeadingCopy description={description} href={href} cta={cta}/></section>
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
