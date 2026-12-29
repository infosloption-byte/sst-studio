'use client';

import {useState} from 'react';
import {bookingError,studioNow} from './validation.mjs';
import {studios} from '../studio';

const steps = ['Service', 'Date', 'Time', 'Your details'] as const;

export function BookingForm({initial}:{initial?:string}) {
  const [step,setStep]=useState(0);
  const [studio,setStudio]=useState<string>(studios[0].number);
  const [service,setService]=useState<'Tattoo'|'Piercing'>('Tattoo');
  const [date,setDate]=useState('');
  const [time,setTime]=useState('');
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [phone,setPhone]=useState('');
  const [tattoo,setTattoo]=useState(initial ? initial+' tattoo — ' : '');
  const [piercing,setPiercing]=useState('');
  const [idea,setIdea]=service==='Tattoo'?[tattoo,setTattoo] as const:[piercing,setPiercing] as const;
  const [error,setError]=useState<ReturnType<typeof bookingError>>(null);
  const selected=studios.find(s=>s.number===studio)??studios[0];
  const minDate=studioNow().date;
  const requestUrl='https://wa.me/'+selected.number+'?text='+encodeURIComponent([
    'Hi Southern Star Tattoo! I would like to request an appointment.',
    '',
    'Service: '+service,
    'Preferred studio: '+selected.name,
    'Preferred date: '+date,
    'Preferred time (Sri Lanka): '+time,
    'Name: '+name.trim(),
    'Email: '+email.trim(),
    'Contact number: '+phone.trim(),
    (service==='Tattoo'?'Tattoo idea: ':'Piercing details: ')+ (idea.trim()||'Not provided'),
    '',
    'I understand this is an appointment request and the studio will confirm availability.'
  ].join('\n'));

  function next(){
    const issue=bookingError(step,{date,time,name,email,phone});
    setError(issue);
    if(issue){
      setStep(issue.step);
      requestAnimationFrame(()=>document.getElementById('booking-'+issue.field)?.focus());
      return;
    }
    if(step===3) window.location.assign(requestUrl);
    else setStep(step+1);
  }
  function back(){setError(null);setStep(s=>Math.max(0,s-1));}

  return <form className="booking-form booking-flow" onChange={()=>setError(null)} onSubmit={e=>{e.preventDefault();next()}}>
    <div className="booking-flow-top">
      <div><p className="eyebrow">Appointment request</p><h2>Let’s make it <span>happen.</span></h2></div>
      <p className="booking-step-count">0{step+1} <span>/ 04</span></p>
    </div>
    <div className="booking-progress" role="progressbar" aria-label="Appointment request progress" aria-valuemin={1} aria-valuemax={4} aria-valuenow={step+1} aria-valuetext={`Step ${step+1} of 4: ${steps[step]}`}>{steps.map((label,index)=><span key={label} className={index<=step?'is-active':''} title={label}/>)}</div>
    <div className="booking-step-label"><span>STEP 0{step+1}</span><span>{steps[step]}</span></div>

    {step===0&&<div className="booking-step-panel">
      <h3>What are you booking?</h3>
      <p className="booking-helper">Choose a service and the studio you would like to visit.</p>
      <div className="booking-choice-grid">
        {(['Tattoo','Piercing'] as const).map(item=><button type="button" key={item} className={'booking-choice '+(service===item?'is-selected':'')} aria-pressed={service===item} onClick={()=>setService(item)}><span>{item==='Tattoo'?'01':'02'}</span><strong>{item}</strong><i>{service===item?'Selected':'Choose service'}</i></button>)}
      </div>
      <label>Preferred studio<select value={studio} onChange={e=>setStudio(e.target.value)}>{studios.map(s=><option key={s.number} value={s.number}>{s.name}</option>)}</select></label>
      <label>{service==='Tattoo'?'Tell us about your tattoo idea':'Tell us what piercing you’re interested in'}<textarea value={idea} onChange={e=>setIdea(e.target.value)} rows={3} maxLength={1500} placeholder={service==='Tattoo'?'Placement, size, style or reference…':'Piercing type or placement…'}/></label>
    </div>}

    {step===1&&<div className="booking-step-panel">
      <h3>Choose your date.</h3><p className="booking-helper">Select the date you would prefer. The studio will check availability and confirm it with you.</p>
      <label>Preferred date (Sri Lanka)<input type="date" value={date} min={minDate} onChange={e=>setDate(e.target.value)} id="booking-date" aria-invalid={error?.field==="date"} aria-describedby={error?.field==="date"?"booking-error":undefined} required/></label>
      <p className="booking-inline-note">Your selected date is a preference only. No appointment is reserved until the studio confirms it.</p>
    </div>}

    {step===2&&<div className="booking-step-panel">
      <h3>What time works?</h3><p className="booking-helper">Choose the time that suits you best. This is a requested time, not a live availability slot.</p>
      <label>Preferred time (Sri Lanka, UTC+5:30)<input type="time" value={time} onChange={e=>setTime(e.target.value)} id="booking-time" aria-invalid={error?.field==="time"} aria-describedby={error?.field==="time"?"booking-error":undefined} required/></label>
      <p className="booking-inline-note">If your preferred time is unavailable, the studio will contact you to arrange another time.</p>
    </div>}

    {step===3&&<div className="booking-step-panel">
      <h3>Your details.</h3><p className="booking-helper">We’ll include these details in your WhatsApp appointment request to the selected studio.</p>
      <label>Full name<input value={name} onChange={e=>setName(e.target.value)} id="booking-name" aria-invalid={error?.field==="name"} aria-describedby={error?.field==="name"?"booking-error":undefined} autoComplete="name" required maxLength={100} placeholder="Your name"/></label>
      <label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} id="booking-email" aria-invalid={error?.field==="email"} aria-describedby={error?.field==="email"?"booking-error":undefined} autoComplete="email" required maxLength={254} placeholder="you@example.com"/></label>
      <label>Contact number<input type="tel" value={phone} onChange={e=>setPhone(e.target.value)} id="booking-phone" aria-invalid={error?.field==="phone"} aria-describedby={error?.field==="phone"?"booking-error":undefined} autoComplete="tel" required maxLength={30} placeholder="+94 …"/></label>
      <div className="booking-review"><p className="eyebrow">Request summary</p><div><span>Service</span><strong>{service}</strong></div><div><span>Studio</span><strong>{selected.name}</strong></div><div><span>Date</span><strong>{date}</strong></div><div><span>Sri Lanka time</span><strong>{time}</strong></div></div>
    </div>}

    {error&&<p className="booking-error" id="booking-error" role="alert">{error.message}</p>}
    <div className="booking-flow-actions">
      {step>0&&<button type="button" className="booking-back" onClick={back}>← Back</button>}
      {step<3?<button type="button" className="button" onClick={next}>Continue <span aria-hidden="true">→</span></button>:<button type="submit" className="button">Send request on WhatsApp ↗</button>}
    </div>
    <p className="note">This sends a request to the selected studio’s WhatsApp. Your appointment is not confirmed until the studio replies. No booking is stored on this website.</p>
  </form>;
}
