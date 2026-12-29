import type { MetadataRoute } from 'next';
import { portfolioMedia } from './portfolio-media';
import { siteUrl, absoluteUrl } from './seo';

const staticRoutes: Array<{path:string;priority:number;changeFrequency:MetadataRoute.Sitemap[number]['changeFrequency']}> = [
  {path:'/',priority:1,changeFrequency:'weekly'},
  {path:'/work',priority:0.9,changeFrequency:'weekly'},
  {path:'/tattoo',priority:0.8,changeFrequency:'monthly'},
  {path:'/piercing',priority:0.8,changeFrequency:'monthly'},
  {path:'/shop',priority:0.7,changeFrequency:'weekly'},
  {path:'/booking',priority:0.8,changeFrequency:'monthly'},
  {path:'/studio',priority:0.7,changeFrequency:'monthly'},
  {path:'/artists',priority:0.7,changeFrequency:'monthly'},
  {path:'/aftercare',priority:0.6,changeFrequency:'yearly'},
  {path:'/journal',priority:0.6,changeFrequency:'monthly'},
  {path:'/reviews',priority:0.6,changeFrequency:'weekly'},
];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages:MetadataRoute.Sitemap=staticRoutes.map(({path,priority,changeFrequency})=>({
    url:siteUrl+path,
    priority,
    changeFrequency,
  }));
  const projects:MetadataRoute.Sitemap=portfolioMedia.map(item=>({
    url:siteUrl+'/work/'+item.id,
    priority:0.6,
    changeFrequency:'yearly',
    images:[absoluteUrl(item.src)],
  }));
  return [...pages,...projects];
}
