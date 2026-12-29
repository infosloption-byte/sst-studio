const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Colombo', year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
});

export function studioNow(now = new Date()) {
  const parts = Object.fromEntries(clock.formatToParts(now).map(p => [p.type, p.value]));
  return {date: parts.year+'-'+parts.month+'-'+parts.day, time: parts.hour+':'+parts.minute};
}

export function bookingError(step, {date,time,name,email,phone}, now = new Date()) {
  const local = studioNow(now);
  if (step >= 1 && (!/^\d{4}-\d\d-\d\d$/.test(date) || date < local.date ||
      !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0,10) !== date))
    return {step:1, field:'date', message:'Choose today or a later date in Sri Lanka.'};
  if (step >= 2 && (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time) || (date === local.date && time <= local.time)))
    return {step:2, field:'time', message:'Choose a future time in Sri Lanka or go back to change the date.'};
  if (step < 3) return null;
  if (!/\p{L}/u.test(name.trim())) return {step:3,field:'name',message:'Enter your name.'};
  if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email.trim()))
    return {step:3,field:'email',message:'Enter a complete email address.'};
  if (!/^\+?[\d ().-]+$/.test(phone.trim()) || !/^\d{7,15}$/.test(phone.replace(/\D/g,'')))
    return {step:3,field:'phone',message:'Enter a phone number with 7 to 15 digits, including the country code for international numbers.'};
  return null;
}
