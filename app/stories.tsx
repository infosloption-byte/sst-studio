'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import {hero, type Work} from './work';
import { SectionHeading } from './components';
import { instagram } from './studio';
export function Stories({items:projects}:{items:Work[]}){
 const items=[
   ...projects.map(w=>({...w,href:'/work/'+w.id,action:'View project',copy:''})),
   {...hero,id:'studio',title:'Inside the studio',href:'/studio',action:'Find a studio',copy:'Visit us on Galle Road in Hikkaduwa or New Kandy Road in Kadawatha.'},
   {id:'idea',title:'Your first tattoo',src:'/logo.webp',alt:'Southern Star Tattoo',href:'/journal',action:'Read the journal',copy:'Save a few references. Pick a spot and an approximate size. Your artist can help you shape the rest.'},
   {id:'consult',title:'Consultations',src:'',alt:'',href:'/booking',action:'Start a consultation',copy:'Send your preferred dates, studio and design idea on WhatsApp. The team will confirm availability.'}
 ];
 const rail=useRef<HTMLDivElement>(null);
 function scroll(direction:number){
   const el=rail.current;
   if(!el)return;
   const end=el.scrollWidth-el.clientWidth;
   const step=(el.children[1] as HTMLElement).offsetLeft-(el.children[0] as HTMLElement).offsetLeft;
   const left=direction>0&&el.scrollLeft>=end-2?0:direction<0&&el.scrollLeft<=2?end:el.scrollLeft+step*direction*2;
   el.scrollTo({left,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }
 const dialog=useRef<HTMLDialogElement>(null);
 const [index,setIndex]=useState(0), [open,setOpen]=useState(false), [paused,setPaused]=useState(false), [progress,setProgress]=useState(0), [liked,setLiked]=useState<string[]>([]), [message,setMessage]=useState('');
 const item=items[index];
 useEffect(()=>{if(!open||paused)return;const t=window.setInterval(()=>setProgress(p=>Math.min(100,p+1)),60);return()=>window.clearInterval(t)},[open,paused,index]);
 useEffect(()=>{if(progress<100||!open)return;if(index===items.length-1){dialog.current?.close();return}setIndex(i=>i+1);setMessage('');setProgress(0)},[progress,index,open,items.length]);
 useEffect(()=>{if(!open)return;const old=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=old}},[open]);
 function move(delta:number){setIndex(i=>(i+delta+items.length)%items.length);setProgress(0);setMessage('')}
 async function share(){const url=window.location.origin+item.href;try{if(navigator.share){await navigator.share({title:item.title,url})}else{await navigator.clipboard.writeText(url);setMessage('Link copied')}}catch{setMessage('Unable to share. Open the project to copy its link.')}}
 return <section className="shell reels" aria-label="Studio stories">
   <SectionHeading title={<>Stories<span>.</span></>} description="Get a closer look at individual pieces, studio moments and ideas for your next tattoo." href={instagram} cta="Follow us on Instagram">
     <div className="switches"><button aria-label="Scroll stories left" onClick={()=>scroll(-1)}>←</button><button aria-label="Scroll stories right" onClick={()=>scroll(1)}>→</button></div>
   </SectionHeading>
   <div className="rail" ref={rail}>{items.map((w,i)=>
     <button key={w.id} className={'tile '+w.id} onClick={()=>{setIndex(i);setProgress(0);setPaused(false);setMessage('');dialog.current?.showModal();setOpen(true)}}>
       {w.src&&<Image src={w.src} alt="" fill sizes="(max-width:760px) 42vw, 18vw"/>}
       <span aria-hidden="true" className="playmark"><svg width="12" height="12" viewBox="0 0 16 16"><path fill="currentColor" d="M4 1L15 8 4 15Z"/></svg></span><strong>{w.title}</strong>
     </button>
   )}</div>
 <dialog className="story-dialog" ref={dialog} aria-label="Portfolio stories" onClose={()=>setOpen(false)} onKeyDown={e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)}}>{open&&item&&<div className="story-frame">{item.copy?<div className={'story-note '+item.id}>{item.src&&<Image src={item.src} alt={item.alt} width={360} height={260}/>}<p>{item.copy}</p></div>:<Image src={item.src} alt={item.alt} fill sizes="(max-width: 550px) 100vw, 470px"/>}<div className="story-top"><div className="story-progress">{items.map((w,i)=><span key={w.id}><i style={{width:(i<index?100:i===index?progress:0)+'%'}}/></span>)}</div><div className="story-controls"><strong>{item.title}</strong><button onClick={()=>setPaused(p=>!p)} aria-label={paused?'Play':'Pause'}>{paused?'▶':'Ⅱ'}</button><button onClick={()=>dialog.current?.close()} aria-label="Close story">×</button></div></div><button className="story-prev" onClick={()=>move(-1)} aria-label="Previous story">‹</button><button className="story-next" onClick={()=>move(1)} aria-label="Next story">›</button><div className="story-bottom"><Link href={item.href} onClick={()=>dialog.current?.close()}>{item.action} ↗</Link><button aria-pressed={liked.includes(item.id)} aria-label="Like this story" onClick={()=>setLiked(l=>l.includes(item.id)?l.filter(x=>x!==item.id):[...l,item.id])}>{liked.includes(item.id)?'♥':'♡'}</button><button aria-label="Share story" onClick={share}>↗</button><span role="status">{message}</span></div></div>}</dialog>
 </section>
}
