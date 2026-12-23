import type {Metadata} from 'next';
import {PageHeading,Locations} from '../components';

export const metadata:Metadata={
  title:'Tattoo Aftercare',
  description:'Southern Star Tattoo’s practical guide to caring for a new tattoo: cleaning, moisturising, what to avoid and when to seek medical advice.'
};

const steps=[
  {number:'01',title:'Keep the covering on as advised',body:'Your artist will choose a suitable covering for your tattoo and explain when and how to remove it. Different dressings have different wear times. Follow the exact instructions you were given; do not remove or replace a second-skin style film early unless your artist tells you to, or it leaks, becomes uncomfortable or causes a reaction.'},
  {number:'02',title:'Wash your hands first',body:'Always wash your hands with soap and water before touching your fresh tattoo. Only touch it when you are cleaning it or applying the aftercare product recommended by your artist.'},
  {number:'03',title:'Clean gently',body:'Once your artist says the covering can come off, gently wash the tattoo with clean, lukewarm water and a mild, fragrance-free soap. Use your clean fingertips—never a scrub, sponge or rough cloth. Rinse away soap and residue without directing a hard stream at the area.'},
  {number:'04',title:'Pat dry, don’t rub',body:'Carefully pat the tattoo dry with a fresh, clean paper towel or allow it to air-dry. Do not rub it with a bath towel. Keep clothing and bedding that touch the area clean.'},
  {number:'05',title:'Use a light layer of aftercare',body:'When the skin is dry, apply only a thin layer of the fragrance-free moisturiser or aftercare product your artist recommends. A heavy coating can irritate the area. Follow your artist’s advice on how often to apply it.'},
  {number:'06',title:'Let the skin heal naturally',body:'Some tenderness, mild redness, a little clear fluid, itching and light flaking can happen as a tattoo heals. Healing varies with the size, placement and your skin. Keep the area clean, wear loose clothing and let flakes or scabs fall away on their own.'}
];
const avoid=[
  'Do not scratch, pick, peel or pull at scabs or flaking skin. This can damage healing skin and affect the finished tattoo.',
  'Do not soak the tattoo in a bath, swimming pool, sea, lake or hot tub. Showering is fine; avoid prolonged water immersion until the skin has fully healed.',
  'Do not expose a fresh tattoo to direct sunlight or use sunbeds. Once it is fully healed, protect it with broad-spectrum SPF 30 or higher.',
  'Do not scrub, exfoliate, shave over, or rub the tattoo with a towel or tight clothing while it heals.',
  'Do not apply alcohol, hydrogen peroxide, antiseptic, fragranced lotions, unapproved oils or home remedies to the healing tattoo.',
  'Do not apply thick layers of ointment or use antibiotic creams unless a healthcare professional advises you to.',
  'Do not re-bandage the tattoo or use a different adhesive film unless your artist has specifically instructed you to.'
];
export default function Aftercare(){
 return <>
  <PageHeading label="Your tattoo · Aftercare guide" title={["Fresh ink.","Care that lasts."]} description="Your tattoo is fresh artwork and healing skin. A little care, consistency and patience will help protect it while it heals." href="#aftercare-studios" cta="Contact your studio"/>
  <section className="aftercare-intro shell">
   <p className="eyebrow">Before you begin</p>
   <p className="aftercare-lead">The instructions given by your Southern Star artist always come first.</p>
   <p>Aftercare can differ depending on your tattoo, its placement and the covering used. Follow the specific instructions your artist gives you, especially for second-skin or adhesive dressings. This page is a general guide and does not replace personal advice from your artist or a healthcare professional.</p>
  </section>
  <section className="aftercare-steps shell">
   <div className="aftercare-section-heading"><p className="eyebrow">The daily routine</p><h2>What you <span>should do.</span></h2><p>Keep it simple. Clean hands, gentle washing and a light touch make a difference.</p></div>
   <div className="aftercare-step-list">{steps.map(step=><article className="aftercare-step" key={step.number}><span className="aftercare-number">{step.number}</span><div><h3>{step.title}</h3><p>{step.body}</p></div></article>)}</div>
  </section>
  <section className="aftercare-donts">
   <div className="shell aftercare-donts-inner"><div className="aftercare-section-heading"><p className="eyebrow">Protect your new tattoo</p><h2>What you <span>shouldn’t do.</span></h2><p>Avoid these while the tattoo is healing and the skin has not fully recovered.</p></div>
    <ul className="aftercare-dont-list">{avoid.map((item,i)=><li key={i}><span aria-hidden="true">×</span><p>{item}</p></li>)}</ul>
   </div>
  </section>
  <section className="aftercare-healing shell">
   <div><p className="eyebrow">Know what to look for</p><h2>Healing takes<br/><span>time.</span></h2></div>
   <div className="aftercare-healing-copy">
    <p>Light redness, tenderness, mild swelling, a little clear fluid, itching and flaking may be part of normal healing. These should gradually improve rather than get worse.</p>
    <div className="aftercare-warning"><strong>When to get medical help</strong><p>Seek medical advice promptly if redness or swelling is spreading or increasing, the area becomes increasingly hot or painful, you notice pus or an unusual smell, red streaks appear, or you develop a fever or feel unwell. If symptoms are severe or rapidly worsening, seek urgent medical care. Do not try to treat a suspected infection yourself with leftover antibiotics or creams.</p></div>
    <p>If you are unsure whether something is normal, contact your artist for studio-related guidance and a qualified healthcare professional for medical concerns.</p>
   </div>
  </section>
  <section className="aftercare-sun shell">
   <p className="eyebrow">After it has healed</p><h2>Keep your ink<br/><span>looking its best.</span></h2>
   <p>Once the tattoo is completely healed, moisturise when your skin feels dry and protect the artwork from UV exposure with broad-spectrum, water-resistant SPF 30 or higher. Sun protection helps reduce fading over time.</p>
  </section>
  <section className="aftercare-contact">
   <div className="shell"><div className="aftercare-contact-heading"><div><p className="eyebrow">We’re here to help</p><h2>Questions about<br/><span>your healing?</span></h2></div><p>For advice about the covering or the instructions given during your appointment, contact the Southern Star location where you were tattooed.</p></div><div id="aftercare-studios"><Locations service="tattoo aftercare"/></div></div>
  </section>
  <p className="aftercare-disclaimer shell">This guide is general educational information for tattoo aftercare. It is not a diagnosis or a substitute for the personalised instructions provided by your tattoo artist or advice from a healthcare professional. Piercings require different care—please follow the specific instructions from your piercer.</p>
 </>;
}
