'use client';

import {useMemo, useState} from 'react';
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
  const [idea,setIdea]=useState(initial ? initial+' tattoo — ' : '');
  const [error,setError]=useState('');
  const selected=studios.find(s=>s.number===studio)??studios[0];
  const minDate=useMemo(()=>{const now=new Date();const local=new Date(now.getTime()-now.getTimezoneOffset()*60000);return local.toISOString().slice(0,10)},[]);
  const canContinue=step===0?Boolean(studio&&service):step===1?Boolean(date&&date>=minDate):step===2?Boolean(time):Boolean(name.trim()&&email.trim()&&phone.trim());
  const requestUrl='https://wa.me/'+selected.number+'?text='+encodeURIComponent([
    'Hi Southern Star Tattoo! I would like to request an appointment.',
    '',
    'Service: '+service,
    'Preferred studio: '+selected.name,
    'Preferred date: '+date,
    'Preferred time: '+time,
    'Name: '+name.trim(),
    'Email: '+email.trim(),
    'Contact number: '+phone.trim(),
    (service==='Tattoo'?'Tattoo idea: ':'Piercing details: ')+ (idea.trim()||'Not provided'),
    '',
    'I understand this is an appointment request and the studio will confirm availability.'
  ].join('\n'));

  function next(){if(!canContinue){setError(step===1?'Please choose a date that is today or later.':'Please complete the required fields before continuing.');return;}setError('');setStep(s=>Math.min(3,s+1));}
  function back(){setError('');setStep(s=>Math.max(0,s-1));}

  return <form className="booking-form booking-flow" onSubmit={e=>{e.preventDefault();if(step!==3){next();return;}if(!canContinue){setError('Please complete your name, email and contact number.');return;}window.location.assign(requestUrl);}}>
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
      <label>Preferred date<input type="date" value={date} min={minDate} onChange={e=>setDate(e.target.value)} aria-invalid={!!error&&!date} required/></label>
      <p className="booking-inline-note">Your selected date is a preference only. No appointment is reserved until the studio confirms it.</p>
    </div>}

    {step===2&&<div className="booking-step-panel">
      <h3>What time works?</h3><p className="booking-helper">Choose the time that suits you best. This is a requested time, not a live availability slot.</p>
      <label>Preferred time<input type="time" value={time} onChange={e=>setTime(e.target.value)} aria-invalid={!!error&&!time} required/></label>
      <p className="booking-inline-note">If your preferred time is unavailable, the studio will contact you to arrange another time.</p>
    </div>}

    {step===3&&<div className="booking-step-panel">
      <h3>Your details.</h3><p className="booking-helper">We’ll include these details in your WhatsApp appointment request to the selected studio.</p>
      <label>Full name<input value={name} onChange={e=>setName(e.target.value)} aria-invalid={!!error&&!name.trim()} autoComplete="name" required maxLength={100} placeholder="Your name"/></label>
      <label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} aria-invalid={!!error&&!email.trim()} autoComplete="email" required maxLength={254} placeholder="you@example.com"/></label>
      <label>Contact number<input type="tel" value={phone} onChange={e=>setPhone(e.target.value)} aria-invalid={!!error&&!phone.trim()} autoComplete="tel" required maxLength={30} placeholder="+94 …"/></label>
      <div className="booking-review"><p className="eyebrow">Request summary</p><div><span>Service</span><strong>{service}</strong></div><div><span>Studio</span><strong>{selected.name}</strong></div><div><span>Date</span><strong>{date}</strong></div><div><span>Time</span><strong>{time}</strong></div></div>
    </div>}

    {error&&<p className="booking-error" id="booking-error" role="alert">{error}</p>}
    <div className="booking-flow-actions">
      {step>0&&<button type="button" className="booking-back" onClick={back}>← Back</button>}
      {step<3?<button type="button" className="button" onClick={next}>Continue <span aria-hidden="true">→</span></button>:<button type="submit" className="button">Send request on WhatsApp ↗</button>}
    </div>
    <p className="note">This sends a request to the selected studio’s WhatsApp. Your appointment is not confirmed until the studio replies. No booking is stored on this website.</p>
  </form>;
}
