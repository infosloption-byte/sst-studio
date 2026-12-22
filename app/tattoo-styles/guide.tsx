'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { styles } from '../styles-data';
import { work } from '../work';
import { CategoryPicker, Chevron } from '../category-picker';
import { SectionHeading } from '../components';

const styleOptions=styles.map(style=>({value:style.id,label:style.name,image:'/'+style.id+'.webp'}));

export function StyleGuide(){
  const [selected,setSelected]=useState(styles[0]);
  useEffect(()=>{
    const sync=()=>setSelected(styles.find(s=>'#'+s.id===window.location.hash)??styles[0]);
    sync();
    window.addEventListener('hashchange',sync);
    return ()=>window.removeEventListener('hashchange',sync);
  },[]);
  const selectedIndex=styles.findIndex(style=>style.id===selected.id);
  function selectStyle(id:string) {
    const next=styles.find(style=>style.id===id);
    if(!next)return;
    setSelected(next);
    if(window.location.hash!=='#'+id)window.location.hash=id;
  }
  const matches=work.filter(w=>w.category===selected.name||w.styles?.includes(selected.name));
  return <>
    <div className="collection-toolbar style-toolbar">
      <CategoryPicker label="Tattoo style" title="Choose a style" value={selected.id} options={styleOptions} visual onSelect={selectStyle}/>
      <div className="collection-toolbar-end style-navigation">
        <span className="style-position" aria-live="polite">{selectedIndex+1} <span>/</span> {styles.length}</span>
        <div className="view-switch" role="group" aria-label="Browse tattoo styles">
          <button type="button" aria-label="Previous style" disabled={selectedIndex===0} onClick={()=>selectStyle(styles[selectedIndex-1].id)}><Chevron direction="left"/></button>
          <button type="button" aria-label="Next style" disabled={selectedIndex===styles.length-1} onClick={()=>selectStyle(styles[selectedIndex+1].id)}><Chevron direction="right"/></button>
        </div>
      </div>
    </div>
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
    <SectionHeading title={<>{matches.length ? "On skin" : "Explore further"}<span>.</span></>} description={matches.length?"See finished pieces that use this style. Each tattoo has its own composition and character.":"Explore other finished tattoo projects while you develop your idea."} href="/work" cta="View all work"/>
    {matches.length ? <div className="examples">{matches.map(item=><Link key={item.id} href={'/work/'+item.id}>
      <div><Image src={item.src} alt={item.alt} fill sizes="(max-width:650px) 94vw, 45vw"/></div>
      <strong>{item.title} ↗</strong>
    </Link>)}</div> : <div className="style-empty"><p>A finished example of {selected.name.toLowerCase()} is not featured in our gallery yet. Ask the studio about artists and design references for this style.</p><Link className="underlink" href={'/booking?style='+selected.id}>Discuss your idea ↗</Link></div>}
  </>;
}
