export type Work = {
  id: string;
  title: string;
  alt: string;
  category: string;
  styles?: string[];
  src: string;
  source: { name: string; href: string };
};

const wanderlog = {
  name: 'Wanderlog',
  href: 'https://wanderlog.com/place/details/10213062/southern-star-tattoo-hikkaduwa',
};

const tripadvisor = {
  name: 'Tripadvisor',
  href: 'https://www.tripadvisor.co.uk/Attraction_Review-g304134-d27430170-Reviews-Southern_Star_Tattoo-Hikkaduwa_Galle_District_Southern_Province.html',
};

export const work: Work[] = [
  {
    id: 'feather-linework',
    title: 'Feather linework',
    alt: 'Flowing fine-line feather tattoo on the back of an upper arm',
    category: 'Fine line',
    src: '/work/feather-linework.jpg',
    source: wanderlog,
  },
  {
    id: 'lion-and-eagle',
    title: 'Lion & eagle',
    alt: 'Black-and-grey lion and eagle tattoo with realistic shading',
    category: 'Black & grey',
    styles: ['Realism'],
    src: '/work/lion-and-eagle.jpg',
    source: tripadvisor,
  },
  {
    id: 'lotus',
    title: 'Lotus & lettering',
    alt: 'Shaded lotus tattoo with small decorative lettering',
    category: 'Lettering',
    styles: ['Fine line', 'Ornamental'],
    src: '/work/lotus.webp',
    source: tripadvisor,
  },
  {
    id: 'swordfish',
    title: 'Swordfish',
    alt: 'Swordfish tattoo with shaded fins and detailed linework',
    category: 'Black & grey',
    src: '/work/swordfish.webp',
    source: tripadvisor,
  },
  {
    id: 'sea-turtle',
    title: 'Sea turtle',
    alt: 'Small sea turtle tattoo on the inner forearm',
    category: 'Fine line',
    styles: ['Minimalist'],
    src: '/work/sea-turtle.webp',
    source: wanderlog,
  },
  {"id": "lotus-dots", "title": "Lotus & dotwork", "alt": "Shaded lotus with dotted halo and flowing linework", "category": "Dotwork", "styles": ["Fine line", "Ornamental"], "src": "/work/lotus-dots.webp", "source": tripadvisor },
  {"id": "ornamental-lotus", "title": "Ornamental lotus", "alt": "Symmetrical lotus and decorative flourishes on the upper back", "category": "Ornamental", "styles": ["Black & grey", "Fine line"], "src": "/work/ornamental-lotus.webp", "source": tripadvisor },
  {"id": "kingfisher", "title": "Bird in flight", "alt": "Detailed bird in flight with geometric lines on an upper arm", "category": "Geometric", "styles": ["Fine line", "Black & grey"], "src": "/work/kingfisher.webp", "source": tripadvisor },
  {"id": "om-symbol", "title": "Om symbol", "alt": "Small black Om symbol at the back of the neck", "category": "Minimalist", "styles": ["Lettering"], "src": "/work/om-symbol.webp", "source": tripadvisor },
  {"id": "ornate-mask", "title": "Ornate mask", "alt": "Detailed black and grey decorative mask on an upper arm", "category": "Ornamental", "styles": ["Black & grey"], "src": "/work/ornate-mask.webp", "source": tripadvisor },
  {"id": "script-and-silhouette", "title": "Script & silhouette", "alt": "Script lettering and a seated silhouette on an arm", "category": "Lettering", "styles": ["Black & grey"], "src": "/work/script-and-silhouette.webp", "source": tripadvisor },
  {
    id: 'turtle-in-colour',
    title: 'Turtle in colour',
    alt: 'Rukshan with a client showing a blue sea turtle thigh tattoo beside its painted reference',
    category: 'Realism',
    src: '/artists/award-stage.webp',
    source: {name:'Southern Star Tattoo',href:'/artists#artist-awards-title'},
  },
];

export const hero = {
  src: '/work/studio-hero.webp',
  alt: 'Illustration of a tattoo machine and a botanical flash sheet on a workbench',
};
