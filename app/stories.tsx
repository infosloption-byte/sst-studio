'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type {Work} from './work';
export function Stories({items}:{items:Work[]}){
 const dialog=useRef<HTMLDialogElement>(null);
 const [index,setIndex]=useState(0), [open,setOpen]=useState(false), [paused,setPaused]=useState(false), [progress,setProgress]=useState(0), [liked,setLiked]=useState<string[]>([]), [message,setMessage]=useState('');
 const item=items[index];
 useEffect(()=>{if(!open||paused)return;const t=window.setInterval(()=>setProgress(p=>Math.min(100,p+1)),60);return()=>window.clearInterval(t)},[open,paused,index]);
 useEffect(()=>{if(progress<100||!open)return;if(index===items.length-1){dialog.current?.close();return}setIndex(i=>i+1);setProgress(0)},[progress,index,open,items.length]);
 useEffect(()=>{if(!open)return;const old=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=old}},[open]);
 function move(delta:number){setIndex(i=>(i+delta+items.length)%items.length);setProgress(0);setMessage('')}
 async function share(){const url=window.location.origin+'/work/'+item.id;try{if(navigator.share){await navigator.share({title:item.title,url})}else{await navigator.clipboard.writeText(url);setMessage('Link copied')}}catch{setMessage('Unable to share. Open the project to copy its link.')}}
 return <section className="stories shell"><div className="section-head"><h2>Portfolio stories<span>.</span></h2><p className="eyebrow">A closer look at our work</p></div><div className="story-strip">{items.map((w,i)=><button key={w.id} onClick={()=>{setIndex(i);setProgress(0);setPaused(false);setMessage('');dialog.current?.showModal();setOpen(true)}}><span className="story-thumb"><Image src={w.src} alt={w.alt} fill sizes="110px"/></span><span>{w.title}</span></button>)}</div>
 <dialog className="story-dialog" ref={dialog} aria-label="Portfolio stories" onClose={()=>setOpen(false)} onKeyDown={e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)}}>{open&&item&&<div className="story-frame"><Image src={item.src} alt={item.alt} fill sizes="(max-width: 550px) 100vw, 470px"/><div className="story-top"><div className="story-progress">{items.map((w,i)=><span key={w.id}><i style={{width:(i<index?100:i===index?progress:0)+'%'}}/></span>)}</div><div className="story-controls"><strong>{item.title}</strong><button onClick={()=>setPaused(p=>!p)} aria-label={paused?'Play':'Pause'}>{paused?'▶':'Ⅱ'}</button><button onClick={()=>dialog.current?.close()} aria-label="Close story">×</button></div></div><button className="story-prev" onClick={()=>move(-1)} aria-label="Previous story">‹</button><button className="story-next" onClick={()=>move(1)} aria-label="Next story">›</button><div className="story-bottom"><Link href={'/work/'+item.id} onClick={()=>dialog.current?.close()}>View project ↗</Link><button aria-pressed={liked.includes(item.id)} aria-label="Like this story" onClick={()=>setLiked(l=>l.includes(item.id)?l.filter(x=>x!==item.id):[...l,item.id])}>{liked.includes(item.id)?'♥':'♡'}</button><button aria-label="Share story" onClick={share}>↗</button><span role="status">{message}</span></div></div>}</dialog>
 </section>
}
