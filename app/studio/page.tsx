import Image from 'next/image';
import type {Metadata} from 'next';
import {PageHeading,Locations,HeadingCopy} from '../components';
import {hero} from '../work';
export const metadata:Metadata={title:'The Studio'};
export default function Studio(){return <><PageHeading label="Southern Star Tattoo" title={["Two studios.","One shared craft."]} description="Award-winning tattoo and piercing in Hikkaduwa and Kadawatha, Sri Lanka." href="/booking" cta="Arrange a visit"/><section className="shell studio-addresses"><Locations/></section><section className="shell studio-feature"><div className="studio-art"><Image src={hero.src} alt={hero.alt} fill sizes="(max-width: 760px) 100vw, 60vw"/></div><div className="studio-note"><h2>Start with an idea.</h2><p>Whether it is your first tattoo or the next addition to your collection, a consultation is a chance to talk about inspiration, style, placement and the piece you want.</p><HeadingCopy description="Share your ideas with the team before choosing your date." href="/booking" cta="Book a consultation"/></div></section></>}
