import {styles} from '../styles-data';
import type {Metadata} from 'next';
import {PageHeading,Locations} from '../components';
import {BookingForm} from './form';
export const metadata:Metadata={title:'Tattoo & Piercing Appointment Requests',description:'Send an appointment request to Southern Star Tattoo in Hikkaduwa or Kadawatha. Choose your service, preferred date and time, then contact the studio to confirm availability.',alternates:{canonical:'/booking'}};
export default async function Booking({searchParams}:{searchParams:Promise<{style?:string}>}){const {style}=await searchParams;const initial=styles.find(s=>s.id===style)?.name;return <><PageHeading label="Consultations & appointments" title={["Your next tattoo.","Starts right here."]} description="Share your idea, choose your studio and continue your consultation through WhatsApp. Appointments are confirmed directly by the studio." href="#booking-form" cta="Start your enquiry"/><section className="shell booking-grid" id="booking-form"><BookingForm key={initial} initial={initial}/><div className="booking-locations"><Locations/></div></section></>}
