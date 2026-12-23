import type { Metadata } from 'next';
import { PiercingGuide } from './guide';
import { EditorialSection, HeadingCopy, Locations, TwoLineTitle } from '../components';
import {PageSeoJsonLd} from '../page-seo-json-ld';
import {absoluteUrl} from '../seo';

export const metadata: Metadata = {
  title: 'Body, Ear, Nose & Face Piercing',
  description: 'Explore ear, nose, face and body piercing placements at Southern Star Tattoo. Find your preferred piercing and contact our Hikkaduwa or Kadawatha studio in Sri Lanka.',
  alternates: { canonical: '/piercing' }
};
export default function Piercing(){
  return <><PageSeoJsonLd path="/piercing" name="Body, Ear, Nose & Face Piercing" description="Explore professional body, ear, nose and face piercing services at Southern Star Tattoo in Sri Lanka." entity={{'@type':'Service',name:'Body piercing services',serviceType:'Body piercing',description:'Piercing consultations and body piercing services at Southern Star Tattoo studios in Hikkaduwa and Kadawatha.',provider:{'@id':absoluteUrl('/#organization')},areaServed:{'@type':'Country',name:'Sri Lanka'}}}/>
    <section className="shell collection">
      <div className="collection-head heading-row"><div className="heading-title"><TwoLineTitle lines={["Pick your piercing.","Make it yours."]}/></div><HeadingCopy description="Compare placements across ear, nose, face and body. Find the detail you like, then talk it through with our piercer." href="#piercing-studios" cta="Find a piercing studio"/></div>
      <PiercingGuide/>
    </section>
    <EditorialSection title="Your consultation."><p>Tell us which piercing you have in mind and which studio you&apos;d like to visit. Ask about jewellery options, suitability, pricing and what to expect.</p><p>Our team can explain the individual process and provide care instructions at your appointment.</p><a className="underlink" href="#piercing-studios">Choose a studio ↗</a></EditorialSection>
    <section className="shell section" id="piercing-studios"><Locations service="piercing"/></section>
  </>;
}
