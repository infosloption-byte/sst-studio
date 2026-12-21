import type { Metadata } from 'next';
import { PageHeading } from '../components';
import { Gallery } from '../gallery';
import { Stories } from '../stories';
import { work } from '../work';
import { instagram } from '../studio';
export const metadata: Metadata={title:'Our Work'};
export default function WorkPage(){return <><PageHeading label="Portfolio" title="Selected work" description="Explore our tattoo portfolio by style. Open any piece to view its details."/><Stories items={work}/><section className="shell section gallery-section"><Gallery work={work}/><a className="underlink" href={instagram}>More work on Instagram ↗</a></section></>}
