'use client';
import {useState} from 'react';
import {studios} from '../studio';
export function BookingForm({initial}:{initial?:string}){
 const [studio,setStudio]=useState<string>(studios[0].number);const [service,setService]=useState('Tattoo');const [name,setName]=useState('');const [idea,setIdea]=useState(initial ? initial+' tattoo — ' : '');
 const selected=studios.find(s=>s.number===studio)??studios[0];
 const url='https://wa.me/'+selected.number+'?text='+encodeURIComponent('Hi Southern Star Tattoo! My name is '+name+'. I would like to discuss a '+service.toLowerCase()+' appointment at '+selected.name+'. My idea: '+idea);
 return <form className="booking-form" onSubmit={e=>{e.preventDefault();window.location.assign(url)}}><h2>Tell us your idea.</h2><label>Preferred studio<select value={studio} onChange={e=>setStudio(e.target.value)}>{studios.map(s=><option key={s.number} value={s.number}>{s.name}</option>)}</select></label><label>Service<select value={service} onChange={e=>setService(e.target.value)}><option>Tattoo</option><option>Piercing</option></select></label><label>Your name<input value={name} onChange={e=>setName(e.target.value)} required maxLength={100}/></label><label>Your idea<textarea value={idea} onChange={e=>setIdea(e.target.value)} rows={5} required maxLength={1500} placeholder="Placement, size, style, preferred date…"/></label><button className="button" type="submit">Continue on WhatsApp ↗</button><p className="note">No information is submitted to this website. WhatsApp opens with your message ready to send.</p></form>
}
