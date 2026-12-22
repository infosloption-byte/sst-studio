# Southern Star Tattoo

A Next.js portfolio for the Hikkaduwa and Kadawatha tattoo and piercing studios.

## Local development

Use Node.js 20.9 or newer. Run `npm ci` and `npm run dev` to open the site at http://localhost:3000.
Run `npm run build` for a production build.

Studio addresses, links and booking numbers are in `app/studio.ts`.
Portfolio images are stored in `public/work`, with titles, descriptions and source links in `app/work.ts`.
The hero image is an original generated illustration. Barlow Condensed is distributed under the license in `public/barlow-condensed-OFL.txt`.

## Tattoo styles and media credits

The 14-style catalogue lives in `app/styles-data.ts`; each style illustration is served locally from `public/<style-id>.webp`. Black & grey, Fine line and Old School use generated illustrations. The remaining style-reference illustrations were supplied via the Soulmarks tattoo-types assets (https://soulmarks-tattoos.vercel.app/assets/tattoo-types/). These examples describe styles and are not presented as finished studio tattoos.

The six additional finished-work photographs and the studio interior photograph were sourced from the public Southern Star Tattoo Hikkaduwa Tripadvisor listing (https://www.tripadvisor.com/Attraction_Review-g304134-d27430170-Reviews-Southern_Star_Tattoo-Hikkaduwa_Galle_District_Southern_Province.html). Their source links are shown in project details and the studio panel. Confirm client/media usage clearance when replacing or publishing official studio photography.

## Google reviews

The Hikkaduwa rating shown by default (5.0/5, 266 reviews) was checked on 22 December 2026 against the matching Google Maps listing, place ID `ChIJdzwlmsZ34ToRMQFbQ9uiTRE`. The site labels the snapshot date and links directly to the current listing. Review highlights are individually attributed **summaries**, not verbatim quotes or an all-review export; their public index sources are linked on each card.

To enable the full paginated review list and current rating, the business owner must authorize an approved Google Business Profile API project for the verified Hikkaduwa location. Set these **server-side** production environment variables in Vercel (never commit secrets or use NEXT_PUBLIC_ prefixes):

- `GOOGLE_BUSINESS_ACCOUNT_ID`: numeric Business Profile account ID.
- `GOOGLE_BUSINESS_LOCATION_ID`: numeric verified Hikkaduwa Business Profile location ID (not the Maps place ID).
- `GOOGLE_OAUTH_CLIENT_ID`, `GOOGLE_OAUTH_CLIENT_SECRET`, `GOOGLE_OAUTH_REFRESH_TOKEN`: OAuth client credentials and a refresh token authorized for `https://www.googleapis.com/auth/business.manage`.

Redeploy after configuring the variables. The site retrieves reviews on demand (20 per page, 3 on the homepage), includes their author, rating, date, text and owner reply where available, and follows Google's returned page token. No reviews are permanently cached or scraped. If the authorization is missing or fails, the dated public snapshot and source links remain visible. The public Places API alone returns at most five reviews and is not sufficient for this complete list.

Reference: https://developers.google.com/my-business/reference/rest/v4/accounts.locations.reviews/list

## Mixed galleries
Both Work and Tattoo Styles use an illustrated multi-select rail on desktop/tablet and a compact multi-select dialog on mobile. Selected styles use OR matching (an item matching any selected style appears once). Photo and video filters are independent. Seven curated clips use the official Southern Star Tattoo YouTube channel rather than downloaded/rehosted video; play in a privacy-enhanced iframe on demand, with an original-source link. Clip tags describe the visible tattoo thumbnails. Add or update clips in `app/portfolio-media.ts`. Images still use the existing project pages.

## Interior layout and work details
All nine main interior pages share an editorial two-line headline. The homepage uses local monochrome social platform marks and two clearly separated destination cards with directions, click-to-call, and WhatsApp. The global booking CTA includes the official social channels. All 18 portfolio items have individual detail routes, with style links, source attribution, related work, previous/next navigation, and style-prefilled booking. Photos retain their original aspect ratio and open in an accessible enlarge dialog. Videos load the official YouTube embed only after the visitor chooses play.
