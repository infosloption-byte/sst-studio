'use client';
import Image from 'next/image';
import {Viewer,type Slide} from './viewer';
import {mixedMedia} from './portfolio-media';
import { useRef, useState } from 'react';
import {type Work} from './work';
import { SectionHeading } from './components';
import { instagram } from './studio';
export function Stories({items:projects}:{items:Work[]}){
 const items:Slide[]=[
   ...mixedMedia(projects),
   {id:'studio',kind:'photo',src:'/work/studio-interior.webp',alt:'Inside the Hikkaduwa studio',title:'Inside the studio',href:'/studio',action:'Find a studio'},
   {kind:'note',id:'idea',title:'Your first tattoo',src:'/logo.webp',alt:'Southern Star Tattoo',href:'/journal',action:'Read the journal',copy:'Save a few references. Pick a spot and an approximate size. Your artist can help you shape the rest.'},
   {kind:'note',id:'consult',title:'Consultations',src:'',alt:'',href:'/booking',action:'Start a consultation',copy:'Send your preferred dates, studio and design idea on WhatsApp. The team will confirm availability.'}
 ];
 items.splice(1,0,{kind:'movie',id:'session',src:'/artists/rukshan-video-poster.webp',movie:'/artists/rukshan-at-work.mp4',alt:'Rukshan tattooing',title:'Rukshan at work',href:'/artists',action:'Meet Rukshan'});
 const rail=useRef<HTMLDivElement>(null);
 function scroll(direction:number){
   const el=rail.current;
   if(!el)return;
   const end=el.scrollWidth-el.clientWidth;
   const step=(el.children[1] as HTMLElement).offsetLeft-(el.children[0] as HTMLElement).offsetLeft;
   const left=direction>0&&el.scrollLeft>=end-2?0:direction<0&&el.scrollLeft<=2?end:el.scrollLeft+step*direction*2;
   el.scrollTo({left,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }
 const [index,setIndex]=useState<number|null>(null);
 return <section className="shell reels" aria-label="Studio stories">
   <SectionHeading title={<>Stories<span>.</span></>} description="Get a closer look at individual pieces, studio moments and ideas for your next tattoo." href={instagram} cta="Follow us on Instagram">
     <div className="switches"><button aria-label="Scroll stories left" onClick={()=>scroll(-1)}>←</button><button aria-label="Scroll stories right" onClick={()=>scroll(1)}>→</button></div>
   </SectionHeading>
   <div className="rail" ref={rail}>{items.map((w,i)=>
     <button key={w.id} className={'tile '+w.id} aria-label={'Open story '+w.title} onClick={()=>setIndex(i)}>
       {w.src&&<Image src={w.src} alt="" fill sizes="(max-width:760px) 42vw, 18vw"/>}
       <span aria-hidden="true" className="playmark">{w.kind==='video'||w.kind==='movie'?'▶':String(i+1).padStart(2,'0')}</span><strong>{w.title}</strong>
     </button>
   )}</div>
 {index!==null&&<Viewer items={items} start={index} stories onClose={()=>setIndex(null)}/>}
 </section>
}
