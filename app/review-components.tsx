import Link from 'next/link';
import { SectionHeading } from './components';
import { googleReviewsUrl, writeReviewUrl, googleReviewPolicy, reviewDate, type CustomerReview, type ReviewCollection } from './review-data';
import { loadReviews } from './reviews-source';

function Stars({rating}:{rating:number}){
  return <span className="review-stars" role="img" aria-label={rating.toFixed(1)+' out of 5 stars'}>{Array.from({length:5},(_,i)=><span aria-hidden="true" className={rating>=i+1?'filled':''} key={i}>★</span>)}</span>
}
export function RatingPanel({data}:{data:ReviewCollection}){
  return <aside className="rating-panel">
    <div className="google-label">Google Maps <span>· Hikkaduwa</span></div>
    <div className="rating-number"><strong>{data.rating.toFixed(1)}</strong><span>/ 5</span></div>
    <Stars rating={data.rating}/>
    <p>{data.total.toLocaleString('en-US')} Google reviews</p>
    <p className="rating-updated">{data.mode==='snapshot'?'Rating checked':'Rating retrieved'} {reviewDate(data.checkedAt)}{data.unavailable?' · live feed unavailable':''}</p>
    <a className="button" href={googleReviewsUrl}>Read on Google ↗</a>
    <a className="underlink" href={writeReviewUrl}>Write a review ↗</a>
  </aside>
}
export function ReviewCard({review}:{review:CustomerReview}){
  return <article className="review-card">
    <div className="review-author"><span className="review-avatar" aria-hidden="true">{review.author.split(/\s+/).slice(0,2).map(s=>s[0]).join('').toUpperCase()}</span><div><strong>{review.author}</strong><time dateTime={review.date}>{reviewDate(review.date)}</time></div><span className="review-google">Google</span></div>
    <Stars rating={review.rating}/>
    <p className="review-text">{review.text||'Rating only — no written comment.'}</p>
    {review.reply&&<div className="review-reply"><strong>Response from Southern Star Tattoo</strong><time dateTime={review.reply.date}>{reviewDate(review.reply.date)}</time><p>{review.reply.text}</p></div>}
    <a className="review-source" href={review.source}>{review.summary?'Review summary · indexed by Wanderlog':'View on Google Maps'} ↗</a>
  </article>
}
export function ReviewDisclosure({data}:{data:ReviewCollection}){
  return <p className="review-disclosure">{data.mode==='snapshot'?'Selected summaries of publicly indexed Google reviews. Open Google Maps for the original reviews, the complete list and the latest rating.':'Reviews from the Hikkaduwa studio’s Google Business Profile, displayed in Google’s last-updated order.'} <a href={googleReviewPolicy}>Google review policy ↗</a></p>
}
export async function HomeReviews(){
  const data=await loadReviews(undefined,3);
  return <section className="shell feature-block home-reviews" id="reviews">
    <SectionHeading title={<>Client voices<span>.</span></>} description="Discover what clients say about their experience at Southern Star Tattoo in Hikkaduwa, from the first conversation to the finished piece." href="/reviews" cta="Explore our reviews"/>
    <div className="home-reviews-grid">
      <RatingPanel data={data}/>
      <div className="review-highlights">{data.reviews.slice(0,3).map(r=><ReviewCard review={r} key={r.id}/>)}</div>
    </div>
    <ReviewDisclosure data={data}/>
  </section>
}
