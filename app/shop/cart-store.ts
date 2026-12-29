'use client';
import {useSyncExternalStore} from 'react';
import {products} from './products';

export type Line={id:string;option:string;quantity:number};
type State={lines:Line[];open:boolean};
const storageKey='sst-shop-order';
const empty:State={lines:[],open:false};
let state=empty,loaded=false;
const listeners=new Set<()=>void>();

function read():Line[]{
  try{
    const saved=JSON.parse(localStorage.getItem(storageKey)||'[]');
    if(Array.isArray(saved))return saved.filter(l=>products.some(p=>p.id===l?.id)&&l.quantity>0);
  }catch{}
  return [];
}
function update(next:State){
  if(next.lines!==state.lines){try{localStorage.setItem(storageKey,JSON.stringify(next.lines))}catch{}}
  state=next;listeners.forEach(fn=>fn());
}
function subscribe(listener:()=>void){
  listeners.add(listener);
  if(!loaded){loaded=true;state={...state,lines:read()};listener()}
  /* keeps the cart in step between tabs */
  const sync=(e:StorageEvent)=>{if(e.key===storageKey){state={...state,lines:read()};listener()}};
  window.addEventListener('storage',sync);
  return ()=>{listeners.delete(listener);window.removeEventListener('storage',sync)};
}

export function changeQuantity(id:string,option:string,by:number){
  const found=state.lines.find(l=>l.id===id&&l.option===option);
  const lines=!found?(by>0?[...state.lines,{id,option,quantity:Math.min(20,by)}]:state.lines)
    :state.lines.map(l=>l===found?{...l,quantity:Math.min(20,l.quantity+by)}:l).filter(l=>l.quantity>0);
  update({...state,lines});
}
export const clearCart=()=>update({...state,lines:[]});
export const setDrawer=(open:boolean)=>update({...state,open});

export const money=(value:number)=>'Rs. '+value.toLocaleString('en-US');
export const findProduct=(id:string)=>products.find(p=>p.id===id)!;

export function useCart(){
  const {lines,open}=useSyncExternalStore(subscribe,()=>state,()=>empty);
  const count=lines.reduce((sum,l)=>sum+l.quantity,0);
  const unpriced=lines.some(l=>findProduct(l.id).price===null);
  const total=lines.reduce((sum,l)=>sum+(findProduct(l.id).price??0)*l.quantity,0);
  return {lines,open,count,totalText:unpriced?'Confirmed by studio':money(total)};
}
