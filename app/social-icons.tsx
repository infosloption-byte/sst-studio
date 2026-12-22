import { socialLinks, threads } from './studio';

export type SocialPlatform = typeof socialLinks[number]['name'] | 'Threads';

// Recognizable monochrome platform marks; decorative when paired with an accessible link label.
export function SocialIcon({platform}:{platform:SocialPlatform}){
  if(platform==='Instagram')return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>;
  if(platform==='YouTube')return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.15C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.55A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.15c1.9.55 9.4.55 9.4.55s7.5 0 9.4-.55a3 3 0 0 0 2.1-2.15A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.9 12Z"/></svg>;
  if(platform==='Facebook')return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14.2 22v-9h3l.45-3.5H14.2V7.25c0-1 .28-1.7 1.75-1.7h1.88V2.4A25 25 0 0 0 15.1 2c-2.7 0-4.55 1.65-4.55 4.7v2.8H7.5V13h3.05v9z"/></svg>;
  if(platform==='TikTok')return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 0c.4 2.7 1.9 4.3 4.5 4.9v3.5a9.3 9.3 0 0 1-4.4-1.4v9a7.9 7.9 0 1 1-9-7.8v3.7a4.2 4.2 0 1 0 5.2 4.1V0z"/></svg>;
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 7.4C19.3 3.8 16.5 2 12 2 5.7 2 2.6 5.9 2.6 12c0 6.5 3.3 10 9.4 10 5.4 0 9.1-2.6 9.1-6.5 0-3.5-3-5.8-8.4-5.8-3.4 0-5.2 1.3-5.2 3.2 0 1.8 1.4 3 3.5 3 3.1 0 4.8-2.4 4.8-5.9 0-3.1-1.5-4.8-4-4.8-1.8 0-3 .7-3.9 2"/></svg>
}

export function SocialIconLinks(){
  return <nav className="cta-social" aria-label="Southern Star social media">
    {[...socialLinks,{name:'Threads' as const,href:threads}].map(s=><a key={s.name} href={s.href} aria-label={s.name} title={s.name} target="_blank" rel="noopener noreferrer"><SocialIcon platform={s.name}/></a>)}
  </nav>
}
