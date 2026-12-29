'use client';

import Image from 'next/image';
import { Viewer } from './viewer';
import { useState } from 'react';
import type { MediaKind, PortfolioMedia } from './portfolio-media';

export function MediaTabs({kind,onChange}:{kind:MediaKind;onChange:(kind:MediaKind)=>void}){
  return <div className="media-tabs" role="group" aria-label="Media type">{(['all','photo','video'] as const).map(k=><button key={k} type="button" aria-pressed={kind===k} onClick={()=>onChange(k)}>{k==='all'?'All media':k==='photo'?'Photos':'Videos'}</button>)}</div>;
}
export function ViewSwitch({list,onChange}:{list:boolean;onChange:(list:boolean)=>void}){
  return <div className="view-switch" role="group" aria-label="Portfolio view">
    <button type="button" aria-label="Grid view" aria-pressed={!list} onClick={()=>onChange(false)}><svg width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M0 0h8v8H0zM10 0h8v8h-8zM0 10h8v8h-8zM10 10h8v8h-8z"/></svg></button>
    <button type="button" aria-label="List view" aria-pressed={list} onClick={()=>onChange(true)}><svg width="18" height="18" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M0 3h18M0 9h18M0 16h18"/></svg></button>
  </div>;
}
export function MediaGrid({items,list=false,projects=true}:{items:PortfolioMedia[];list?:boolean;projects?:boolean}){
  const [active,setActive]=useState<number|null>(null);
  return <>
    <div className={'archive '+(list?'rows':'media-grid')}>
      {items.map((item,index)=><button className={'work-card media-card '+item.kind} key={item.id} type="button" onClick={()=>setActive(index)} aria-label={(item.kind==='video'?'Play ':'View ')+item.title}>
        <span className="work-image">{item.kind==='video'?<><span className="video-thumbnail-fallback" aria-hidden="true"><Image src="/logo.webp" alt="" width={96} height={100}/></span><Image src={item.src} alt={item.alt} fill sizes={list?'120px':'(max-width: 760px) 46vw, (max-width:1199px) 24vw, 19vw'} referrerPolicy="strict-origin-when-cross-origin" className="video-thumb" ref={el=>{if(el&&el.complete&&el.naturalWidth>0)el.classList.add('loaded')}} onLoad={e=>e.currentTarget.classList.add('loaded')} onError={e=>e.currentTarget.classList.remove('loaded')}/><span className="media-play" aria-hidden="true"/><span className="media-badge">VIDEO</span></>:<Image src={item.src} alt={item.alt} fill sizes={list?'120px':'(max-width: 760px) 46vw, (max-width:1199px) 24vw, 19vw'}/>}</span>
        <span className="work-caption"><span><strong>{item.title}</strong><small>{item.category}</small></span><span className="work-arrow" aria-hidden="true">{item.kind==='video'?<span className="media-caption-play"/>:'↗'}</span></span>
      </button>)}
    </div>
    {active!==null&&<Viewer items={items} start={active} projects={projects} onClose={()=>setActive(null)}/>}
  </>;
}
