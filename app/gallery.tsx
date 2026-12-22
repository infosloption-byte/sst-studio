'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import type { Work } from './work';
import { instagram } from './studio';
import { styles } from './styles-data';
import { CategoryPicker } from './category-picker';

export function Gallery({ work }: { work: Work[] }) {
  const [category, setCategory] = useState('All work');
  const [active, setActive] = useState<Work>();
  const [list,setList]=useState(false);
  const touch=useRef(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const matchesCategory = (item:Work, name:string) => name==='All work'||item.category===name||item.styles?.includes(name);
  const categories = [
    {value:'All work',label:'All work',count:work.length},
    ...styles.map(style=>({
      value:style.name,
      label:style.name,
      image:'/'+style.id+'.webp',
      count:work.filter(item=>matchesCategory(item,style.name)).length
    })).filter(option=>option.count>0)
  ];
  const filtered = work.filter(item => matchesCategory(item,category));
  const index = filtered.findIndex(item => item.id === active?.id);

  function move(direction: number) {
    setActive(filtered[(index + direction + filtered.length) % filtered.length]);
  }

  if (!work.length) return <p className="gallery-intro">Browse the studio’s <a href={instagram}>latest work on Instagram</a>.</p>;

  return (
    <>
      <div className="collection-toolbar work-toolbar">
        <CategoryPicker label="Filter by style" title="Filter portfolio" value={category} options={categories} visual onSelect={setCategory}/>
        <div className="collection-toolbar-end">
          <span className="portfolio-total" aria-live="polite">{filtered.length} {filtered.length===1?'work':'works'}</span>
          <div className="view-switch" role="group" aria-label="Portfolio view">
            <button type="button" aria-label="Grid view" aria-pressed={!list} onClick={()=>setList(false)}><svg width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M0 0h8v8H0zM10 0h8v8h-8zM0 10h8v8H0zM10 10h8v8h-8z"/></svg></button>
            <button type="button" aria-label="List view" aria-pressed={list} onClick={()=>setList(true)}><svg width="18" height="18" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M0 3h18M0 9h18M0 15h18"/></svg></button>
          </div>
        </div>
      </div>
      <div className={list?'archive rows':'archive mosaic'}>
        {filtered.map(item => (
          <button className={"work-card "+item.id} key={item.id} type="button" onClick={() => { setActive(item); dialog.current?.showModal(); }}>
            <span className="work-image"><Image src={item.src} alt={item.alt} fill sizes={list?"120px":"(max-width: 640px) 94vw, 50vw"} /></span>
            <span className="work-caption"><span><strong>{item.title}</strong><small>{item.category}</small></span><span className="work-arrow" aria-hidden="true">↗</span></span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="lightbox" aria-label="Portfolio image" onClose={() => setActive(undefined)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={event => {
          if (!active || filtered.length < 2) return;
          if (event.key === 'ArrowLeft') move(-1);
          if (event.key === 'ArrowRight') move(1);
        }}>
        {active && <div className="lightbox-inner">
          <div className="lightbox-top"><div><strong>{active.title}</strong><a className="photo-credit" href={active.source.href}>Photo source · {active.source.name}</a></div><button type="button" className="icon-button" aria-label="Close image" onClick={() => dialog.current?.close()}>×</button></div>
          <Link className="underlink" href={'/work/'+active.id} onClick={()=>dialog.current?.close()}>View project ↗</Link>
          <div className="lightbox-image" onTouchStart={e=>touch.current=e.touches[0].clientX} onTouchEnd={e=>{const dx=touch.current-e.changedTouches[0].clientX;if(Math.abs(dx)>50)move(Math.sign(dx))}}><Image src={active.src} alt={active.alt} fill sizes="90vw" /></div>
          {filtered.length > 1 && <div className="lightbox-nav">
            <button type="button" className="icon-button" aria-label="Previous image" onClick={() => move(-1)}>←</button>
            <span aria-live="polite">{index + 1} / {filtered.length}</span>
            <button type="button" className="icon-button" aria-label="Next image" onClick={() => move(1)}>→</button>
          </div>}
        </div>}
      </dialog>
    </>
  );
}
