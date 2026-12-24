'use client';
import {useEffect,useState} from 'react';
import {BrandLoader} from './brand-loader';

/* Covers the first visit until the page has loaded. Short minimum so it never just flashes,
   short maximum so a slow photo or video never holds the site back. */
export function IntroLoader(){
  const [state,setState]=useState<'show'|'leaving'|'done'>('show');
  useEffect(()=>{
    const started=performance.now();
    let leave:number|undefined,remove:number|undefined,finished=false;
    const finish=()=>{
      if(finished)return;
      finished=true;
      leave=window.setTimeout(()=>{
        setState('leaving');
        remove=window.setTimeout(()=>setState('done'),450);
      },Math.max(0,700-started));
    };
    const limit=window.setTimeout(finish,2500);
    if(document.readyState==='complete')finish();else window.addEventListener('load',finish,{once:true});
    return ()=>{window.removeEventListener('load',finish);window.clearTimeout(limit);window.clearTimeout(leave);window.clearTimeout(remove)};
  },[]);
  if(state==='done')return null;
  return <>
    <BrandLoader className={state==='leaving'?'is-intro is-leaving':'is-intro'}/>
    <noscript><style>{'.brand-loader.is-intro{display:none}'}</style></noscript>
  </>
}
