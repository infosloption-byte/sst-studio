'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import type {PortfolioMedia} from '../../portfolio-media';

export function DetailMedia({item}:{item:PortfolioMedia}){
  const dialog=useRef<HTMLDialogElement>(null);
  const [playing,setPlaying]=useState(false);
  const [thumbReady,setThumbReady]=useState(false);
  return <figure className="detail-media">
    {item.kind==='photo'?<>
      <button className="detail-stage detail-photo-stage" type="button" aria-label={'Enlarge '+item.title+' photo'} onClick={()=>dialog.current?.showModal()}>
        <Image src={item.src} alt={item.alt} fill sizes="(max-width:760px) 94vw, 60vw" preload/>
        <span className="detail-expand"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/></svg> Enlarge photo</span>
      </button>
      <dialog className="detail-photo-dialog" ref={dialog} aria-label={item.title+' full image'} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}>
        <div className="detail-photo-dialog-inner"><div className="lightbox-top"><strong>{item.title}</strong><button className="icon-button" type="button" aria-label="Close photo" onClick={()=>dialog.current?.close()}>×</button></div><div className="detail-photo-full"><Image src={item.src} alt={item.alt} fill sizes="94vw"/></div></div>
      </dialog>
    </>:<div className="detail-stage detail-video-stage">
      {playing?<><iframe src={'https://www.youtube-nocookie.com/embed/'+item.youtubeId+'?autoplay=1&playsinline=1&rel=0'} title={item.title+' — Southern Star Tattoo'} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/><button type="button" className="detail-video-close icon-button" onClick={()=>setPlaying(false)}>Close video ×</button></>:<button className="detail-play-button" type="button" onClick={()=>setPlaying(true)} aria-label={'Play '+item.title}>
        <span className="detail-video-placeholder"><Image src="/logo.webp" alt="" width={124} height={130}/></span>
        <Image src={item.src} alt={item.alt} fill sizes="(max-width:760px) 94vw, 60vw" className={thumbReady?'ready':''} onLoad={()=>setThumbReady(true)} onError={()=>setThumbReady(false)} ref={el=>{if(el&&el.complete&&el.naturalWidth>0)setThumbReady(true)}}/>
        <span className="detail-play-label"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m9 5 12 7-12 7z"/></svg> Play studio video</span>
      </button>}
    </div>}
    <figcaption className="detail-media-caption"><span>{item.kind==='video'?'Studio video':'Tattoo photograph'}</span><a href={item.source.href} target="_blank" rel="noopener noreferrer">{item.kind==='video'?'Watch on YouTube':'Photo source · '+item.source.name} ↗</a></figcaption>
  </figure>
}
