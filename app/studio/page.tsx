import Image from 'next/image';
import type {Metadata} from 'next';
import {PageHeading,EditorialSection,Locations} from '../components';
import {hero} from '../work';
export const metadata:Metadata={title:'The Studio'};
export default function Studio(){return <><PageHeading label="Southern Star Tattoo" title="The studio" description="Award-winning tattoo and piercing in Hikkaduwa and Kadawatha, Sri Lanka."/><section className="shell studio-feature"><div className="studio-art"><Image src={hero.src} alt={hero.alt} fill sizes="(max-width: 760px) 100vw, 60vw"/></div><div className="studio-logo"><Image src="/logo.webp" alt="Southern Star Tattoo" width={300} height={314}/><p className="eyebrow">Tattoo studio illustration</p></div></section><EditorialSection title="Start with an idea."><p>Whether it is your first tattoo or the next addition to your collection, a consultation is a chance to talk about inspiration, style, placement and the piece you want.</p></EditorialSection><section className="shell section"><h2>Find us.</h2><Locations/></section></>}
