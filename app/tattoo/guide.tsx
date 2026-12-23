'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { styles } from '../styles-data';
import { portfolioMedia, filterMedia, styleOptions, type MediaKind } from '../portfolio-media';
import { CategoryPicker } from '../category-picker';
import { MediaGrid, MediaTabs, ViewSwitch } from '../media-gallery';
import { SectionHeading } from '../components';

export function StyleGuide(){
  const [selected,setSelected]=useState<string[]>([]);
  const [kind,setKind]=useState<MediaKind>('all'),[list,setList]=useState(false);
  useEffect(()=>{
    const sync=()=>{const ids=window.location.hash.slice(1).split(',');setSelected(styles.filter(s=>ids.includes(s.id)).map(s=>s.id))};
    sync();window.addEventListener('hashchange',sync);window.addEventListener('popstate',sync);
    return()=>{window.removeEventListener('hashchange',sync);window.removeEventListener('popstate',sync)}
  },[]);
  function select(next:string[]){
    setSelected(next);
    window.history.replaceState(null,'',window.location.pathname+window.location.search+(next.length?'#'+next.join(','):''));
  }
  const matches=filterMedia(portfolioMedia,selected,kind);
  const chosen=styles.filter(s=>selected.includes(s.id));
  const displayed=chosen.length?chosen:styles;
  return <>
    <div className="collection-toolbar style-toolbar">
      <CategoryPicker label="Filter by style" title="Choose tattoo styles" values={selected} options={styleOptions(portfolioMedia,'All styles')} onChange={select}/>
      <div className="collection-toolbar-end"><span className="portfolio-total" aria-live="polite">{matches.length} {matches.length===1?'item':'items'}</span><ViewSwitch list={list} onChange={setList}/></div>
    </div>
    <div className="media-toolbar"><MediaTabs kind={kind} onChange={setKind}/>{selected.length>0&&<button type="button" className="underlink filter-reset clear-styles" onClick={()=>select([])}>Clear {selected.length===1?'style':selected.length+' styles'} ×</button>}</div>
    {chosen.length>0&&<div className="style-compare" aria-label="Selected style details">{chosen.map(s=><article key={s.id} className="style-compare-card"><div className="style-compare-image"><Image src={'/'+s.id+'.webp'} alt={s.art+' illustration'} fill sizes="180px"/></div><div className="study-copy"><p className="eyebrow">{s.signature}</p><h2>{s.name}<span>.</span></h2><p>{s.description}</p><Link className="underlink" href={'/booking?style='+s.id}>Discuss this style ↗</Link></div></article>)}</div>}
    <SectionHeading title={<>{matches.length?'On skin':'Explore further'}<span>.</span></>} description="Browse finished tattoo photography and official studio videos. Select several styles to compare different techniques together." href="/work" cta="View all work"/>
    {matches.length?<MediaGrid items={matches} list={list}/>:<div className="style-empty"><p>No {kind==='all'?'photos or videos':kind==='photo'?'photos':'videos'} are featured for this selection yet. Try another style or ask us about your design.</p><button type="button" className="underlink filter-reset" onClick={()=>{select([]);setKind('all')}}>Show all styles ↗</button></div>}
    {!chosen.length&&<section className="style-directory"><SectionHeading title={<>The style guide<span>.</span></>} description="Explore fourteen illustrated approaches. Choose a style to reveal its details and matching media." href="/booking" cta="Discuss your idea"/>
      <div className="style-directory-grid">{displayed.map(s=><button key={s.id} type="button" onClick={()=>{select([s.id]);document.querySelector('.style-toolbar')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})}}><div className="style-directory-art"><Image src={'/'+s.id+'.webp'} alt={s.art+' illustration'} fill sizes="(max-width:760px) 45vw, 20vw"/></div><strong>{s.name}</strong><span>{s.signature}</span></button>)}</div>
    </section>}
  </>;
}
