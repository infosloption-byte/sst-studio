import Image from 'next/image';

export function BrandLoader({className=''}:{className?:string}){
  return <div className={'brand-loader '+className} role="status">
    <div className="brand-loader-mark"><Image src="/logo.webp" alt="" width={120} height={126} priority/></div>
    <p aria-hidden="true">SOUTHERN STAR<small>TATTOO STUDIO</small></p>
    <span className="brand-loader-bar" aria-hidden="true"/>
    <span className="visually-hidden">Loading</span>
  </div>
}
