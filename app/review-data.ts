export const googlePlaceId='ChIJdzwlmsZ34ToRMQFbQ9uiTRE';
export const googleReviewsUrl='https://www.google.com/maps/place/Southern+Star+Tattoo+-+Hikkaduwa/@6.1316973,80.098919,17z/data=!4m8!3m7!1s0x3ae177c69a253c77:0x114da2db435b0131!8m2!3d6.131692!4d80.1014939!9m1!1b1!16s%2Fg%2F11tt8bcq16';
export const writeReviewUrl='https://search.google.com/local/writereview?placeid='+googlePlaceId;
export const googleReviewPolicy='https://support.google.com/contributionpolicy/answer/7400114';
const english='https://wanderlog.com/place/details/10213062';
const german='https://wanderlog.com/de/place/details/10213062/southern-star-tattoo-hikkaduwa';

export type CustomerReview={
  id:string; author:string; rating:number; date:string; text:string;
  source:string; summary?:boolean; reply?:{text:string;date:string};
};
export type ReviewCollection={
  mode:'snapshot'|'connected'; rating:number; total:number; checkedAt:string;
  reviews:CustomerReview[]; nextPageToken?:string; unavailable?:boolean;
};

// Rating/count verified against the matching public Maps listing on 2026-12-22.
// These are paraphrases of attributed Google reviews indexed by Wanderlog,
// not quotes, a complete export, or an automatically refreshed Google feed.
export const reviewSnapshot:ReviewCollection={
  mode:'snapshot',rating:5,total:266,checkedAt:'2026-12-22',
  reviews:[
    {id:'gareth-w',author:'Gareth W',rating:5,date:'2025-08-03',text:'Appreciated the welcoming studio, collaborative design process and attention to the reference details. Would return on another visit to Sri Lanka.',source:english,summary:true},
    {id:'yanquiel-g',author:'Yanquiel G',rating:5,date:'2025-05-01',text:'Loved the elephant and sea turtle tattoos, praising the patient artist, comfortable atmosphere and careful detail in both designs.',source:english,summary:true},
    {id:'omar-m',author:'Omar M',rating:5,date:'2025-04-07',text:'Highlighted the professional team, clean workspace, detailed design, precise lines, shading and smooth healing experience.',source:english,summary:true},
    {id:'alessandro-c',author:'Alessandro C',rating:5,date:'2024-08-24',text:'Visited after a recommendation from his partner and appreciated the clean studio, professional materials and friendly owner.',source:english,summary:true},
    {id:'kirat-t',author:'Kirat T',rating:5,date:'2024-08-11',text:'Found the pre-appointment Instagram communication accommodating and appreciated the artists’ skill and the studio’s cleanliness.',source:english,summary:true},
    {id:'rica-b',author:'Rica B',rating:5,date:'2025-11-20',text:'Valued the friendly team, clean environment and flexible appointment planning. Felt the quality offered good value compared with Germany.',source:german,summary:true},
    {id:'eileen-j',author:'Eileen J',rating:5,date:'2025-11-14',text:'Had two small fine-line tattoos and felt comfortable with the hygienic, careful work. Would visit again.',source:german,summary:true},
    {id:'elisabeth-l',author:'Elisabeth L',rating:5,date:'2025-09-24',text:'Visited spontaneously with her husband. Both ended up getting three tattoos and praised the clean work, results and value.',source:german,summary:true},
    {id:'lia-l',author:'Lia L',rating:5,date:'2025-09-21',text:'Enjoyed the relaxed atmosphere and kind team, and was especially happy that the tattoo exceeded her expectations.',source:german,summary:true},
    {id:'elisabeth-k',author:'Elisabeth K',rating:5,date:'2025-08-27',text:'Found it easy to arrange a spontaneous appointment, and praised the friendly professional artist and excellent work.',source:german,summary:true},
  ].sort((a,b)=>b.date.localeCompare(a.date))
};

export function reviewDate(date:string){
  const d=new Date(date);
  return Number.isNaN(d.valueOf())?'':new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(d);
}
