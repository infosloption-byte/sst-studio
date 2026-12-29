/* Shop catalogue. Edit this list to change what is on sale.
   price is in Sri Lankan rupees; leave it null until the studio has set one.
   Replace the drawings in /public/shop with product photos when they are ready. */
export const categories=['T-shirts','Earrings','Nose rings','Aftercare','Merch'] as const;
export type Product={id:string;name:string;category:(typeof categories)[number];description:string;image:string;price:number|null;options?:string[]};

const sizes=['S','M','L','XL','XXL'];
export const products:Product[]=[
  {id:'tee-logo',name:'Studio logo T-shirt',category:'T-shirts',description:'Southern Star tee for everyday wear.',image:'/shop/tee-logo.svg',price:null,options:sizes},
  {id:'tee-ink',name:'Tattoo art T-shirt',category:'T-shirts',description:'Tee with a tattoo-inspired print.',image:'/shop/tee-ink.svg',price:null,options:sizes},
  {id:'studs',name:'Stud earrings',category:'Earrings',description:'Simple studs. Ask us about material and size.',image:'/shop/studs.svg',price:null},
  {id:'hoops',name:'Hoop earrings',category:'Earrings',description:'Classic hoops. Ask us about material and size.',image:'/shop/hoops.svg',price:null},
  {id:'nose-stud',name:'Nose stud',category:'Nose rings',description:'A small, subtle nose stud.',image:'/shop/nose-stud.svg',price:null},
  {id:'nose-ring',name:'Nose ring',category:'Nose rings',description:'A slim ring for a healed nostril piercing.',image:'/shop/nose-ring.svg',price:null},
  {id:'septum',name:'Septum ring',category:'Nose rings',description:'A septum ring for a healed piercing.',image:'/shop/septum.svg',price:null},
  {id:'balm',name:'Tattoo aftercare balm',category:'Aftercare',description:'Use as your artist advises.',image:'/shop/balm.svg',price:null},
  {id:'soap',name:'Gentle fragrance-free wash',category:'Aftercare',description:'For gentle cleaning of fresh ink.',image:'/shop/soap.svg',price:null},
  {id:'sunscreen',name:'Tattoo sunscreen',category:'Aftercare',description:'For healed tattoos only.',image:'/shop/sun.svg',price:null},
  {id:'cap',name:'Studio cap',category:'Merch',description:'Southern Star cap.',image:'/shop/cap.svg',price:null},
  {id:'stickers',name:'Sticker pack',category:'Merch',description:'A set of studio stickers.',image:'/shop/stickers.svg',price:null},
];
