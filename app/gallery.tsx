'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import type { Work } from './work';
import { styles } from './styles-data';
import { CategoryPicker } from './category-picker';
import { filterMedia, mixedMedia, styleOptions, type MediaKind } from './portfolio-media';
import { MediaGrid, MediaTabs, ViewSwitch } from './media-gallery';

export function Gallery({work}:{work:Work[]}){
  const [selected,setSelected]=useState<string[]>([]);
  const [kind,setKind]=useState<MediaKind>('all'),[list,setList]=useState(false);
  const items=mixedMedia(work);
  const filtered=filterMedia(items,selected,kind);
  const style=styles.find(s=>s.id===selected[0]);
  return <>
    <div className="collection-toolbar work-toolbar">
      <CategoryPicker label="Filter by style" title="Filter portfolio" values={selected} options={styleOptions(items,'All work')} onChange={setSelected}/>
      <div className="collection-toolbar-end"><span className="portfolio-total" aria-live="polite">{filtered.length} {filtered.length===1?'item':'items'}</span><ViewSwitch list={list} onChange={setList}/></div>
    </div>
    <div className="media-toolbar"><MediaTabs kind={kind} onChange={setKind}/>{selected.length>0&&<button type="button" className="underlink filter-reset clear-styles" onClick={()=>setSelected([])}>Clear {selected.length===1?'style':selected.length+' styles'} ×</button>}</div>
    {filtered.length>0?<MediaGrid items={filtered} list={list}/>:<div className="portfolio-empty">
      <div className="portfolio-empty-art"><Image src={style?'/'+style.id+'.webp':'/logo.webp'} alt={style?.art??'Southern Star Tattoo'} fill sizes="200px"/></div>
      <div><h2>{selected.length===1?style?.name:'No matching media'}<span>.</span></h2><p>No {kind==='photo'?'photos':kind==='video'?'videos':'media'} match these selections yet. Try another filter or discuss your preferred style with our team.</p><div className="actions"><Link className="button" href={style?'/booking?style='+style.id:'/booking'}>Discuss your idea ↗</Link>{style&&<Link className="underlink" href={'/tattoo-styles#'+style.id}>Explore style ↗</Link>}<button className="underlink filter-reset" type="button" onClick={()=>{setSelected([]);setKind('all')}}>All work ↗</button></div></div>
    </div>}
  </>;
}
