import { work, type Work } from './work';
import { styles } from './styles-data';

export type MediaKind='all'|'photo'|'video';
export type VideoWork=Work & {kind:'video';youtubeId:string};
export type PortfolioMedia=Work & {kind:'photo'|'video';youtubeId?:string};

// Public clips from the official Southern Star Tattoo YouTube channel.
// Subjects and tags are based on the visible channel thumbnails; not unrelated stock footage.
const clips=[
  {id:'NKp5du3jcuk',title:'Elephant portrait',category:'Black & grey',styles:['Realism']},
  {id:'mCIL9J_lLqk',title:'Dates & laurel',category:'Lettering',styles:['Fine line','Ornamental']},
  {id:'p3IX7n70pQA',title:'Delicate script',category:'Lettering',styles:['Fine line']},
  {id:'0SXm5MewG2s',title:'Small sun motif',category:'Minimalist',styles:['Fine line']},
  {id:'6mJWna4lk3w',title:'Tiny skull',category:'Minimalist',styles:['Fine line']},
  {id:'1nHYy99nVqY',title:'Lotus back piece',category:'Ornamental',styles:['Geometric','Fine line']},
  {id:'YVHtGOn_gIU',title:'Bold patchwork',category:'Blackwork',styles:['Traditional','Old School']},
];
export const studioVideos:VideoWork[]=clips.map(c=>({
  id:'clip-'+c.id,title:c.title,alt:c.title+' — studio YouTube video',category:c.category,styles:c.styles,
  src:'https://i.ytimg.com/vi/'+c.id+'/hqdefault.jpg',kind:'video',youtubeId:c.id,
  source:{name:'Southern Star Tattoo · YouTube',href:'https://www.youtube.com/shorts/'+c.id}
}));
export function mixedMedia(photos:Work[]):PortfolioMedia[]{
  const result:PortfolioMedia[]=[];
  const photoItems=photos.map(item=>({...item,kind:'photo' as const}));
  let i=0,j=0;
  while(i<photoItems.length||j<studioVideos.length){
    if(i<photoItems.length)result.push(photoItems[i++]);
    if(i<photoItems.length)result.push(photoItems[i++]);
    if(j<studioVideos.length)result.push(studioVideos[j++]);
  }
  return result;
}
export const portfolioMedia=mixedMedia(work);
export function matchesStyle(item:PortfolioMedia,id:string){
  const name=styles.find(s=>s.id===id)?.name;
  return !!name&&(item.category===name||item.styles?.includes(name)===true);
}
export function filterMedia(items:PortfolioMedia[],selected:string[],kind:MediaKind='all'){
  return items.filter(item=>(kind==='all'||item.kind===kind)&&(!selected.length||selected.some(id=>matchesStyle(item,id))));
}
export function styleOptions(items:PortfolioMedia[],allLabel:string){
  return [{value:'all',label:allLabel,count:items.length},...styles.map(s=>({value:s.id,label:s.name,image:'/'+s.id+'.webp',count:items.filter(item=>matchesStyle(item,s.id)).length}))];
}
