import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { studios, whatsapp } from './studio';
import type { Work } from './work';

export function PageHeading({label,title,description}:{label:string;title:string;description:string}) {
 return <section className="page-heading shell"><p className="eyebrow">{label}</p><h1>{title}<span>.</span></h1><p className="intro">{description}</p></section>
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
