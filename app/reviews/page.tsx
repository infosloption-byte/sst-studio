import {PageSeoJsonLd} from '../page-seo-json-ld';
import {pageMetadata} from '../seo';
import Link from 'next/link';
import { PageHeading } from '../components';
import { RatingPanel, ReviewCard, ReviewDisclosure } from '../review-components';
import { googleReviewsUrl } from '../review-data';
import { loadReviews } from '../reviews-source';

export const metadata=pageMetadata("/reviews", "Hikkaduwa Tattoo Studio Reviews", "Read client review highlights about tattoo and piercing experiences at Southern Star Tattoo in Hikkaduwa. Visit the official Google listing for the full review information.", "/studio/hikkaduwa-entrance.webp");

export default async function ReviewsPage({searchParams}:{searchParams:Promise<{pageToken?:string|string[]}>}){
  const {pageToken}=await searchParams;
  const token=typeof pageToken==='string'?pageToken:undefined;
  const data=await loadReviews(token);
  return <>
    <PageSeoJsonLd path="/reviews" name={metadata.title} description={metadata.description}/>
    <PageHeading label="Southern Star Tattoo · Hikkaduwa" title={["Real people.","Real stories."]} description="Hear from our clients about their tattoo and piercing experiences. Explore ratings, feedback and stories shared on our Hikkaduwa Google listing." href={googleReviewsUrl} cta="See all reviews on Google"/>
    <section className="shell reviews-page" aria-label="Google reviews">
      <div className="reviews-overview"><RatingPanel data={data}/><div className="reviews-list">
        <div className="reviews-list-head"><h2>{data.mode==='connected'?'Google reviews':'Review highlights'}<span>.</span></h2><span>{data.mode==='snapshot'?data.reviews.length+' selected summaries':data.reviews.length+' reviews on this page'}</span></div>
        {data.reviews.length?<div className="reviews-card-grid">{data.reviews.map(r=><ReviewCard key={r.id} review={r}/>)}</div>:<p>No reviews to display on this page.</p>}
        <div className="review-pagination">
          {token&&<Link className="button outline" href="/reviews">First page</Link>}
          {data.nextPageToken&&<Link className="button" href={'/reviews?pageToken='+encodeURIComponent(data.nextPageToken)}>Next reviews ↗</Link>}
          <a className="underlink" href={googleReviewsUrl}>View complete Google listing ↗</a>
        </div>
        <ReviewDisclosure data={data}/>
      </div></div>
    </section>
  </>
}
