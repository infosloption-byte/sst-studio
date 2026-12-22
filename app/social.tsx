import { SectionHeading } from './components';
import { socialLinks } from './studio';
import { SocialIcon } from './social-icons';

// Local vector icons keep the cards lightweight and recognizable.
export function SocialSection(){
  return <section className="shell feature-block social-section" id="social">
    <SectionHeading title={<>Beyond the<br/>studio<span>.</span></>} description="Stay connected to Southern Star Tattoo. Explore our latest artwork, studio videos and inspiration across our official social channels." href="/booking" cta="Get in touch"/>
    <div className="social-grid">
      {socialLinks.map(s=><a className={'social-card social-'+s.name.toLowerCase()} key={s.name} href={s.href}>
        <div className="social-card-top"><span className="social-mark"><SocialIcon platform={s.name}/></span><span className="social-arrow" aria-hidden="true">↗</span></div>
        <span className="social-name">{s.name}</span>
        <span className="social-handle">{s.handle}</span>
        <p>{s.description}</p>
        <span className="social-action">{s.action} <span aria-hidden="true">↗</span></span>
      </a>)}
    </div>
  </section>
}
