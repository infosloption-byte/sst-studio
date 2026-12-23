import {absoluteUrl,siteName} from './seo';

type Props={
  path:string;
  name:string;
  description:string;
  entity?:Record<string,unknown>;
};

export function PageSeoJsonLd({path,name,description,entity}:Props){
  const url=absoluteUrl(path);
  const graph={
    '@context':'https://schema.org',
    '@graph':[
      {
        '@type':'WebPage',
        '@id':url+'#webpage',
        url,
        name,
        description,
        isPartOf:{'@id':absoluteUrl('/#website')},
        ...(entity?{mainEntity:{'@id':url+'#main-entity'}}:{}),
        breadcrumb:{'@id':url+'#breadcrumb'},
        inLanguage:'en',
      },
      ...(entity?[{...entity,'@id':url+'#main-entity',url}]:[]),
      {
        '@type':'BreadcrumbList',
        '@id':url+'#breadcrumb',
        itemListElement:[
          {'@type':'ListItem',position:1,name:'Home',item:absoluteUrl('/')},
          {'@type':'ListItem',position:2,name,item:url},
        ],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph).replace(/</g,'\\u003c')}}/>;
}
