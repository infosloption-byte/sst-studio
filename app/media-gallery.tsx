'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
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
  const [active,setActive]=useState<PortfolioMedia>();
  const dialog=useRef<HTMLDialogElement>(null),touch=useRef(0);
  const index=items.findIndex(item=>item.id===active?.id);
  function move(direction:number){if(items.length)setActive(items[(index+direction+items.length)%items.length])}
  return <>
    <div className={'archive '+(list?'rows':'media-grid')}>
      {items.map(item=><button className={'work-card media-card '+item.kind} key={item.id} type="button" onClick={()=>{setActive(item);dialog.current?.showModal()}} aria-label={(item.kind==='video'?'Play ':'View ')+item.title}>
        <span className="work-image">{item.kind==='video'?<><span className="video-thumbnail-fallback" aria-hidden="true"><Image src="/logo.webp" alt="" width={96} height={100}/></span><Image src={item.src} alt={item.alt} fill sizes={list?'120px':'(max-width: 760px) 46vw, (max-width:1199px) 24vw, 19vw'} referrerPolicy="strict-origin-when-cross-origin" className="video-thumb" ref={el=>{if(el&&el.complete&&el.naturalWidth>0)el.classList.add('loaded')}} onLoad={e=>e.currentTarget.classList.add('loaded')} onError={e=>e.currentTarget.classList.remove('loaded')}/><span className="media-play" aria-hidden="true"/><span className="media-badge">VIDEO</span></>:<Image src={item.src} alt={item.alt} fill sizes={list?'120px':'(max-width: 760px) 46vw, (max-width:1199px) 24vw, 19vw'}/>}</span>
        <span className="work-caption"><span><strong>{item.title}</strong><small>{item.category}</small></span><span className="work-arrow" aria-hidden="true">{item.kind==='video'?<span className="media-caption-play"/>:'↗'}</span></span>
      </button>)}
    </div>
    <dialog ref={dialog} className="lightbox mixed-lightbox" aria-label="Portfolio media" onClose={()=>setActive(undefined)} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}} onKeyDown={e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)}}>
      {active&&<div className="lightbox-inner">
        <div className="lightbox-top"><div><strong>{active.title}</strong><a className="photo-credit" href={active.source.href}>{active.kind==='video'?'Video source':'Photo source'} · {active.source.name}</a></div><button type="button" className="icon-button" aria-label="Close media" onClick={()=>dialog.current?.close()}>×</button></div>
        {active.kind==='video'?<><div className="gallery-video-player"><iframe key={active.id} src={'https://www.youtube-nocookie.com/embed/'+active.youtubeId+'?playsinline=1&rel=0'} title={active.title+' — Southern Star Tattoo'} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/></div><div className="actions">{projects&&<Link className="underlink" href={'/work/'+active.id} onClick={()=>dialog.current?.close()}>View project ↗</Link>}<a className="underlink" href={active.source.href} target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></div></>:<>{projects&&<Link className="underlink" href={'/work/'+active.id} onClick={()=>dialog.current?.close()}>View project ↗</Link>}<div className="lightbox-image" onTouchStart={e=>touch.current=e.touches[0].clientX} onTouchEnd={e=>{const dx=touch.current-e.changedTouches[0].clientX;if(Math.abs(dx)>50)move(Math.sign(dx))}}><Image src={active.src} alt={active.alt} fill sizes="90vw"/></div></>}
        {items.length>1&&<div className="lightbox-nav"><button type="button" className="icon-button" aria-label="Previous media" onClick={()=>move(-1)}>←</button><span aria-live="polite">{index+1} / {items.length}</span><button type="button" className="icon-button" aria-label="Next media" onClick={()=>move(1)}>→</button></div>}
      </div>}
    </dialog>
  </>;
}
