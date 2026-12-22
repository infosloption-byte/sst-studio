// Server-side only. Never expose owner OAuth credentials to the browser.
import 'server-only';
import { connection } from 'next/server';
import { googleReviewsUrl, reviewSnapshot, type ReviewCollection, type CustomerReview } from './review-data';

const starValues:Record<string,number>={ONE:1,TWO:2,THREE:3,FOUR:4,FIVE:5};
type GoogleReview={
  reviewId?:string; name?:string; reviewer?:{displayName?:string;isAnonymous?:boolean};
  starRating?:string; comment?:string; createTime?:string; updateTime?:string;
  reviewReply?:{comment?:string;updateTime?:string};
};

// https://developers.google.com/my-business/reference/rest/v4/accounts.locations.reviews/list
export async function loadReviews(pageToken?:string, pageSize=20):Promise<ReviewCollection>{
  const {GOOGLE_BUSINESS_ACCOUNT_ID:account,GOOGLE_BUSINESS_LOCATION_ID:location,
    GOOGLE_OAUTH_CLIENT_ID:client,GOOGLE_OAUTH_CLIENT_SECRET:secret,GOOGLE_OAUTH_REFRESH_TOKEN:refresh}=process.env;
  const config=[account,location,client,secret,refresh];
  if(!config.every(Boolean))return reviewSnapshot;
  await connection(); // Retrieve on demand once owner authorization is configured.
  if(!/^\d+$/.test(account!)||!/^\d+$/.test(location!)||(pageToken&&pageToken.length>2048))return {...reviewSnapshot,unavailable:true};
  try{
    const tokenResponse=await fetch('https://oauth2.googleapis.com/token',{
      method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},
      body:new URLSearchParams({client_id:client!,client_secret:secret!,refresh_token:refresh!,grant_type:'refresh_token'}),
      cache:'no-store',signal:AbortSignal.timeout(5000)
    });
    if(!tokenResponse.ok)throw new Error('Authorization unavailable');
    const {access_token}=await tokenResponse.json() as {access_token?:string};
    if(!access_token)throw new Error('Authorization unavailable');
    const url=new URL('https://mybusiness.googleapis.com/v4/accounts/'+account+'/locations/'+location+'/reviews');
    url.searchParams.set('pageSize',String(Math.min(50,Math.max(1,pageSize))));
    url.searchParams.set('orderBy','updateTime desc');
    if(pageToken)url.searchParams.set('pageToken',pageToken);
    const response=await fetch(url,{headers:{Authorization:'Bearer '+access_token},cache:'no-store',signal:AbortSignal.timeout(6000)});
    if(!response.ok)throw new Error('Review feed unavailable');
    const data=await response.json() as {averageRating?:number;totalReviewCount?:number;nextPageToken?:string;reviews?:GoogleReview[]};
    if(typeof data.averageRating!=='number'||data.averageRating<0||data.averageRating>5||!Number.isSafeInteger(data.totalReviewCount)||data.totalReviewCount!<0)throw new Error('Invalid review response');
    const reviews:CustomerReview[]=(data.reviews??[]).filter(r=>r.starRating&&starValues[r.starRating]).map((r,i)=>({
      id:r.reviewId??r.name??'review-'+i,author:r.reviewer?.isAnonymous?'Google reviewer':r.reviewer?.displayName||'Google reviewer',
      rating:starValues[r.starRating!],date:r.createTime??r.updateTime??'',text:r.comment??'',source:googleReviewsUrl,
      ...(r.reviewReply?.comment?{reply:{text:r.reviewReply.comment,date:r.reviewReply.updateTime??''}}:{})
    }));
    return {mode:'connected',rating:data.averageRating,total:data.totalReviewCount!,reviews,checkedAt:new Date().toISOString(),nextPageToken:data.nextPageToken};
  }catch{
    // The public site remains available if authorization expires or Google is down.
    return {...reviewSnapshot,unavailable:true};
  }
}
