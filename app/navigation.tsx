'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { socialLinks, threads } from './studio';
import { CartButton } from './shop/cart';
const links = [['Home','/'],['Our work','/work'],['Tattoo','/tattoo'],['Piercing','/piercing'],['Artists','/artists'],['The studio','/studio'],['Shop','/shop'],['Aftercare','/aftercare'],['Journal','/journal'],['Reviews','/reviews'],['Contact & booking','/booking']];
const newTab=(href:string)=>href==='/shop'?{target:'_blank',rel:'noopener'}:{};
export function Navigation(){
  const path=usePathname(); const [open,setOpen]=useState(false); const dialog=useRef<HTMLDialogElement>(null);
  useEffect(()=>{ dialog.current?.close(); setOpen(false); },[path]);
  useEffect(()=>{if(!open)return; const old=document.body.style.overflow; document.body.style.overflow='hidden'; return()=>{document.body.style.overflow=old}},[open]);
  const active=(href:string)=>href==='/'?path==='/':path===href||path.startsWith(href+'/');
  return <header className="header"><div className="shell header-inner">
    <Link className="brand" href="/" aria-label="Southern Star Tattoo home"><Image src="/logo.webp" alt="" width={60} height={63}/><span>SOUTHERN STAR<br/><small>TATTOO STUDIO</small></span></Link>
    <nav className="desktop-nav" aria-label="Main navigation">{[['Work','/work'],['Tattoo','/tattoo'],['Piercing','/piercing'],['Studio','/studio'],['Reviews','/reviews'],['Shop','/shop']].map(([label,href])=><Link className={href==='/reviews'?'reviews-nav':undefined} key={href} href={href} {...newTab(href)} aria-current={active(href)?'page':undefined}>{label}</Link>)}</nav>
    <div className="nav-actions"><Link className="book-link" href="/booking">Book a session ↗</Link><CartButton/><button type="button" className="menu-button" aria-haspopup="dialog" aria-expanded={open} aria-controls="main-menu" onClick={()=>{dialog.current?.showModal();setOpen(true)}}>Menu <span aria-hidden="true">☰</span></button></div>
    </div><dialog ref={dialog} id="main-menu" className="menu-dialog" onClose={()=>setOpen(false)} aria-label="Website navigation">
      <div className="shell menu-content"><div className="menu-top"><Image src="/logo.webp" width={81} height={85} alt="Southern Star Tattoo"/><button type="button" className="menu-button" onClick={()=>dialog.current?.close()}>Close ×</button></div>
      <nav aria-label="All pages">{links.map(([label,href])=><Link key={href} href={href} {...newTab(href)} aria-current={active(href)?'page':undefined} onClick={()=>dialog.current?.close()}>{label}<span aria-hidden="true">↗</span></Link>)}</nav>
      <div className="menu-social"><p className="eyebrow">Follow Southern Star</p><div>{socialLinks.map(s=><a href={s.href} key={s.name}>{s.name}<span aria-hidden="true"> ↗</span></a>)}<a href={threads}>Threads<span aria-hidden="true"> ↗</span></a></div></div>
      <p className="eyebrow">Hikkaduwa / Kadawatha • Sri Lanka</p></div>
    </dialog></header>
}
