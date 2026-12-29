import type {PortfolioMedia} from '../../portfolio-media';
import {absoluteUrl,siteName} from '../../seo';

export function ProjectJsonLd({item}:{item:PortfolioMedia}){
  const url=absoluteUrl('/work/'+item.id);
  const description=item.kind==='photo' ? item.alt : item.title+' — tattoo video from '+siteName+' in Sri Lanka.';
  const media=item.kind==='video' ? {
    '@type':'VideoObject','@id':url+'#video',name:item.title,description,
    uploadDate:item.uploadDate,thumbnailUrl:absoluteUrl(item.src),embedUrl:'https://www.youtube-nocookie.com/embed/'+item.youtubeId,
    url:item.source.href,publisher:{'@id':absoluteUrl('/#organization')},inLanguage:'en',
  } : {
    '@type':'ImageObject','@id':url+'#image',name:item.title,caption:item.alt,description,
    contentUrl:absoluteUrl(item.src),creator:{'@id':absoluteUrl('/#organization')},
  };
  const graph={'@context':'https://schema.org','@graph':[
    {'@type':'WebPage','@id':url+'#webpage',url,name:item.title+' | '+siteName,description,
      isPartOf:{'@id':absoluteUrl('/#website')},mainEntity:{'@id':item.kind==='video'?url+'#video':url+'#image'},
      breadcrumb:{'@id':url+'#breadcrumb'},inLanguage:'en'},
    media,
    {'@type':'BreadcrumbList','@id':url+'#breadcrumb','itemListElement':[
      {'@type':'ListItem',position:1,name:'Home',item:absoluteUrl('/')},
      {'@type':'ListItem',position:2,name:'Portfolio',item:absoluteUrl('/work')},
      {'@type':'ListItem',position:3,name:item.title,item:url},
    ]},
  ]};
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph).replace(/</g,'\\u003c')}}/>;
}