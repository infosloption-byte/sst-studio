import type { PortfolioMedia } from './portfolio-media';

export const piercings = [
  { id:'lobe', name:'Ear lobe', signature:'The classic starting point', description:'A piercing through the soft lower part of the ear. It suits studs and rings, and works well on its own or as part of a stacked set.' },
  { id:'helix', name:'Helix', signature:'Upper ear rim', description:'Placed through the cartilage on the outer rim of the upper ear. Wear it as a single piece or plan several along the curve.' },
  { id:'tragus', name:'Tragus', signature:'Small and close', description:'Placed through the small flap of cartilage in front of the ear canal. A neat spot for a small stud.' },
  { id:'conch', name:'Conch', signature:'Centre of the ear', description:'Placed through the broad cup of cartilage in the middle of the ear, where a stud or a larger ring can stand out.' },
  { id:'daith', name:'Daith', signature:'Inner fold', description:'Placed through the innermost fold of cartilage above the ear canal. Your ear shape affects whether it is suitable.' },
  { id:'industrial', name:'Industrial', signature:'Two points, one bar', description:'Two cartilage piercings joined by a single straight bar across the upper ear. It depends on the shape of your ear.' },
  { id:'nostril', name:'Nostril', signature:'A subtle accent', description:'Placed on the side of the nose. Choose a fine stud for a quiet detail or talk about moving to a ring later.' },
  { id:'septum', name:'Septum', signature:'Centred and versatile', description:'Placed through the soft tissue between the nostrils, worn with a ring or curved bar.' },
  { id:'eyebrow', name:'Eyebrow', signature:'Frames the eye', description:'A surface placement through the brow, usually worn with a small curved bar. Position is matched to your face.' },
  { id:'lip', name:'Lip', signature:'Many placements', description:'Covers placements around the mouth, worn as studs or rings. Discuss the position with your teeth and gums in mind.' },
  { id:'tongue', name:'Tongue', signature:'Hidden or shown', description:'Usually placed near the centre of the tongue with a straight bar. Ask about fit and looking after your teeth.' },
  { id:'navel', name:'Navel', signature:'Body jewellery favourite', description:'Placed through the skin at the rim of the belly button, usually with a curved bar. Your anatomy affects the placement.' },
];

// Add the studio's own piercing photos and videos here; the page shows them automatically.
// Put image files in public/piercing/work/ and set category to a piercing name from the list above.
export const piercingMedia: PortfolioMedia[] = [];
