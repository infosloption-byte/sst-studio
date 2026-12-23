'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { hero, work } from './work';
import { googleReviewsUrl, reviewDate, type ReviewCollection } from './review-data';

const slides = [
  { image: hero, label: 'Tattoo & piercing studio · Sri Lanka', lines: ['Southern','Star Tattoo'], description:'Your ideas, our craft. Explore custom tattoo art and professional piercing at our studios in Hikkaduwa and Kadawatha.', href:'/booking', action:'Book a session' },
  { image: { src:'/work/studio-interior.webp', alt:'Inside the Southern Star Tattoo studio' }, label: 'Google reviews · Hikkaduwa', lines: ['Loved by','clients'], description:'', href:googleReviewsUrl, action:'Read on Google', reviews:true },
  { image: work[2], label: 'Lettering · Lotus & lettering', lines: ['Petals','in ink'], description:'A shaded lotus composition with delicate decorative lettering. Explore how natural forms and personal symbols come together.', href:'/work/lotus', action:'View the lotus' },
  { image: work[1], label: 'Black & grey · Lion & eagle', lines: ['Wild','in detail'], description:'Layered black and grey shading captures depth, texture and the character of two powerful wildlife subjects.', href:'/work/lion-and-eagle', action:'View the piece' },
  { image: work[3], label: 'Black & grey · Swordfish', lines: ['Ocean','lines'], description:'Dynamic fins and detailed linework give this swordfish design its movement. Discover the finished piece.', href:'/work/swordfish', action:'View the swordfish' },
];

export function Cover({reviews:data}:{reviews:ReviewCollection}){
  const [index,setIndex]=useState(0);
  const [playing,setPlaying]=useState(false);
  const [hidden,setHidden]=useState(false);
  const [review,setReview]=useState(0);
  const touch=useRef(0);
  const slide=slides[index];
  const reviews=data.reviews.filter(r=>r.text).slice(0,6);
  const showReviews='reviews' in slide;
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
    // The review slide stays longer so two reviews can be read.
    const id=setTimeout(()=>setIndex(i=>(i+1)%slides.length),showReviews?12000:6500);
    return ()=>clearTimeout(id);
  },[playing,index,hidden,showReviews]);
  useEffect(()=>{
    if(!playing || hidden || !showReviews || reviews.length<2)return;
    const id=setInterval(()=>setReview(i=>(i+1)%reviews.length),6000);
    return ()=>clearInterval(id);
  },[playing,hidden,showReviews,reviews.length]);
  function goReview(n:number){setPlaying(false);setReview((n+reviews.length)%reviews.length)}
  function go(n:number){setPlaying(false);setIndex((n+slides.length)%slides.length)}
  return <section className="cover" aria-label="Studio highlights" aria-roledescription="carousel"
    onKeyDown={e=>{if(e.key==='ArrowRight')go(index+1);if(e.key==='ArrowLeft')go(index-1)}}
    onTouchStart={e=>touch.current=e.touches[0].clientX}
    onTouchEnd={e=>{const delta=touch.current-e.changedTouches[0].clientX;if(Math.abs(delta)>55)go(index+Math.sign(delta))}}>
    <div className="cover-art">{slides.map(({image},i)=>
      <Image key={image.src} src={image.src} alt={image.alt} aria-hidden={i!==index} className={i===index?'show':''} fill preload={i===0} sizes="(max-width:760px) 100vw,76vw"/>
    )}</div>
    <div className="shell cover-copy" aria-live={playing?'off':'polite'}>
      <div key={index} className="slide-title" role="group" aria-roledescription="slide" aria-label={`Slide ${index+1} of ${slides.length}`}><p className="eyebrow">{slide.label}</p>
        {showReviews&&<div className="cover-title-rating">
          <strong>{data.rating.toFixed(1)}</strong>
          <span className="review-stars" role="img" aria-label={data.rating.toFixed(1)+' out of 5 stars'}>{Array.from({length:5},(_,i)=><span aria-hidden="true" className={data.rating>=i+1?'filled':''} key={i}>★</span>)}</span>
        </div>}
        <h1>{slide.lines[0]}<br/>{slide.lines[1]}<span>.</span></h1>
      </div>
      {showReviews?<div className="cover-description cover-reviews">
        <p className="cover-review-count">{data.total.toLocaleString('en-US')} Google reviews</p>
        <div className="cover-review-track">{reviews.map((r,i)=><figure key={r.id} className={i===review?'show':''} aria-hidden={i!==review}>
          <p>{r.text}</p>
          <figcaption><strong>{r.author}</strong><span>{reviewDate(r.date)}{r.summary?' · Review summary':''}</span></figcaption>
        </figure>)}</div>
        <div className="cover-review-nav" onFocus={()=>setPlaying(false)}>
          <button type="button" aria-label="Previous review" onClick={()=>goReview(review-1)}>←</button>
          <span>{review+1} / {reviews.length}</span>
          <button type="button" aria-label="Next review" onClick={()=>goReview(review+1)}>→</button>
          <a className="underlink" href={slide.href}>{slide.action} ↗</a>
        </div>
      </div>:<div className="cover-description"><p>{slide.description}</p><div className="actions" onFocus={()=>setPlaying(false)}>
        <Link className="button" href={slide.href}>{slide.action} ↗</Link>
        <a className="underlink" href="#selected">Explore the work ↓</a>
      </div></div>}
    </div>
    <div className="shell deck">
      <div className="steps" role="group" aria-label="Choose a studio highlight">{slides.map((s,i)=><button type="button" key={s.label} aria-current={i===index} aria-label={'Show '+s.label} onClick={()=>go(i)}><i/></button>)}</div>
      <div className="switches">
        <button type="button" aria-label={playing?'Pause slideshow':'Play slideshow'} onClick={()=>setPlaying(!playing)}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d={playing?'M3 2h3v12H3zM10 2h3v12h-3z':'M3 1l11 7-11 7z'}/></svg>
        </button>
        <button type="button" aria-label="Previous slide" onClick={()=>go(index-1)}>←</button>
        <button type="button" aria-label="Next slide" onClick={()=>go(index+1)}>→</button>
      </div>
    </div>
  </section>
}
