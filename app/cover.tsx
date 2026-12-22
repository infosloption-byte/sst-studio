'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { hero, work } from './work';

const slides = [
  { image: hero, label: 'Tattoo & piercing studio · Sri Lanka', lines: ['Southern','Star Tattoo'], href:'/booking', action:'Book a session' },
  { image: work[2], label: 'Botanical · Lotus & lettering', lines: ['Petals','in ink'], href:'/work/lotus', action:'View the lotus' },
  { image: work[1], label: 'Black & grey · Lion & eagle', lines: ['Wild','in detail'], href:'/work/lion-and-eagle', action:'View the piece' },
  { image: work[3], label: 'Black & grey · Swordfish', lines: ['Ocean','lines'], href:'/work/swordfish', action:'View the swordfish' },
];

export function Cover(){
  const [index,setIndex]=useState(0);
  const [playing,setPlaying]=useState(false);
  const [hidden,setHidden]=useState(false);
  const touch=useRef(0);
  const slide=slides[index];
  useEffect(()=>{
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    const update=()=>setPlaying(!motion.matches);
    const visibility=()=>setHidden(document.hidden);
    update();visibility();
    motion.addEventListener('change',update);
    document.addEventListener('visibilitychange',visibility);
    return ()=>{motion.removeEventListener('change',update);document.removeEventListener('visibilitychange',visibility)};
  },[]);
  useEffect(()=>{
    if(!playing || hidden)return;
    const id=setTimeout(()=>setIndex(i=>(i+1)%slides.length),6500);
    return ()=>clearTimeout(id);
  },[playing,index,hidden]);
  function go(n:number){setPlaying(false);setIndex((n+slides.length)%slides.length)}
  return <section className="cover" aria-label="Studio highlights" aria-roledescription="carousel"
    onKeyDown={e=>{if(e.key==='ArrowRight')go(index+1);if(e.key==='ArrowLeft')go(index-1)}}
    onTouchStart={e=>touch.current=e.touches[0].clientX}
    onTouchEnd={e=>{const delta=touch.current-e.changedTouches[0].clientX;if(Math.abs(delta)>55)go(index+Math.sign(delta))}}>
    <div className="cover-art">{slides.map(({image},i)=>
      <Image key={image.src} src={image.src} alt={image.alt} aria-hidden={i!==index} className={i===index?'show':''} fill preload={i===0} sizes="(max-width:760px) 100vw,76vw"/>
    )}</div>
    <div className="shell cover-copy" aria-live={playing?'off':'polite'}>
      <div key={index} className="slide-title"><p className="eyebrow">{slide.label}</p>
        <h1>{slide.lines[0]}<br/>{slide.lines[1]}<span>.</span></h1>
      </div>
      <div className="actions" onFocus={()=>setPlaying(false)}>
        <Link className="button" href={slide.href}>{slide.action} ↗</Link>
        <a className="underlink" href="#selected">Explore the work ↓</a>
      </div>
    </div>
    <div className="shell deck">
      <div className="steps">{slides.map((s,i)=><button key={s.label} aria-current={i===index} aria-label={'Show '+s.label} onClick={()=>go(i)}><i/></button>)}</div>
      <div className="switches">
        <button aria-label={playing?'Pause slideshow':'Play slideshow'} onClick={()=>setPlaying(!playing)}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d={playing?'M3 2h3v12H3zM10 2h3v12h-3z':'M3 1l11 7-11 7z'}/></svg>
        </button>
        <button aria-label="Previous slide" onClick={()=>go(index-1)}>←</button>
        <button aria-label="Next slide" onClick={()=>go(index+1)}>→</button>
      </div>
    </div>
  </section>
}
