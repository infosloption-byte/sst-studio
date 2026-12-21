import type {Metadata} from 'next';
import {PageHeading,EditorialSection,Locations} from '../components';
export const metadata:Metadata={title:'Piercing'};
export default function Piercing(){return <><PageHeading label="Body art" title="Piercing" description="A detail that is uniquely yours. Contact the studio to discuss your desired placement, jewellery and appointment availability."/><EditorialSection title="Your consultation."><p>Tell us which piercing you have in mind and which studio you'd like to visit. Ask about jewellery options, suitability, pricing and what to expect.</p><p>Our team can explain the individual process and provide care instructions at your appointment.</p></EditorialSection><section className="shell section"><Locations service="piercing"/></section></>}
