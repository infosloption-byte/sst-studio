'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { styles } from '../styles-data';
import { work } from '../work';

export function StyleGuide(){
  const [selected,setSelected]=useState(styles[0]);
  useEffect(()=>{
    const sync=()=>setSelected(styles.find(s=>'#'+s.id===window.location.hash)??styles[0]);
    sync();
    window.addEventListener('hashchange',sync);
    return ()=>window.removeEventListener('hashchange',sync);
  },[]);
  const matches=work.filter(w=>w.category===selected.name||w.styles?.includes(selected.name));
  return <>
    <nav aria-label="Choose tattoo style" className="style-options">
      {styles.map(s=><a key={s.id} href={'#'+s.id} aria-current={s.id===selected.id?'true':undefined} onClick={()=>setSelected(s)}>{s.name}</a>)}
    </nav>
    <div className="study" key={selected.id}>
      <figure><div className="drawing"><Image src={'/'+selected.id+'.webp'} alt={selected.art} fill sizes="(max-width:760px) 94vw, 46vw" /></div>
        <figcaption>Style illustration · {selected.art}</figcaption>
      </figure>
      <div className="study-copy" aria-live="polite">
        <p className="eyebrow">{selected.signature}</p>
        <h2>{selected.name}<span>.</span></h2>
        <p>{selected.description}</p>
        <blockquote>{selected.prompt}</blockquote>
        <Link className="button" href={'/booking?style='+selected.id}>Discuss this style ↗</Link>
      </div>
    </div>
    <div className="section-head"><h2>{matches.length ? "On skin" : "Explore further"}<span>.</span></h2><Link href="/work" className="underlink">All work ↗</Link></div>
    {matches.length ? <div className="examples">{matches.map(item=><Link key={item.id} href={'/work/'+item.id}>
      <div><Image src={item.src} alt={item.alt} fill sizes="(max-width:650px) 94vw, 45vw"/></div>
      <strong>{item.title} ↗</strong>
    </Link>)}</div> : <div className="style-empty"><p>A finished example of {selected.name.toLowerCase()} is not featured in our gallery yet. Ask the studio about artists and design references for this style.</p><Link className="underlink" href={'/booking?style='+selected.id}>Discuss your idea ↗</Link></div>}
  </>;
}
