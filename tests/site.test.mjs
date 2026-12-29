import test from 'node:test';
import assert from 'node:assert/strict';

const base=process.env.TEST_URL || 'http://localhost:3000';
const get=async path=>{
  const response=await fetch(new URL(path,base),{redirect:'manual'});
  assert.equal(response.status,200,path);
  return response;
};

test('public routes, image URLs, response headers, metadata and JSON-LD',async t=>{
  const xml=await (await get('/sitemap.xml')).text();
  const pages=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]));
  const images=[...xml.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map(m=>new URL(m[1]));
  const origin=pages[0].origin;
  const paths=new Set(pages.map(p=>p.pathname));
  assert.equal(paths.size,pages.length);
  for(const path of ['/','/shop','/booking','/studio','/artists','/work','/piercing','/tattoo','/reviews','/journal','/aftercare']) assert.ok(paths.has(path),path);
  assert.equal(images.length,pages.filter(p=>p.pathname.startsWith('/work/')).length);
  assert.ok(images.some(i=>i.hostname==='i.ytimg.com'));
  for(const i of images) assert.ok(i.origin===origin || i.origin==='https://i.ytimg.com',i.href);
  for(const {pathname,href} of pages) await t.test(pathname,async()=>{
    const res=await get(pathname);
    assert.equal(res.headers.get('x-content-type-options'),'nosniff');
    assert.match(res.headers.get('content-security-policy')||'',/frame-ancestors 'self'/);
    const html=await res.text();
    assert.equal(new URL(html.match(/rel="canonical" href="([^"]+)"/)[1]).href,href);
    assert.equal(new URL(html.match(/property="og:url" content="([^"]+)"/)[1]).href,href);
    assert.ok(html.includes('name="twitter:image"'));
    const graph=[...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].flatMap(m=>JSON.parse(m[1])['@graph']);
    if(pathname.startsWith('/work/clip-')){
      const video=graph.find(n=>n['@type']==='VideoObject');
      assert.ok(video?.name && video.thumbnailUrl && video.embedUrl);
      assert.match(video.uploadDate,/^\d{4}-\d{2}-\d{2}$/);
      assert.equal(new Date(video.uploadDate).toISOString().slice(0,10),video.uploadDate);
    }
    const ids=new Set(graph.map(node=>node['@id']));
    assert.equal(ids.size,graph.length);
    for(const node of graph) {
      assert.ok(node['@type'] && node.name || node['@type']==='BreadcrumbList');
      for(const ref of ['parentOrganization','isPartOf','mainEntity','breadcrumb','publisher','worksFor','provider'])
        if(node[ref]) assert.ok(ids.has(node[ref]['@id']),ref);
    }
    const branches=graph.filter(n=>n['@type']==='TattooParlor');
    assert.deepEqual(branches.map(b=>b.address.addressLocality).sort(),['Hikkaduwa','Kadawatha']);
    for(const b of branches){
      assert.ok(b.address.streetAddress && b.name.includes(b.address.addressLocality));
      assert.equal(b.address.addressCountry,'LK');
      assert.equal(b.address.postalCode,b.address.addressLocality==='Hikkaduwa'?'80240':'11850');
      assert.equal(b.priceRange,'US$10+');
      assert.match(b.telephone,/^\+94\d{9}$/);
      assert.equal(new URL(b.image).origin,origin);
      if(pathname==='/studio') assert.ok(html.includes('id="'+new URL(b.url).hash.slice(1)+'"'));
    }
    if(pathname!=='/') assert.ok(ids.has(href+'#webpage') && ids.has(href+'#breadcrumb'));
  });
});
