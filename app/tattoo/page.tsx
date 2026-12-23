import type { Metadata } from 'next';
import { StyleGuide } from './guide';
import { HeadingCopy, TwoLineTitle } from '../components';
import {PageSeoJsonLd} from '../page-seo-json-ld';
import {absoluteUrl} from '../seo';

export const metadata: Metadata = {
  title: 'Tattoo Styles & Custom Tattoo Ideas',
  description: 'Explore 14 tattoo styles, including blackwork, fine line, Japanese, Old School and realism. Browse visual references and finished tattoos from Southern Star Tattoo in Sri Lanka.',
  alternates: { canonical: '/tattoo' }
};
export default function Tattoo(){
  return <><PageSeoJsonLd path="/tattoo" name="Tattoo Styles & Custom Tattoo Ideas" description="Explore custom tattoo styles and design consultations at Southern Star Tattoo in Sri Lanka." entity={{'@type':'Service',name:'Custom tattoo design and tattooing',serviceType:'Tattooing',description:'Custom tattoo consultations, design and tattoo services at Southern Star Tattoo studios in Hikkaduwa and Kadawatha.',provider:{'@id':absoluteUrl('/#organization')},areaServed:{'@type':'Country',name:'Sri Lanka'}}}/><section className="shell collection">
    <div className="collection-head heading-row"><div className="heading-title"><TwoLineTitle lines={["Find your style.","Make it yours."]}/></div><HeadingCopy description="Compare multiple styles through finished photos and studio videos. Explore the linework, shading and shapes you like." href="/booking" cta="Discuss your idea"/></div>
    <StyleGuide/>
  </section></>;
}
