import type { Metadata } from 'next';
import { PageHeading } from '../components';
import { Gallery } from '../gallery';
import { Stories } from '../stories';
import { work } from '../work';
import { instagram } from '../studio';
export const metadata: Metadata={title:'Our Work'};
export default function WorkPage(){return <><PageHeading label="Portfolio" title="Selected work" description="Browse fine line, botanical and black-and-grey tattoos from our two studios."/><section className="shell section gallery-section"><Gallery work={[work[0],work[2],work[4],work[3],work[1]]}/><a className="underlink" href={instagram}>More work on Instagram ↗</a></section><Stories items={work}/></>}
