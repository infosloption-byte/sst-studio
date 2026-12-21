import type {Metadata} from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {work} from '../../work';
import {WorkCard} from '../../components';
type Props={params:Promise<{slug:string}>};
export const generateStaticParams=()=>work.map(item=>({slug:item.id}));
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const item=work.find(w=>w.id===slug);return item?{title:item.title,description:item.alt,openGraph:{images:[item.src]}}:{title:'Project not found'}}
export default async function Project({params}:Props){const {slug}=await params;const item=work.find(w=>w.id===slug);if(!item)notFound();return <section className="shell section project-detail"><Link className="underlink" href="/work">← All work</Link><div className="detail-grid"><div className="detail-image"><Image src={item.src} alt={item.alt} fill sizes="(max-width: 760px) 100vw, 60vw" preload/></div><div><p className="eyebrow">{item.category}</p><h1>{item.title}<span>.</span></h1><p className="intro">{item.alt}.</p><a className="photo-credit" href={item.source.href}>Photo source: {item.source.name} ↗</a><Link className="button" href="/booking">Discuss your own tattoo ↗</Link></div></div><div className="section-head"><h2>More work.</h2></div><div className="featured-grid">{work.filter(w=>w.id!==slug).slice(0,3).map(w=><WorkCard key={w.id} item={w}/>)}</div></section>}
