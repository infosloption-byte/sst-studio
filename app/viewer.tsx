'use client';

import Image from 'next/image';
import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';
import type {PortfolioMedia} from './portfolio-media';
import './viewer.css';

type Extra={id:string;title:string;src:string;alt:string;kind:'note'|'movie'|'photo';movie?:string;copy?:string;href:string;action:string};
export type Slide=PortfolioMedia|Extra;
const paths={
  close:'M5 5l14 14M19 5L5 19',prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',
  pause:'M8 5v14M16 5v14',play:'M6 4l13 8-13 8Z',
  sound:'M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8M19 5q7 7 0 14',
  muted:'M3 9h4l5-5v16l-5-5H3ZM16 9l6 6m0-6-6 6',
  heart:'M12 21 3.5 12.3C-2 5 7 0 12 6c5-6 14-1 8.5 6.3Z',
  share:'M3 10 21 3l-6 18-4-8-8-3Zm8 3L21 3',
  project:'M7 17 17 7M7 7h10v10',
  zoom:'M16 16l6 6M7 10h6M10 7v6M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
  fit:'M16 16l6 6M7 10h6M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0'
};
function Icon({name,fill=false}:{name:keyof typeof paths;fill?:boolean}){
  return <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true" stroke="currentColor" fill={fill?'currentColor':'none'} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>
}

type Player={playVideo():void;pauseVideo():void;mute():void;unMute():void;isMuted():boolean;getDuration():number;getCurrentTime():number;destroy():void};
type API={Player:new(frame:HTMLIFrameElement,options:{events:Record<string,(e:{target:Player;data:number})=>void>})=>Player};
function youtube(){
  return (window as Window & {YT?:API}).YT;
}

type Props={items:Slide[];start:number;stories?:boolean;projects?:boolean;onClose:()=>void};
export function Viewer({items,start,stories=false,projects=true,onClose}:Props){
  const dialog=useRef<HTMLDialogElement>(null);
  const [index,setIndex]=useState(start);
  const [muted,setMuted]=useState(true);
  const [liked,setLiked]=useState<string[]>([]);
  const [hidden,setHidden]=useState(false);
  const [sharing,setSharing]=useState(false);
  const item=items[index];
  const noun=stories?'story':'media';
  useEffect(()=>{
    const el=dialog.current!;
    const previous=document.activeElement;
    const before=document.documentElement.style.overflow;
    document.documentElement.style.overflow='hidden';
    el.showModal();
    try{
      const saved=JSON.parse(localStorage.getItem('sst:likes')||'[]');
      if(Array.isArray(saved))setLiked(saved);
    }catch{}
    const visibility=()=>setHidden(document.hidden);
    document.addEventListener('visibilitychange',visibility);
    return ()=>{
      document.removeEventListener('visibilitychange',visibility);
      document.documentElement.style.overflow=before;
      el.close();
      if(previous instanceof HTMLElement)previous.focus({preventScroll:true});
    };
  },[]);
  function move(delta:number,auto=false){
    if(auto && index===items.length-1){onClose();return}
    if(items.length>1)setIndex((index+delta+items.length)%items.length);
  }
  const loved=liked.includes(item.id);
  function like(){
    const next=loved?liked.filter(id=>id!==item.id):[...liked,item.id];
    setLiked(next);
    try{localStorage.setItem('sst:likes',JSON.stringify(next))}catch{}
  }
  return <dialog className="sst-viewer" ref={dialog} aria-label={stories?'Studio stories':'Portfolio media'}
    onCancel={e=>{e.preventDefault();onClose()}}>
    <SlideView key={item.id} {...{item,index,stories,projects,muted,setMuted,move,onClose,loved,like,noun,setSharing}}
      count={items.length} suspended={hidden||sharing}/>
  </dialog>
}

type SlideProps={
  item:Slide;index:number;count:number;stories:boolean;projects:boolean;muted:boolean;
  setMuted:(b:boolean)=>void;move:(delta:number,auto?:boolean)=>void;onClose:()=>void;
  loved:boolean;like:()=>void;noun:string;suspended:boolean;setSharing:(b:boolean)=>void;
};
function SlideView({item,index,count,stories,projects,muted,setMuted,move,onClose,loved,like,noun,suspended,setSharing}:SlideProps){
  const [paused,pause]=useState(false),[held,hold]=useState(false),[zoom,setZoom]=useState(false);
  const [notice,message]=useState(''),[fallback,setFallback]=useState(false);
  const [failed,fail]=useState(false),[loaded,ready]=useState(!item.src);
  const bar=useRef<HTMLElement>(null), movie=useRef<HTMLVideoElement>(null),frame=useRef<HTMLIFrameElement>(null);
  const player=useRef<Player|null>(null);
  const photo=useRef<HTMLDivElement>(null),slide=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const el=photo.current;
    if(el){el.scrollLeft=(el.scrollWidth-el.clientWidth)/2;el.scrollTop=(el.scrollHeight-el.clientHeight)/2}
  },[zoom]);
  const gesture=useRef<{x:number;y:number;time:number}|null>(null);
  const video=item.kind==='video'||item.kind==='movie';
  const stopped=paused||held||zoom||suspended||fallback;
  const href='href' in item?item.href:'/work/'+item.id;
  const action='action' in item?item.action:'View project';
  const autoNext=()=>{if(stories)move(1,true)};
  const current=useRef({stopped,muted,autoNext});
  useEffect(()=>{current.current={stopped,muted,autoNext}});
  function progress(fraction:number){
    if(bar.current && Number.isFinite(fraction))bar.current.style.transform='scaleX('+Math.min(fraction,1)+')';
  }
  const elapsed=useRef(0);
  useEffect(()=>{
    if(video||!stories||stopped||!loaded||failed)return;
    const start=performance.now()-elapsed.current;
    const timer=window.setInterval(()=>{
      elapsed.current=performance.now()-start;
      progress(elapsed.current/6000);
      if(elapsed.current>=6000){clearInterval(timer);current.current.autoNext()}
    },40);
    return ()=>clearInterval(timer);
  },[video,stories,stopped,loaded,failed]);
  useEffect(()=>{
    if(!frame.current)return;
    if(!youtube()?.Player&&!document.getElementById('sst-youtube')){
      const script=document.createElement('script');
      script.id='sst-youtube';script.src='https://www.youtube.com/iframe_api';
      document.head.appendChild(script);
    }
    let alive=true,instance:Player|undefined;
    const poll=window.setInterval(()=>{
      const api=youtube();
      if(!api?.Player||!frame.current)return;
      clearInterval(poll);
      instance=new api.Player(frame.current,{events:{
        onReady:({target})=>{
          if(!alive)return;
          player.current=target;
          if(current.current.muted)target.mute();else target.unMute();
          if(!current.current.stopped)target.playVideo();
        },
        onStateChange:({data,target})=>{
          if(!alive)return;
          if(data===0){pause(true);current.current.autoNext()}
          if(data===1){if(document.hidden)target.pauseVideo();else pause(false)}
          if(data===2&&!current.current.stopped)pause(true);
        },
        onError:()=>{if(alive)fail(true)},
        onAutoplayBlocked:()=>{if(alive)pause(true)}
      }});
    },100);
    const sync=window.setInterval(()=>{
      const p=player.current;
      if(!p)return;
      progress(p.getCurrentTime()/p.getDuration());
      if(p.isMuted()!==current.current.muted)setMuted(p.isMuted());
    },250);
    const timeout=setTimeout(()=>{if(!player.current){pause(true);message('Use the player controls or open YouTube.')}},10000);
    return ()=>{alive=false;clearInterval(sync);clearInterval(poll);clearTimeout(timeout);player.current=null;instance?.destroy()};
  },[setMuted]);
  useEffect(()=>{
    const p=player.current,v=movie.current;
    if(p){if(stopped)p.pauseVideo();else p.playVideo()}
    if(v){if(stopped)v.pause();else v.play().catch(()=>{if(!current.current.stopped)pause(true)})}
  },[stopped]);
  useEffect(()=>{
    const p=player.current;
    if(p){if(muted)p.mute();else p.unMute()}
  },[muted]);
  useEffect(()=>{
    function keys(e:KeyboardEvent){
      if(e.target instanceof HTMLInputElement)return;
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}
      if(e.key===' '&&!(e.target instanceof HTMLButtonElement)&&(stories||video)){e.preventDefault();pause(!paused)}
    }
    window.addEventListener('keydown',keys);
    return ()=>window.removeEventListener('keydown',keys);
  });
  async function share(){
    const url=new URL(href,location.origin).href;
    setSharing(true);
    try{
      if(navigator.share)await navigator.share({title:item.title,url});
      else {await navigator.clipboard.writeText(url);message('Link copied')}
    }catch(e){if(!(e instanceof DOMException && e.name==='AbortError'))setFallback(true)}
    finally{setSharing(false)}
  }
  return <div className="sst-slide" ref={slide} onTouchStart={e=>{
    if(e.touches.length>1){gesture.current=null;hold(false);return}
    if(zoom||(e.target as Element).closest('button,a,input,video'))return;
    const t=e.touches[0];gesture.current={x:t.clientX,y:t.clientY,time:Date.now()};hold(true);
  }} onTouchCancel={()=>{gesture.current=null;hold(false)}} onTouchEnd={e=>{
    const g=gesture.current;gesture.current=null;hold(false);if(!g)return;
    const t=e.changedTouches[0],dx=t.clientX-g.x,dy=t.clientY-g.y;
    if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy))move(-Math.sign(dx));
    else if(dy>100&&Math.abs(dx)<60)onClose();
    else if(stories&&!video&&Math.abs(dx)<10&&Math.abs(dy)<10&&Date.now()-g.time<300){
      const fraction=g.x/window.innerWidth;
      if(fraction<.32||fraction>.68)move(fraction<.5?-1:1);
    }
  }}>
    <div className="sst-head">
      {stories&&<div className="sst-track">{Array.from({length:count},(_,i)=><span key={i}><i ref={i===index?bar:null} style={{transform:i<index?'scaleX(1)':'scaleX(0)'}}/></span>)}</div>}
      <div className="sst-tools">
        <div className="sst-name" aria-live="polite"><small>{String(index+1).padStart(2,'0')} / {count} · {video?'Video':stories?'Story':'Photo'}</small><strong>{item.title}</strong></div>
        {video&&<button aria-label={muted?'Unmute':'Mute'} onClick={()=>setMuted(!muted)}><Icon name={muted?'muted':'sound'}/></button>}
        {(video||stories)&&<button aria-label={paused||zoom?'Play':'Pause'} onClick={()=>{setZoom(false);pause(zoom?false:!paused)}}><Icon name={paused||zoom?'play':'pause'}/></button>}
        {item.kind==='photo'&&<button aria-label={zoom?'Fit photo':'Zoom photo'} onClick={()=>setZoom(!zoom)}><Icon name={zoom?'fit':'zoom'}/></button>}
        <button aria-label={'Close '+noun} onClick={onClose}><Icon name="close"/></button>
      </div>
    </div>
    <div className="sst-stage" onClick={e=>{if(e.target===e.currentTarget)onClose()}}>
      {failed?<p>Media unavailable. {item.kind==='video'&&<a href={item.source.href} target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>}</p>
      :item.kind==='video'?<iframe ref={frame} title={item.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" src={'https://www.youtube-nocookie.com/embed/'+item.youtubeId+'?enablejsapi=1&playsinline=1&rel=0&origin='+encodeURIComponent(location.origin)}/>
      :item.kind==='movie'?<video playsInline controls muted={muted} poster={item.src} ref={movie} src={item.movie}
        onTimeUpdate={e=>progress(e.currentTarget.currentTime/e.currentTarget.duration)}
        onVolumeChange={e=>setMuted(e.currentTarget.muted)} onPlay={()=>pause(false)}
        onPause={e=>{if(!current.current.stopped&&!e.currentTarget.ended)pause(true)}}
        onEnded={()=>{pause(true);autoNext()}} onError={()=>fail(true)}/>
      :item.kind==='note'?<div className="sst-note">{item.src&&<Image src={item.src} width={180} height={180} alt={item.alt} onLoad={()=>ready(true)} onError={()=>ready(true)}/>}<p>{item.copy}</p></div>
      :<div ref={photo} className={'sst-photo'+(zoom?' zoomed':'')} onDoubleClick={()=>setZoom(!zoom)}
        onMouseDown={()=>hold(true)} onMouseUp={()=>hold(false)} onMouseLeave={()=>hold(false)}>
        <div><Image fill sizes="100vw" src={item.src} alt={item.alt} draggable={false} unoptimized onLoad={e=>{ready(true);const img=e.currentTarget;if(img.naturalWidth&&img.naturalHeight)slide.current?.style.setProperty('--media-ratio',String(img.naturalWidth/img.naturalHeight))}} onError={()=>fail(true)}/></div>
      </div>}
    </div>
    {count>1&&<>{([-1,1]).map(d=><button key={d} className={'sst-arrow '+(d<0?'left':'right')} aria-label={(d<0?'Previous ':'Next ')+noun} onClick={()=>move(d)}><Icon name={d<0?'prev':'next'}/></button>)}</>}
    <div className="sst-foot">
      {notice&&<div role="status">{notice}</div>}
      {fallback&&<div className="sst-copy"><input aria-label="Copy link" readOnly onFocus={e=>e.target.select()} value={new URL(href,location.origin).href}/><button aria-label="Dismiss link" onClick={()=>setFallback(false)}><Icon name="close"/></button></div>}
      <div className="sst-tools">
        {'source' in item&&<a className="sst-credit" target="_blank" rel="noopener noreferrer" href={item.source.href}>{video?'Watch on YouTube':'Photo · '+item.source.name} ↗</a>}
        {projects&&<Link className="sst-project" href={href} onClick={onClose} aria-label={action} title={action}><Icon name="project"/></Link>}
        <button aria-label={'Like this '+noun} aria-pressed={loved} onClick={like}><Icon name="heart" fill={loved}/></button>
        <button aria-label={'Share '+noun} onClick={share}><Icon name="share"/></button>
      </div>
    </div>
  </div>
}
