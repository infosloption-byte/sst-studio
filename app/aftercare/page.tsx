import {PageSeoJsonLd} from '../page-seo-json-ld';
import {pageMetadata} from '../seo';
import {PageHeading,Locations} from '../components';

export const metadata=pageMetadata("/aftercare", "Tattoo Aftercare Guide", "Read Southern Star Tattoo’s general guide to new tattoo care, gentle cleaning, healing, what to avoid, warning signs and long-term sun protection.", "/work/lotus.webp");

const steps=[
  {number:'01',title:'Keep the covering on as advised',body:'Your artist will choose a suitable covering for your tattoo and explain when and how to remove it. Different dressings have different wear times. Follow the exact instructions you were given; do not remove or replace a second-skin style film early unless your artist tells you to, or it leaks, becomes uncomfortable or causes a reaction.'},
  {number:'02',title:'Wash your hands first',body:'Always wash your hands with soap and water before touching your fresh tattoo. Only touch it when you are cleaning it or applying the aftercare product recommended by your artist.'},
  {number:'03',title:'Clean gently',body:'Once your artist says the covering can come off, gently wash the tattoo with clean, lukewarm water and a mild, fragrance-free soap. Use your clean fingertips—never a scrub, sponge or rough cloth. Rinse away soap and residue without directing a hard stream at the area.'},
  {number:'04',title:'Pat dry, don’t rub',body:'Carefully pat the tattoo dry with a fresh, clean paper towel or allow it to air-dry. Do not rub it with a bath towel. Keep clothing and bedding that touch the area clean.'},
  {number:'05',title:'Use a light layer of aftercare',body:'When the skin is dry, apply only a thin layer of the fragrance-free moisturiser or aftercare product your artist recommends. A heavy coating can irritate the area. Follow your artist’s advice on how often to apply it.'},
  {number:'06',title:'Let the skin heal naturally',body:'Some tenderness, mild redness, a little clear fluid, itching and light flaking can happen as a tattoo heals. Healing varies with the size, placement and your skin. Keep the area clean, wear loose clothing and let flakes or scabs fall away on their own.'}
];
const avoid=[
  {number:'01',title:'Don’t pick or scratch',body:'Never scratch, pick, peel or pull at scabs and flaking skin. Let them fall away naturally to avoid damaging the healing skin and finished artwork.'},
  {number:'02',title:'Avoid soaking',body:'Do not soak in baths, swimming pools, the sea, lakes or hot tubs until the tattoo has fully healed. Short showers are fine; avoid prolonged water immersion.'},
  {number:'03',title:'Keep it out of the sun',body:'Avoid direct sunlight and sunbeds while the tattoo is fresh. Do not apply sunscreen to an open or healing tattoo. Once fully healed, use broad-spectrum SPF 30 or higher.'},
  {number:'04',title:'No friction or scrubbing',body:'Do not exfoliate, shave over or scrub the area. Avoid tight clothing and activities that repeatedly rub the tattoo while the skin is healing.'},
  {number:'05',title:'Skip harsh products',body:'Do not use alcohol, hydrogen peroxide, antiseptics, fragranced lotions, unapproved oils or home remedies on the healing tattoo.'},
  {number:'06',title:'Don’t over-treat it',body:'Avoid thick layers of ointment and do not use antibiotic creams unless a healthcare professional advises you to.'},
  {number:'07',title:'Don’t re-cover it yourself',body:'Do not re-bandage the tattoo or apply a different adhesive film unless your artist has specifically instructed you to.'}
];
const sunCare=[
  {number:'01',title:'Protect it from UV',body:'Once fully healed, apply broad-spectrum, water-resistant SPF 30 or higher whenever the tattoo will be exposed to sunlight. Reapply as directed on the product label, especially after swimming or sweating.'},
  {number:'02',title:'Keep skin moisturised',body:'Use a gentle moisturiser when the skin feels dry. Healthy, comfortable skin helps your tattoo look its best.'},
  {number:'03',title:'Be mindful in the sun',body:'Seek shade during the strongest sunlight and use clothing to cover your tattoo when practical. Sunscreen is an extra layer of protection, not a reason to stay in the sun for longer.'},
  {number:'04',title:'Expect natural changes',body:'All tattoos can soften or fade gradually over time. Good sun protection and everyday skin care can help preserve the appearance of your artwork.'}
];
export default function Aftercare(){
 return <>
    <PageSeoJsonLd path="/aftercare" name={metadata.title} description={metadata.description}/>
  <PageHeading label="Your tattoo · Aftercare guide" title={["Fresh ink.","Care that lasts."]} description="Your tattoo is fresh artwork and healing skin. A little care, consistency and patience will help protect it while it heals." href="#aftercare-studios" cta="Contact your studio"/>
  <section className="aftercare-intro shell">
   <div className="aftercare-intro-heading"><p className="eyebrow">Before you begin · A note from our artists</p><h2>Good aftercare<br/><span>starts with you.</span></h2></div>
   <div className="aftercare-intro-content"><p className="aftercare-lead">Your artist’s instructions always come first.</p><p>Every tattoo and every person heals a little differently. The right routine can depend on the size and placement of your tattoo, your skin and the protective covering used during your appointment.</p><div className="aftercare-intro-note"><span aria-hidden="true">✳</span><p><strong>Keep your instructions close.</strong> Follow the personalised advice from your Southern Star artist, especially when removing second-skin or adhesive dressings. Use this page as a general guide—not a replacement for your artist’s advice or medical care.</p></div></div>
  </section>
  <section className="aftercare-steps shell">
   <div className="aftercare-section-heading"><p className="eyebrow">The daily routine</p><h2>What you <span>should do.</span></h2><p>Keep it simple. Clean hands, gentle washing and a light touch make a difference.</p><div className="aftercare-steps-stamp"><span aria-hidden="true">✓</span><p><strong>Gentle hands.</strong><br/>Clean, dry and lightly moisturised.</p></div></div>
   <div className="aftercare-step-grid">{steps.map(step=><article className="aftercare-step-card" key={step.number}><div className="aftercare-step-card-top"><span>{step.number}</span><span aria-hidden="true">✓</span></div><h3>{step.title}</h3><p>{step.body}</p></article>)}</div>
  </section>
  <section className="aftercare-donts">
   <div className="shell aftercare-donts-inner"><div className="aftercare-section-heading"><p className="eyebrow">Protect your new tattoo</p><h2>What you <span>shouldn’t do.</span></h2><p>Small habits can make a big difference. Avoid these while the tattoo is healing and the skin has not fully recovered.</p><div className="aftercare-donts-stamp"><span aria-hidden="true">×</span><p><strong>Hands off.</strong><br/>Let your skin heal at its own pace.</p></div></div>
    <div className="aftercare-dont-grid">{avoid.map(item=><article className="aftercare-dont-card" key={item.number}><div className="aftercare-dont-card-top"><span>{item.number}</span><span aria-hidden="true">×</span></div><h3>{item.title}</h3><p>{item.body}</p></article>)}</div>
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
   <div className="aftercare-sun-heading"><p className="eyebrow">After it has healed · Long-term care</p><h2>Keep your ink<br/><span>looking its best.</span></h2><p>Your aftercare doesn’t end when the peeling stops. A few simple habits can help protect your artwork for years to come.</p></div>
   <div className="aftercare-sun-content"><div className="aftercare-sun-feature"><span className="aftercare-sun-icon" aria-hidden="true">☼</span><div><strong>Make SPF part of your routine</strong><p>UV exposure can fade tattoo pigments over time. Once the skin is completely healed, protect exposed tattoos with broad-spectrum, water-resistant SPF 30 or higher.</p></div></div><div className="aftercare-sun-tips">{sunCare.map(item=><article className="aftercare-sun-tip" key={item.number}><span>{item.number}</span><div><h3>{item.title}</h3><p>{item.body}</p></div></article>)}</div></div>
  </section>
  <section className="aftercare-contact">
   <div className="shell"><div className="aftercare-contact-heading"><div><p className="eyebrow">We’re here to help</p><h2>Questions about<br/><span>your healing?</span></h2></div><p>For advice about the covering or the instructions given during your appointment, contact the Southern Star location where you were tattooed.</p></div><div id="aftercare-studios"><Locations service="tattoo aftercare"/></div></div>
  </section>
  <p className="aftercare-disclaimer shell">This guide is general educational information for tattoo aftercare. It is not a diagnosis or a substitute for the personalised instructions provided by your tattoo artist or advice from a healthcare professional. Piercings require different care—please follow the specific instructions from your piercer.</p>
 </>;
}
