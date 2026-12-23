'use client';

import Image from 'next/image';
import { useEffect, useId, useRef, useState } from 'react';

export type StyleOption = {value:string;label:string;image?:string;count?:number};
type Props={label:string;title:string;values:string[];options:StyleOption[];onChange:(values:string[])=>void;noun?:string};

export function Chevron({direction='down'}:{direction?:'down'|'left'|'right'}) {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={direction==='left'?'m15 18-6-6 6-6':direction==='right'?'m9 6 6 6-6 6':'m6 9 6 6 6-6'}/></svg>;
}

function AllIcon(){return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx=".8"/><rect x="14" y="3" width="7" height="7" rx=".8"/><rect x="3" y="14" width="7" height="7" rx=".8"/><rect x="14" y="14" width="7" height="7" rx=".8"/></svg>}
function Choice({option,selected,onClick}:{option:StyleOption;selected:boolean;onClick:()=>void}){
  return <button type="button" className="category-choice" aria-pressed={selected} onClick={onClick}>
    <span className={'category-art'+(option.image?'':' category-art-all')}>{option.image?<Image src={option.image} alt="" fill sizes="64px"/>:<AllIcon/>}</span>
    <span className="category-choice-copy"><span className="category-choice-label">{option.label}</span>{option.count!==undefined&&<span className="category-count">{option.count} {option.count===1?'item':'items'}</span>}</span>
    <span className="category-check" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 4 4L19 6"/></svg></span>
  </button>;
}

export function CategoryPicker({label,title,values,options,onChange,noun='style'}:Props){
  const id=useId(),dialog=useRef<HTMLDialogElement>(null),rail=useRef<HTMLDivElement>(null);
  const [open,setOpen]=useState(false),[edges,setEdges]=useState({left:false,right:true});
  const selected=options.find(o=>o.value===values[0])??options[0];
  const summary=values.length>1?values.length+' '+noun+'s selected':selected.label;
  function close(){dialog.current?.close();setOpen(false)}
  function choose(value:string){
    if(value==='all'){onChange([]);return}
    onChange(values.includes(value)?values.filter(v=>v!==value):[...values,value]);
  }
  function active(value:string){return value==='all'?values.length===0:values.includes(value)}
  function updateEdges(){const el=rail.current;if(el)setEdges({left:el.scrollLeft>2,right:el.scrollLeft<el.scrollWidth-el.clientWidth-2})}
  function scroll(direction:number){const el=rail.current;if(el)el.scrollBy({left:direction*Math.max(160,el.clientWidth*.8),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
  useEffect(()=>{
    const el=rail.current;if(!el)return;
    const resize=new ResizeObserver(updateEdges);resize.observe(el);
    const m=matchMedia('(min-width:761px)');
    const change=()=>{if(m.matches)dialog.current?.close();updateEdges()};
    m.addEventListener('change',change);updateEdges();
    return()=>{resize.disconnect();m.removeEventListener('change',change)};
  },[]);
  return <>
    <div className="category-rail-wrap" aria-label={label}>
      <button type="button" className="rail-step" aria-label={'Scroll '+noun+'s left'} disabled={!edges.left} onClick={()=>scroll(-1)}><Chevron direction="left"/></button>
      <div className="category-rail category-choices-visual" ref={rail} onScroll={updateEdges} role="group" aria-label={'Select one or more '+noun+'s'}>
        {options.map(o=><Choice option={o} key={o.value} selected={active(o.value)} onClick={()=>choose(o.value)}/>)}
      </div>
      <button type="button" className="rail-step" aria-label={'Scroll '+noun+'s right'} disabled={!edges.right} onClick={()=>scroll(1)}><Chevron direction="right"/></button>
    </div>
    <button className="category-trigger" type="button" aria-haspopup="dialog" aria-controls={id} aria-expanded={open} onClick={()=>{dialog.current?.showModal();setOpen(true)}}>
      {values.length===1&&selected.image?<span className="category-thumb"><Image src={selected.image} alt="" fill sizes="42px"/></span>:<span className="category-filter-icon"><AllIcon/></span>}
      <span className="category-trigger-copy"><span>{label}</span><strong>{summary}</strong></span><Chevron/>
    </button>
    <dialog id={id} ref={dialog} className="category-dialog category-dialog-visual" aria-labelledby={id+'-title'} onClose={()=>setOpen(false)} onCancel={()=>setOpen(false)} onClick={e=>{if(e.target===e.currentTarget)close()}}>
      <div className="category-panel">
        <div className="category-panel-head"><div><h2 id={id+'-title'}>{title}<span>.</span></h2><p className="category-help">Select as many {noun}s as you like.</p></div><button type="button" className="category-close" aria-label="Close category selector" onClick={close}>×</button></div>
        <div className="category-choices category-choices-visual">{options.map(o=><Choice option={o} key={o.value} selected={active(o.value)} onClick={()=>choose(o.value)}/>)}</div>
        <div className="category-dialog-actions"><span aria-live="polite">{values.length?values.length+' selected':'All '+noun+'s'}</span><button className="underlink filter-reset" type="button" onClick={()=>onChange([])}>Clear</button><button className="button" type="button" onClick={close}>Show results</button></div>
      </div>
    </dialog>
  </>;
}
