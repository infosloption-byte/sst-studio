'use client';

import Image from 'next/image';
import { useId, useRef, useState } from 'react';

type Option = {
  value: string;
  label: string;
  image?: string;
  count?: number;
};

type Props = {
  label: string;
  title: string;
  value: string;
  options: Option[];
  onSelect: (value: string) => void;
  visual?: boolean;
};

export function Chevron({direction='down'}:{direction?:'down'|'left'|'right'}) {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={direction==='left'?'m15 18-6-6 6-6':direction==='right'?'m9 6 6 6-6 6':'m6 9 6 6 6-6'}/>
  </svg>;
}

export function CategoryPicker({label,title,value,options,onSelect,visual=false}:Props) {
  const id=useId();
  const dialog=useRef<HTMLDialogElement>(null);
  const [open,setOpen]=useState(false);
  const selected=options.find(option=>option.value===value)??options[0];

  function close() {
    dialog.current?.close();
    setOpen(false);
  }

  function choose(next:string) {
    onSelect(next);
    close();
  }

  return <>
    <button className="category-trigger" type="button" aria-haspopup="dialog" aria-controls={id} aria-expanded={open}
      onClick={()=>{dialog.current?.showModal();setOpen(true);}}>
      {visual&&selected.image
        ? <span className="category-thumb"><Image src={selected.image} alt="" fill sizes="42px"/></span>
        : <span className="category-filter-icon"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
            <path d="M3 6h11m4 0h3M3 12h4m4 0h10M3 18h11m4 0h3M14 3v6M7 9v6m7 0v6"/>
          </svg></span>}
      <span className="category-trigger-copy"><span>{label}</span><strong>{selected.label}</strong></span>
      <Chevron/>
    </button>
    <dialog id={id} ref={dialog} className={'category-dialog '+(visual?'category-dialog-visual':'category-dialog-filter')} aria-labelledby={id+'-title'}
      onClose={()=>setOpen(false)} onCancel={()=>setOpen(false)} onClick={event=>{if(event.target===event.currentTarget)close();}}>
      <div className="category-panel">
        <div className="category-panel-head">
          <h2 id={id+'-title'}>{title}<span>.</span></h2>
          <button type="button" className="category-close" aria-label="Close category selector" onClick={close}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>
          </button>
        </div>
        <div className={'category-choices '+(visual?'category-choices-visual':'category-choices-filter')}>
          {options.map(option=><button key={option.value} type="button" aria-pressed={option.value===value} className="category-choice" onClick={()=>choose(option.value)}>
            {option.image
              ? <span className="category-art"><Image src={option.image} alt="" fill sizes="(max-width: 360px) 37px, (max-width: 540px) 48px, 64px"/></span>
              : visual&&<span className="category-art category-art-all" aria-hidden="true"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="7" height="7" rx=".8"/><rect x="14" y="3" width="7" height="7" rx=".8"/><rect x="3" y="14" width="7" height="7" rx=".8"/><rect x="14" y="14" width="7" height="7" rx=".8"/></svg></span>}
            <span className="category-choice-copy">
              <span className="category-choice-label">{option.label}</span>
              {typeof option.count==='number'&&visual&&<span className="category-count">{option.count} {option.count===1?'work':'works'}</span>}
            </span>
            {typeof option.count==='number'&&!visual&&<span className="category-count">{option.count}</span>}
            <span className="category-check" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 4 4L19 6"/></svg></span>
          </button>)}
        </div>
      </div>
    </dialog>
  </>;
}
