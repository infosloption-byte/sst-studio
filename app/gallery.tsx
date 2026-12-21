'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import type { Work } from './work';
import { instagram } from './studio';

export function Gallery({ work }: { work: Work[] }) {
  const [category, setCategory] = useState('All work');
  const [active, setActive] = useState<Work>();
  const dialog = useRef<HTMLDialogElement>(null);
  const categories = ['All work', ...new Set(work.map(item => item.category))];
  const filtered = work.filter(item => category === 'All work' || item.category === category);
  const index = filtered.findIndex(item => item.id === active?.id);

  function move(direction: number) {
    setActive(filtered[(index + direction + filtered.length) % filtered.length]);
  }

  if (!work.length) return <p className="gallery-intro">Browse the studio’s <a href={instagram}>latest work on Instagram</a>.</p>;

  return (
    <>
      {categories.length > 2 && <div className="filters" aria-label="Filter portfolio">
        {categories.map(item => (
          <button key={item} type="button" aria-pressed={item === category} onClick={() => setCategory(item)}>{item}</button>
        ))}
      </div>}
      <div className="gallery-grid">
        {filtered.map(item => (
          <button className="work-card" key={item.id} type="button" onClick={() => { setActive(item); dialog.current?.showModal(); }}>
            <span className="work-image"><Image src={item.src} alt={item.alt} fill sizes="(max-width: 550px) 90vw, (max-width: 820px) 45vw, 33vw" /></span>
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
          <div className="lightbox-image"><Image src={active.src} alt={active.alt} fill sizes="90vw" /></div>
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
