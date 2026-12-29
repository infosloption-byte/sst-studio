'use client';
import {useEffect,useRef,useState} from 'react';
import {studios} from '../studio';
import {categories,products} from './products';

type Line={id:string;option:string;quantity:number};
const storageKey='sst-shop-order';
const money=(value:number)=>'Rs. '+value.toLocaleString('en-US');

export function Shop(){
  const [category,setCategory]=useState<string>('All');
  const [choices,setChoices]=useState<Record<string,string>>({});
  const [lines,setLines]=useState<Line[]>([]);
  const [loaded,setLoaded]=useState(false);
  const [studio,setStudio]=useState<string>(studios[0].number);
  const [method,setMethod]=useState<'Pickup'|'Delivery'>('Pickup');
  const [sent,setSent]=useState('');
  const [error,setError]=useState('');
  const [orderVisible,setOrderVisible]=useState(false);
  const order=useRef<HTMLElement>(null);

  useEffect(()=>{
    if(!order.current)return;
    const observer=new IntersectionObserver(([entry])=>setOrderVisible(entry.isIntersecting));
    observer.observe(order.current);
    return ()=>observer.disconnect();
  },[]);

  useEffect(()=>{
    try{
      const saved=JSON.parse(localStorage.getItem(storageKey)||'[]');
      if(Array.isArray(saved))setLines(saved.filter(l=>products.some(p=>p.id===l?.id)&&l.quantity>0));
    }catch{}
    setLoaded(true);
  },[]);
  useEffect(()=>{if(!loaded)return;try{localStorage.setItem(storageKey,JSON.stringify(lines))}catch{}},[lines,loaded]);

  const find=(id:string)=>products.find(p=>p.id===id)!;
  const count=lines.reduce((sum,l)=>sum+l.quantity,0);
  const unpriced=lines.some(l=>find(l.id).price===null);
  const total=lines.reduce((sum,l)=>sum+(find(l.id).price??0)*l.quantity,0);
  const totalText=unpriced?'Confirmed by studio':money(total);
  const shown=category==='All'?products:products.filter(p=>p.category===category);

  function change(id:string,option:string,by:number){
    setSent('');setError('');
    setLines(current=>{
      const found=current.find(l=>l.id===id&&l.option===option);
      if(!found)return by>0?[...current,{id,option,quantity:1}]:current;
      return current.map(l=>l===found?{...l,quantity:Math.min(20,l.quantity+by)}:l).filter(l=>l.quantity>0);
    });
  }

  function submit(event:React.FormEvent<HTMLFormElement>){
    event.preventDefault();
    const data=new FormData(event.currentTarget);
    const value=(key:string)=>String(data.get(key)??'').trim();
    if(!lines.length){setError('Add at least one item to your order.');return;}
    if(!value('name')||!value('phone')||(method==='Delivery'&&(!value('address')||!value('city')))){setError('Please fill in all required details.');return;}
    const selected=studios.find(s=>s.number===studio)??studios[0];
    const url='https://wa.me/'+selected.number+'?text='+encodeURIComponent([
      'Hi Southern Star Tattoo! I would like to place a shop order.','',
      ...lines.map(l=>{const p=find(l.id);return `• ${l.quantity} x ${p.name}${l.option?' (size '+l.option+')':''}${p.price!==null?' – '+money(p.price*l.quantity):''}`}),
      '','Total: '+totalText,
      method==='Pickup'?`Pickup at the ${selected.name} studio (pay on pickup)`:`Cash on delivery from the ${selected.name} studio`,
      'Name: '+value('name'),
      'Phone: '+value('phone'),
      ...(method==='Delivery'?['Address: '+value('address'),'City: '+value('city')]:[]),
      ...(value('notes')?['Notes: '+value('notes')]:[]),
    ].join('\n'));
    setError('');setSent(url);
    window.open(url,'_blank','noopener');
  }

  return <div className="shell shop">
    <section aria-label="Products">
      <div className="shop-filters" role="group" aria-label="Filter products">{['All',...categories].map(name=><button type="button" key={name} aria-pressed={category===name} onClick={()=>setCategory(name)}>{name}</button>)}</div>
      <div className="shop-grid">{shown.map(p=>{const option=p.options?(choices[p.id]??'M'):'';const inOrder=lines.find(l=>l.id===p.id&&l.option===option)?.quantity??0;return <article className="shop-card" key={p.id}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.image} alt="" width={400} height={400}/>
        <div className="shop-card-body">
          <p className="eyebrow">{p.category}</p><h2>{p.name}</h2><p>{p.description}</p>
          <p className="shop-price">{p.price===null?'Price on request':money(p.price)}</p>
          {p.options&&<label>Size<select value={option} onChange={e=>setChoices({...choices,[p.id]:e.target.value})}>{p.options.map(o=><option key={o}>{o}</option>)}</select></label>}
          <button type="button" className="button" onClick={()=>change(p.id,option,1)} aria-label={'Add '+p.name+' to order'}>{inOrder?`Add another (${inOrder})`:'Add to order'}</button>
        </div>
      </article>})}</div>
    </section>

    <aside ref={order} className="shop-order" id="your-order" aria-labelledby="order-title">
      <h2 id="order-title">Your order <span>({count})</span></h2>
      {lines.length?<ul className="shop-lines">{lines.map(l=>{const p=find(l.id);return <li key={l.id+l.option}>
        <div><strong>{p.name}</strong><span>{l.option&&'Size '+l.option+' · '}{p.price===null?'Price on request':money(p.price*l.quantity)}</span></div>
        <div className="shop-quantity"><button type="button" aria-label={'Remove one '+p.name} onClick={()=>change(l.id,l.option,-1)}>−</button><span aria-live="polite">{l.quantity}</span><button type="button" aria-label={'Add one '+p.name} onClick={()=>change(l.id,l.option,1)}>+</button></div>
      </li>})}</ul>:<p className="shop-empty">Nothing here yet. Add items from the list.</p>}
      {lines.length>0&&<p className="shop-total"><span>Total</span><strong>{totalText}</strong></p>}

      <form onSubmit={submit} onChange={()=>{setSent('');setError('')}}>
        <fieldset><legend>How would you like it?</legend>
          {(['Pickup','Delivery'] as const).map(m=><label key={m} className={method===m?'is-selected':''}><input type="radio" name="method" checked={method===m} onChange={()=>setMethod(m)}/>{m==='Pickup'?'Studio pickup':'Cash on delivery'}</label>)}
        </fieldset>
        <label>{method==='Pickup'?'Pickup studio':'Order from studio'}<select value={studio} onChange={e=>setStudio(e.target.value)}>{studios.map(s=><option key={s.number} value={s.number}>{s.name}</option>)}</select></label>
        <label>Full name<input name="name" autoComplete="name" required maxLength={100}/></label>
        <label>Phone number<input name="phone" type="tel" autoComplete="tel" required maxLength={30} placeholder="+94 …"/></label>
        {method==='Delivery'&&<>
          <label>Delivery address<textarea name="address" autoComplete="street-address" required rows={2} maxLength={300}/></label>
          <label>City<input name="city" autoComplete="address-level2" required maxLength={80}/></label>
        </>}
        <label>Notes (optional)<input name="notes" maxLength={300}/></label>
        {error&&<p className="shop-error" role="alert">{error}</p>}
        <button type="submit" className="button">Send order on WhatsApp ↗</button>
        {sent&&<p className="shop-sent" role="status">Press send in WhatsApp to complete your order. <a href={sent} target="_blank" rel="noopener">Open WhatsApp again ↗</a></p>}
        <p className="note">No online payment. The studio confirms stock, price{method==='Delivery'?', delivery charge':''} and {method==='Delivery'?'delivery':'pickup'} time with you before your order is final.</p>
      </form>
    </aside>
    {count>0&&!orderVisible&&<a className="shop-jump button" href="#your-order">View order ({count})</a>}
  </div>
}
