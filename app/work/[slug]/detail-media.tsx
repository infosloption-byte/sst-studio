'use client';

import {Viewer} from '../../viewer';
import Image from 'next/image';
import { useState } from 'react';
import type {PortfolioMedia} from '../../portfolio-media';

export function DetailMedia({item}:{item:PortfolioMedia}){
  const [playing,setPlaying]=useState(false);
  const [thumbReady,setThumbReady]=useState(false);
  return <figure className="detail-media">
    {item.kind==='photo'?<>
      <button className="detail-stage detail-photo-stage" type="button" aria-label={'Enlarge '+item.title+' photo'} onClick={()=>setPlaying(true)}>
        <Image src={item.src} alt={item.alt} fill sizes="(max-width:760px) 94vw, 60vw" preload/>
        <span className="detail-expand"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/></svg> Enlarge photo</span>
      </button>
    </>:<div className="detail-stage detail-video-stage">
      <button className="detail-play-button" type="button" onClick={()=>setPlaying(true)} aria-label={'Play '+item.title}>
        <span className="detail-video-placeholder"><Image src="/logo.webp" alt="" width={124} height={130}/></span>
        <Image src={item.src} alt={item.alt} fill sizes="(max-width:760px) 94vw, 60vw" className={thumbReady?'ready':''} onLoad={()=>setThumbReady(true)} onError={()=>setThumbReady(false)} ref={el=>{if(el&&el.complete&&el.naturalWidth>0)setThumbReady(true)}}/>
        <span className="detail-play-label"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m9 5 12 7-12 7z"/></svg> Play studio video</span>
      </button>
    </div>}
    {playing&&<Viewer items={[item]} start={0} projects={false} onClose={()=>setPlaying(false)}/>}
    <figcaption className="detail-media-caption"><span>{item.kind==='video'?'Studio video':'Tattoo photograph'}</span><a href={item.source.href} target="_blank" rel="noopener noreferrer">{item.kind==='video'?'Watch on YouTube':'Photo source · '+item.source.name} ↗</a></figcaption>
  </figure>
}
