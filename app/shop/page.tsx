import {PageSeoJsonLd} from '../page-seo-json-ld';
import {pageMetadata} from '../seo';
import {Shop} from './shop';

export const metadata=pageMetadata("/shop", "Tattoo Aftercare, Jewellery & T-Shirts", "Order Southern Star Tattoo T-shirts, earrings, nose rings and aftercare products. Studio pickup or cash on delivery.");

export default function ShopPage(){return <>
    <PageSeoJsonLd path="/shop" name={metadata.title} description={metadata.description}/>
  <div className="shell shop-intro"><p className="eyebrow">Southern Star store</p><h1>Take the studio <span>with you.</span></h1><p>Pick your items, add your details, and send your order. Studio pickup or cash on delivery.</p></div>
  <Shop/>
</>}
