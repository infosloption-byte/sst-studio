'use client';
import Image from 'next/image';
import {useEffect,useRef,useState} from 'react';

const slides=[
  {src:'/work/studio-interior.webp',branch:'Hikkaduwa',alt:'Tattoo beds and wall art inside the Hikkaduwa studio'},
  {src:'/studio/hikkaduwa-entrance.webp',branch:'Hikkaduwa',alt:'Street entrance of the Hikkaduwa tattoo and piercing studio',position:'50% 25%'},
  {src:'/studio/kadawatha-studio-hd.webp',branch:'Kadawatha',alt:'Tattoo bed and seating inside the Kadawatha studio'},
  {src:'/studio/kadawatha-lounge-hd.webp',branch:'Kadawatha',alt:'Lounge area of the Kadawatha studio'},
  {src:'/studio/kadawatha-building-hd.webp',branch:'Kadawatha',alt:'Southern Star Tattoo sign on the Kadawatha studio building',position:'50% 30%'},
];

export function StudioSlider(){
  const [index,setIndex]=useState(0);
  const [playing,setPlaying]=useState(true);
  const [held,setHeld]=useState(false);
  const touch=useRef<number|null>(null);
  const go=(next:number)=>setIndex((next+slides.length)%slides.length);

  useEffect(()=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)setPlaying(false)},[]);
  useEffect(()=>{
    if(!playing||held)return;
    const timer=window.setTimeout(()=>setIndex(i=>(i+1)%slides.length),5000);
    return ()=>window.clearTimeout(timer);
  },[index,playing,held]);

  return <div className="studio-culture-image studio-slider" role="region" aria-roledescription="carousel" aria-label="Studio photos"
    onMouseEnter={()=>setHeld(true)} onMouseLeave={()=>setHeld(false)} onFocus={()=>setHeld(true)} onBlur={()=>setHeld(false)}
    onTouchStart={e=>{touch.current=e.touches[0].clientX}}
    onTouchEnd={e=>{if(touch.current===null)return;const moved=e.changedTouches[0].clientX-touch.current;touch.current=null;if(Math.abs(moved)>45)go(index+(moved<0?1:-1))}}>
    {slides.map((slide,i)=><div className={i===index?'studio-slide is-active':'studio-slide'} key={slide.src} aria-hidden={i!==index}>
      <Image src={slide.src} alt={slide.alt} fill sizes="(max-width: 980px) 100vw, 56vw" style={{objectPosition:slide.position}}/>
    </div>)}
    <p className="studio-slider-branch">{slides[index].branch} studio</p>
    <div className="studio-slider-controls">
      <div className="studio-slider-dots">{slides.map((slide,i)=><button type="button" key={slide.src} aria-label={`Show photo ${i+1}: ${slide.branch}`} aria-current={i===index} onClick={()=>go(i)}/>)}</div>
      <button type="button" aria-label={playing?'Pause slideshow':'Play slideshow'} onClick={()=>{setPlaying(!playing);setHeld(false)}}>{playing?'❚❚':'▶'}</button>
      <button type="button" aria-label="Previous photo" onClick={()=>go(index-1)}>←</button>
      <button type="button" aria-label="Next photo" onClick={()=>go(index+1)}>→</button>
    </div>
  </div>
}
