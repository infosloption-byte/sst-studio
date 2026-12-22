import type { Metadata } from 'next';
import { StyleGuide } from './guide';
import { HeadingCopy } from '../components';

export const metadata: Metadata = {
  title: 'Tattoo Styles',
  description: 'Explore 14 tattoo styles including blackwork, fine line, Japanese, Old School and realism with illustrated references and finished work from Southern Star Tattoo.'
};
export default function Styles(){
  return <section className="shell collection">
    <div className="collection-head heading-row"><h1>Tattoo styles<span>.</span></h1><HeadingCopy description="Compare the linework, shading and shapes you like. You can combine them in a custom piece and discuss the possibilities with your artist." href="/booking" cta="Discuss your idea"/></div>
    <StyleGuide/>
  </section>
}
