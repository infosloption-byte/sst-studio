import type {MetadataRoute} from 'next';
import {work} from './work';
export default function sitemap():MetadataRoute.Sitemap {return ['', '/work','/tattoo-styles','/piercing','/artists','/studio','/aftercare','/journal','/reviews','/booking',...work.map(w=>'/work/'+w.id)].map(path=>({url:'https://sst-studio-seven.vercel.app'+path}))}
