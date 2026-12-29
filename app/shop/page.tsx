import type {Metadata} from 'next';
import {Shop} from './shop';

export const metadata:Metadata={title:'Shop',description:'Order Southern Star Tattoo T-shirts, earrings, nose rings and aftercare products. Studio pickup or cash on delivery.',alternates:{canonical:'/shop'}};

export default function ShopPage(){return <>
  <div className="shell shop-intro"><p className="eyebrow">Southern Star store</p><h1>Take the studio <span>with you.</span></h1><p>Pick your items, tell us where they should go, and send your order. Studio pickup or cash on delivery.</p></div>
  <Shop/>
</>}
