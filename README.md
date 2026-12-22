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
