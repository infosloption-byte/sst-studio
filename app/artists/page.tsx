import type {Metadata} from 'next';
import Link from 'next/link';
import {PageHeading,EditorialSection} from '../components';
import {instagram} from '../studio';
export const metadata:Metadata={title:'Artists'};
export default function Artists(){return <><PageHeading label="Behind the ink" title={["Meet the minds.","Behind the ink."]} description="Get to know the Southern Star approach to personal tattoo art." href="/work" cta="Explore the portfolio"/><EditorialSection title="Your idea. Our craft."><p>Explore the portfolio to see the different approaches and styles in our work. For the artist best suited to your idea, contact your preferred studio and discuss your reference, size and placement.</p><Link href="/work" className="button">Explore work ↗</Link><a href={instagram} className="underlink">Meet us on Instagram ↗</a></EditorialSection></>}
