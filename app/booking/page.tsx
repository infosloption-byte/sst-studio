import type {Metadata} from 'next';
import {PageHeading,Locations} from '../components';
import {BookingForm} from './form';
export const metadata:Metadata={title:'Contact & Booking'};
export default function Booking(){return <><PageHeading label="Consultations & appointments" title="Make your mark" description="Share your idea, choose your studio and continue your consultation through WhatsApp. Appointments are confirmed directly by the studio."/><section className="shell booking-grid"><BookingForm/><div className="booking-locations"><Locations/></div></section></>}
