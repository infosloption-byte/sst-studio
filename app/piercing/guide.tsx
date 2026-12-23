'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { piercings, piercingMedia } from '../piercing-data';
import type { MediaKind } from '../portfolio-media';
import { CategoryPicker } from '../category-picker';
import { MediaGrid, MediaTabs, ViewSwitch } from '../media-gallery';
import { SectionHeading } from '../components';
import { instagram } from '../studio';

const art=(id:string)=>'/piercing/'+id+'.svg';
type Item=(typeof piercingMedia)[number];
const matchesPiercing=(item:Item,id:string)=>{
  const name=piercings.find(p=>p.id===id)?.name;
  return !!name&&(item.category===name||item.styles?.includes(name)===true);
};

export function PiercingGuide(){
  const [selected,setSelected]=useState<string[]>([]);
  const [kind,setKind]=useState<MediaKind>('all'),[list,setList]=useState(false);
  useEffect(()=>{
    const sync=()=>{const ids=window.location.hash.slice(1).split(',');setSelected(piercings.filter(p=>ids.includes(p.id)).map(p=>p.id))};
    sync();window.addEventListener('hashchange',sync);window.addEventListener('popstate',sync);
    return()=>{window.removeEventListener('hashchange',sync);window.removeEventListener('popstate',sync)}
  },[]);
  function select(next:string[]){
    setSelected(next);
    window.history.replaceState(null,'',window.location.pathname+window.location.search+(next.length?'#'+next.join(','):''));
  }
  const matches=piercingMedia.filter(item=>(kind==='all'||item.kind===kind)&&(!selected.length||selected.some(id=>matchesPiercing(item,id))));
  const chosen=piercings.filter(p=>selected.includes(p.id));
  // Item counts appear only once there is piercing media to count.
  const count=(n:number)=>piercingMedia.length?n:undefined;
  const options=[{value:'all',label:'All piercings',count:count(piercingMedia.length)},...piercings.map(p=>({value:p.id,label:p.name,image:art(p.id),count:count(piercingMedia.filter(item=>matchesPiercing(item,p.id)).length)}))];
  return <>
    <div className="collection-toolbar style-toolbar">
      <CategoryPicker label="Filter by piercing" title="Choose piercings" noun="piercing" values={selected} options={options} onChange={select}/>
      <div className="collection-toolbar-end">{piercingMedia.length>0&&<span className="portfolio-total" aria-live="polite">{matches.length} {matches.length===1?'item':'items'}</span>}<ViewSwitch list={list} onChange={setList}/></div>
    </div>
    <div className="media-toolbar"><MediaTabs kind={kind} onChange={setKind}/>{selected.length>0&&<button type="button" className="underlink filter-reset clear-styles" onClick={()=>select([])}>Clear {selected.length===1?'piercing':selected.length+' piercings'} ×</button>}</div>
    {chosen.length>0&&<div className="style-compare" aria-label="Selected piercing details">{chosen.map(p=><article key={p.id} className="style-compare-card"><div className="style-compare-image"><Image src={art(p.id)} alt={p.name+' piercing illustration'} fill sizes="180px"/></div><div className="study-copy"><p className="eyebrow">{p.signature}</p><h2>{p.name}<span>.</span></h2><p>{p.description}</p><a className="underlink" href="#piercing-studios">Ask about this piercing ↗</a></div></article>)}</div>}
    <SectionHeading title={<>Piercing work<span>.</span></>} description="Piercing photos and videos from our studios, filtered by placement." href={instagram} cta="Follow the studio"/>
    {matches.length?<MediaGrid items={matches} list={list} projects={false}/>:<div className="style-empty"><p>{piercingMedia.length?'Nothing is featured for this selection yet. Try another piercing.':'Our piercing photos and videos are coming soon. Message a studio to ask about recent work.'}</p><Link className="underlink" href="#piercing-studios">Contact a studio ↗</Link></div>}
    {!chosen.length&&<section className="style-directory"><SectionHeading title={<>The piercing guide<span>.</span></>} description="Explore common placements. Choose one to see its details and matching work." href="#piercing-studios" cta="Find a piercing studio"/>
      <div className="style-directory-grid">{piercings.map(p=><button key={p.id} type="button" onClick={()=>{select([p.id]);document.querySelector('.style-toolbar')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})}}><div className="style-directory-art"><Image src={art(p.id)} alt={p.name+' piercing illustration'} fill sizes="(max-width:760px) 45vw, 20vw"/></div><strong>{p.name}</strong><span>{p.signature}</span></button>)}</div>
    </section>}
  </>;
}
