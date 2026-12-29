'use client';
import {useEffect,useRef,useState} from 'react';
import {categories,products,type Product} from './products';
import {changeQuantity,money,setDrawer,useCart} from './cart-store';

const price=(p:Product)=>p.price===null?'Price on request':money(p.price);

export function Shop(){
  const [category,setCategory]=useState<string>('All');
  const [viewing,setViewing]=useState<Product|null>(null);
  const {count,totalText,open}=useCart();
  const shown=category==='All'?products:products.filter(p=>p.category===category);

  return <div className="shell shop">
    <div className="shop-filters" role="group" aria-label="Filter products">{['All',...categories].map(name=><button type="button" key={name} aria-pressed={category===name} onClick={()=>setCategory(name)}>{name}</button>)}</div>
    <div className="shop-grid">{shown.map(p=><article className="shop-card" key={p.id}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.image} alt="" width={400} height={400}/>
      <div className="shop-card-body">
        <p className="eyebrow">{p.category}</p>
        <h2><button type="button" className="shop-card-open" aria-haspopup="dialog" onClick={()=>setViewing(p)}>{p.name}</button></h2>
        <p className="shop-price">{price(p)}</p>
        <button type="button" className="button" aria-label={(p.options?'Choose a size for ':'Add to cart: ')+p.name} onClick={()=>p.options?setViewing(p):changeQuantity(p.id,'',1)}>{p.options?'Choose size':'Add to cart'}</button>
      </div>
    </article>)}</div>
    {viewing&&<ProductDialog key={viewing.id} product={viewing} close={()=>setViewing(null)}/>}
    {count>0&&!open&&!viewing&&<button type="button" className="shop-jump button" onClick={()=>setDrawer(true)}><span>View cart ({count})</span><span>{totalText}</span></button>}
  </div>
}

function ProductDialog({product,close}:{product:Product;close:()=>void}){
  const dialog=useRef<HTMLDialogElement>(null);
  const [option,setOption]=useState(product.options?'M':'');
  const [quantity,setQuantity]=useState(1);
  const [added,setAdded]=useState(false);

  useEffect(()=>{
    const old=document.body.style.overflow;
    dialog.current?.showModal();document.body.style.overflow='hidden';
    return ()=>{document.body.style.overflow=old};
  },[]);

  return <dialog ref={dialog} className="product-dialog" aria-labelledby="product-title" onClose={close} onClick={e=>{if(e.target===dialog.current)close()}}>
    <div className="product-inner">
      <button type="button" className="drawer-close product-close" aria-label="Close product details" onClick={close}>×</button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={product.image} alt="" width={400} height={400}/>
      <div className="product-info">
        <p className="eyebrow">{product.category}</p>
        <h2 id="product-title">{product.name}</h2>
        <p className="product-price">{price(product)}</p>
        <p>{product.description}</p>
        <p className="note">Studio pickup or cash on delivery. The studio confirms stock{product.price===null?' and price':''} before your order is final.</p>
        {product.options&&<fieldset className="product-sizes"><legend>Size</legend>{product.options.map(o=><button type="button" key={o} aria-pressed={option===o} onClick={()=>{setOption(o);setAdded(false)}}>{o}</button>)}</fieldset>}
        <div className="product-buy">
          <div className="shop-quantity"><button type="button" aria-label="Fewer" onClick={()=>setQuantity(q=>Math.max(1,q-1))}>−</button><span aria-live="polite">{quantity}</span><button type="button" aria-label="More" onClick={()=>setQuantity(q=>Math.min(20,q+1))}>+</button></div>
          <button type="button" className="button" onClick={()=>{changeQuantity(product.id,option,quantity);setAdded(true)}}>Add to cart</button>
        </div>
        {added&&<p className="shop-sent" role="status">Added to your cart. <button type="button" className="underlink" onClick={()=>{close();setDrawer(true)}}>View cart →</button></p>}
      </div>
    </div>
  </dialog>
}
