'use client';
import {usePathname} from 'next/navigation';
import {useEffect,useRef,useState} from 'react';
import {studios} from '../studio';
import {changeQuantity,clearCart,findProduct,money,setDrawer,useCart} from './cart-store';

const BagIcon=()=><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true"><path d="M5 8h14l-1 13H6L5 8z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/></svg>;
const emptyDetails={name:'',phone:'',address:'',city:'',notes:''};

export function CartButton(){
  const {lines,count,totalText,open}=useCart();
  const [peek,setPeek]=useState(false);
  const wrap=useRef<HTMLDivElement>(null);
  const path=usePathname();

  useEffect(()=>{setPeek(false);setDrawer(false)},[path]);
  useEffect(()=>{
    if(!peek)return;
    const outside=(e:PointerEvent)=>{if(!wrap.current?.contains(e.target as Node))setPeek(false)};
    const escape=(e:KeyboardEvent)=>{if(e.key==='Escape')setPeek(false)};
    document.addEventListener('pointerdown',outside);document.addEventListener('keydown',escape);
    return ()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape)};
  },[peek]);

  return <div className="cart" ref={wrap}>
    <button type="button" className="cart-button" aria-label={`Cart, ${count} item${count===1?'':'s'}`} aria-expanded={peek} onClick={()=>setPeek(!peek)}><BagIcon/>{count>0&&<span className="cart-badge">{count}</span>}</button>
    {peek&&<button type="button" className="cart-peek" onClick={()=>{setPeek(false);setDrawer(true)}}>
      <span className="cart-peek-title">Your cart ({count})</span>
      {lines.length?<>
        {lines.slice(0,3).map(l=><span className="cart-peek-line" key={l.id+l.option}><span>{l.quantity} × {findProduct(l.id).name}{l.option&&` (${l.option})`}</span></span>)}
        {lines.length>3&&<span className="cart-peek-more">+ {lines.length-3} more</span>}
        <span className="cart-peek-total"><span>Total</span><strong>{totalText}</strong></span>
      </>:<span className="cart-peek-more">Your cart is empty.</span>}
      <span className="cart-peek-open">Open cart →</span>
    </button>}
    <CartDrawer open={open}/>
  </div>
}

function CartDrawer({open}:{open:boolean}){
  const {lines,count,totalText}=useCart();
  const dialog=useRef<HTMLDialogElement>(null);
  const body=useRef<HTMLDivElement>(null);
  const [step,setStep]=useState<'cart'|'details'|'sent'>('cart');
  const [method,setMethod]=useState<'Pickup'|'Delivery'>('Pickup');
  const [studio,setStudio]=useState<string>(studios[0].number);
  const [details,setDetails]=useState(emptyDetails);
  const [sent,setSent]=useState('');
  const [error,setError]=useState('');
  const path=usePathname();

  /* stays mounted so typed details survive closing the drawer to add more items */
  useEffect(()=>{
    if(!open){dialog.current?.close();setStep('cart');setError('');return;}
    const old=document.body.style.overflow;
    dialog.current?.showModal();document.body.style.overflow='hidden';
    return ()=>{document.body.style.overflow=old};
  },[open]);
  useEffect(()=>{body.current?.scrollTo(0,0)},[step]);

  const close=()=>setDrawer(false);
  const field=(key:keyof typeof emptyDetails)=>({name:key,value:details[key],onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>{setError('');setDetails({...details,[key]:e.target.value})}});

  function submit(event:React.FormEvent){
    event.preventDefault();
    const value=(key:keyof typeof emptyDetails)=>details[key].trim();
    if(!lines.length){setStep('cart');return;}
    if(!value('name')||!value('phone')||(method==='Delivery'&&(!value('address')||!value('city')))){setError('Please fill in all required details.');return;}
    const selected=studios.find(s=>s.number===studio)??studios[0];
    const url='https://wa.me/'+selected.number+'?text='+encodeURIComponent([
      'Hi Southern Star Tattoo! I would like to place a shop order.','',
      ...lines.map(l=>{const p=findProduct(l.id);return `• ${l.quantity} x ${p.name}${l.option?' (size '+l.option+')':''}${p.price!==null?' – '+money(p.price*l.quantity):''}`}),
      '','Total: '+totalText,
      method==='Pickup'?`Pickup at the ${selected.name} studio (pay on pickup)`:`Cash on delivery from the ${selected.name} studio`,
      'Name: '+value('name'),
      'Phone: '+value('phone'),
      ...(method==='Delivery'?['Address: '+value('address'),'City: '+value('city')]:[]),
      ...(value('notes')?['Notes: '+value('notes')]:[]),
    ].join('\n'));
    setSent(url);setStep('sent');
    window.open(url,'_blank','noopener');
  }

  const steps=['Cart','Details','Send'];
  const current=step==='cart'?0:step==='details'?1:2;

  return <dialog ref={dialog} className="drawer" aria-labelledby="drawer-title" onClose={close} onClick={e=>{if(e.target===dialog.current)close()}}>
    <div className="drawer-inner">
      <header className="drawer-head"><h2 id="drawer-title">{step==='cart'?'Your cart':step==='details'?'Checkout':'Almost done'} <span>({count})</span></h2><button type="button" className="drawer-close" aria-label="Close cart" onClick={close}>×</button></header>
      <ol className="drawer-steps">{steps.map((label,i)=><li key={label} className={i<=current?'is-active':''} aria-current={i===current?'step':undefined}>{label}</li>)}</ol>

      {step==='cart'&&<>
        <div className="drawer-body" ref={body}>
          {lines.length?<ul className="drawer-lines">{lines.map(l=>{const p=findProduct(l.id);return <li key={l.id+l.option}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt="" width={64} height={64}/>
            <div className="drawer-line-info"><strong>{p.name}</strong><span>{l.option&&'Size '+l.option+' · '}{p.price===null?'Price on request':money(p.price*l.quantity)}</span>
              <div className="shop-quantity"><button type="button" aria-label={'Remove one '+p.name} onClick={()=>changeQuantity(l.id,l.option,-1)}>−</button><span aria-live="polite">{l.quantity}</span><button type="button" aria-label={'Add one '+p.name} onClick={()=>changeQuantity(l.id,l.option,1)}>+</button></div>
            </div>
            <button type="button" className="drawer-remove" onClick={()=>changeQuantity(l.id,l.option,-l.quantity)}>Remove</button>
          </li>})}</ul>:<p className="drawer-empty">Your cart is empty. Add items from the shop.</p>}
        </div>
        <footer className="drawer-foot">
          {lines.length>0?<><p className="drawer-total"><span>Total</span><strong>{totalText}</strong></p><button type="button" className="button" onClick={()=>setStep('details')}>Checkout →</button></>
          :path==='/shop'?<button type="button" className="button" onClick={close}>Browse products</button>:<a className="button" href="/shop">Go to the shop</a>}
        </footer>
      </>}

      {step==='details'&&<form className="drawer-form" onSubmit={submit}>
        <div className="drawer-body" ref={body}>
          <fieldset><legend>How would you like it?</legend>
            {(['Pickup','Delivery'] as const).map(m=><label key={m} className={method===m?'is-selected':''}><input type="radio" name="method" checked={method===m} onChange={()=>{setError('');setMethod(m)}}/>{m==='Pickup'?'Studio pickup':'Cash on delivery'}</label>)}
          </fieldset>
          <label>{method==='Pickup'?'Pickup studio':'Order from studio'}<select value={studio} onChange={e=>setStudio(e.target.value)}>{studios.map(s=><option key={s.number} value={s.number}>{s.name}</option>)}</select></label>
          <p className="drawer-group">Your contact details</p>
          <label>Full name<input {...field('name')} autoComplete="name" required maxLength={100}/></label>
          <label>Phone number<input {...field('phone')} type="tel" autoComplete="tel" required maxLength={30} placeholder="+94 …"/></label>
          {method==='Delivery'&&<>
            <p className="drawer-group">Delivery details</p>
            <label>Delivery address<textarea {...field('address')} autoComplete="street-address" required rows={2} maxLength={300}/></label>
            <label>City<input {...field('city')} autoComplete="address-level2" required maxLength={80}/></label>
          </>}
          <label>Notes (optional)<input {...field('notes')} maxLength={300}/></label>
          {error&&<p className="shop-error" role="alert">{error}</p>}
          <p className="note">No online payment. The studio confirms stock, price{method==='Delivery'?', delivery charge and delivery time':' and pickup time'} before your order is final.</p>
        </div>
        <footer className="drawer-foot">
          <p className="drawer-total"><span>Total</span><strong>{totalText}</strong></p>
          <div className="drawer-actions"><button type="button" className="booking-back" onClick={()=>setStep('cart')}>← Cart</button><button type="submit" className="button">Submit order ↗</button></div>
        </footer>
      </form>}

      {step==='sent'&&<>
        <div className="drawer-body" ref={body}><h3>Press send in WhatsApp.</h3><p>Your order is written out for the studio. It reaches us once you press send there.</p><a className="underlink" href={sent} target="_blank" rel="noopener">Open WhatsApp again ↗</a></div>
        <footer className="drawer-foot"><button type="button" className="button" onClick={()=>{clearCart();close()}}>I’ve sent it, clear my cart</button><button type="button" className="booking-back" onClick={()=>setStep('details')}>← Edit details</button></footer>
      </>}
    </div>
  </dialog>
}
