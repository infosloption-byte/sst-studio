import type { Metadata } from 'next';
import { StyleGuide } from './guide';

export const metadata: Metadata = {
  title: 'Tattoo Styles',
  description: 'Compare fine line, black and grey, and botanical tattoo styles with illustrations and finished work from Southern Star Tattoo.'
};
export default function Styles(){
  return <section className="shell collection">
    <div className="collection-head"><h1>Tattoo styles<span>.</span></h1><p>Compare the linework, shading and shapes you like. You can combine them in a custom piece.</p></div>
    <StyleGuide/>
  </section>
}
