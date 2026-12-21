export type Work = {
  id: string;
  title: string;
  alt: string;
  category: string;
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
    src: '/work/lion-and-eagle.jpg',
    source: tripadvisor,
  },
  {
    id: 'lotus',
    title: 'Lotus & lettering',
    alt: 'Shaded lotus tattoo with small decorative lettering',
    category: 'Botanical',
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
    src: '/work/sea-turtle.webp',
    source: wanderlog,
  },
];

export const hero = {
  src: '/work/studio-hero.webp',
  alt: 'Illustration of a tattoo machine and a botanical flash sheet on a workbench',
};
