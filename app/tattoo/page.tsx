import {pageMetadata} from '../seo';
import { StyleGuide } from './guide';
import { HeadingCopy, TwoLineTitle } from '../components';
import {PageSeoJsonLd} from '../page-seo-json-ld';
import {absoluteUrl} from '../seo';

export const metadata=pageMetadata("/tattoo", "Custom Tattoos in Hikkaduwa & Kadawatha", "Explore 14 tattoo styles and finished work from Southern Star Tattoo. Plan a custom tattoo in Hikkaduwa or Kadawatha, Sri Lanka.", "/work/lion-and-eagle.jpg");
export default function Tattoo(){
  return <><PageSeoJsonLd path="/tattoo" name="Tattoo Styles & Custom Tattoo Ideas" description="Explore custom tattoo styles and design consultations at Southern Star Tattoo in Sri Lanka." entity={{'@type':'Service',name:'Custom tattoo design and tattooing',serviceType:'Tattooing',description:'Custom tattoo consultations, design and tattoo services at Southern Star Tattoo studios in Hikkaduwa and Kadawatha.',provider:{'@id':absoluteUrl('/#organization')},areaServed:['Hikkaduwa','Kadawatha']}}/><section className="shell collection">
    <div className="collection-head heading-row"><div className="heading-title"><TwoLineTitle lines={["Find your style.","Make it yours."]}/></div><HeadingCopy description="Compare multiple styles through finished photos and studio videos. Explore the linework, shading and shapes you like." href="/booking" cta="Discuss your idea"/></div>
    <StyleGuide/>
  </section></>;
}
