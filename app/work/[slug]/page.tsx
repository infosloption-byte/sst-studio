import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {portfolioMedia} from '../../portfolio-media';
import {styles} from '../../styles-data';
import {HeadingCopy,SectionHeading,TwoLineTitle,type TitleLines} from '../../components';
import {MediaGrid} from '../../media-gallery';
import {DetailMedia} from './detail-media';

type Props={params:Promise<{slug:string}>};

const subtitle:Record<string,string>={
  'feather-linework':'In delicate detail.',
  'lion-and-eagle':'Through light and shadow.',
  'lotus':'In balanced lines.',
  'swordfish':'In flowing lines.',
  'sea-turtle':'In fine detail.',
  'lotus-dots':'Pattern and precision.',
  'ornamental-lotus':'In graceful symmetry.',
  'kingfisher':'Lines in motion.',
  'om-symbol':'In simple lines.',
  'ornate-mask':'Depth and contrast.',
  'script-and-silhouette':'Words in ink.',
  'clip-NKp5du3jcuk':'Depth and detail.',
  'clip-mCIL9J_lLqk':'Lines and lettering.',
  'clip-p3IX7n70pQA':'Words in ink.',
  'clip-0SXm5MewG2s':'In simple lines.',
  'clip-6mJWna4lk3w':'Small but bold.',
  'clip-1nHYy99nVqY':'In balanced detail.',
  'clip-YVHtGOn_gIU':'Shapes and contrast.',
};

export const generateStaticParams=()=>portfolioMedia.map(item=>({slug:item.id}));
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug}=await params;
  const item=portfolioMedia.find(w=>w.id===slug);
  return item?{title:item.title,description:item.alt,alternates:{canonical:'/work/'+item.id},openGraph:{images:[item.src]}}:{title:'Project not found'};
}

export default async function Project({params}:Props){
  const {slug}=await params;
  const index=portfolioMedia.findIndex(w=>w.id===slug);
  if(index<0)notFound();
  const item=portfolioMedia[index],names=new Set([item.category,...(item.styles??[])]);
  const tags=styles.filter(style=>names.has(style.name));
  const primary=styles.find(style=>style.name===item.category);
  const related=portfolioMedia.filter(w=>w.id!==slug).map(w=>({w,score:[w.category,...(w.styles??[])].filter(name=>names.has(name)).length})).sort((a,b)=>b.score-a.score).slice(0,4).map(({w})=>w);
  const previous=portfolioMedia[(index-1+portfolioMedia.length)%portfolioMedia.length];
  const next=portfolioMedia[(index+1)%portfolioMedia.length];
  const lines:TitleLines=[item.title+'.',subtitle[slug]??'In closer detail.'];
  return <div className="shell project-detail-page">
    <nav className="detail-breadcrumb" aria-label="Breadcrumb"><Link href="/work">← All work</Link><span aria-hidden="true">/</span><span aria-current="page">{item.title}</span></nav>
    <header className="detail-heading heading-row">
      <div className="heading-title"><TwoLineTitle lines={lines}/></div>
      <HeadingCopy description={item.kind==='photo'?item.alt+'.':'Explore this tattoo in motion from the official Southern Star Tattoo video channel.'} href={primary?'/tattoo-styles#'+primary.id:'/tattoo-styles'} cta={'Explore '+item.category.toLowerCase()}/>
    </header>
    <section className="detail-showcase" aria-label="Featured tattoo">
      <DetailMedia item={item}/>
      <aside className="detail-information">
        <div><h2>Style &amp; inspiration<span>.</span></h2><div className="detail-tags">{tags.map(s=><Link key={s.id} href={'/tattoo-styles#'+s.id}>{s.name} <span aria-hidden="true">↗</span></Link>)}</div></div>
        {primary&&<p>{primary.description}</p>}
        <div className="detail-booking"><h3>Make it yours<span>.</span></h3><p>Like this approach? Share your inspiration, preferred placement and approximate size with our artists to start planning your own tattoo.</p><Link className="button" href={'/booking'+(primary?'?style='+primary.id:'')}>Discuss your tattoo ↗</Link><Link className="underlink" href="/studio">Choose a studio ↗</Link></div>
      </aside>
    </section>
    <nav className="detail-project-nav" aria-label="Browse portfolio">
      <Link href={'/work/'+previous.id}><span className="detail-nav-arrow" aria-hidden="true">←</span><span><small>Previous work</small><strong>{previous.title}</strong></span></Link>
      <Link href={'/work/'+next.id}><span><small>Next work</small><strong>{next.title}</strong></span><span className="detail-nav-arrow" aria-hidden="true">→</span></Link>
    </nav>
    <section className="detail-related" aria-label="Related work">
      <SectionHeading title={<>More to explore<span>.</span></>} description="Discover related tattoos and studio videos, with more ideas for your next piece." href="/work" cta="View full portfolio"/>
      <MediaGrid items={related}/>
    </section>
  </div>
}
