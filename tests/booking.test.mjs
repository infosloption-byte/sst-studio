import test from 'node:test';
import assert from 'node:assert/strict';
import {studioNow, bookingError} from '../app/booking/validation.mjs';

const now=new Date('2026-12-31T18:35:00Z');
const valid={name:'ලංකා',phone:'+94 (77) 104-9485',email:'guest@example.org',date:'2027-01-01',time:'00:06'};
test('Colombo midnight and year change',()=>assert.deepEqual(studioNow(now),{date:valid.date,time:'00:05'}));
test('international details and next minute accepted',()=>assert.equal(bookingError(3,valid,now),null));
for(const [field,value] of [['date','2026-12-31'],['date','2027-02-29'],['time','00:04'],['time','00:05'],['time','24:00'],['phone','abc1234567'],['phone','123'],['phone','0123456789123456'],['email','test@local'],['name','  ']]){
  test('reject '+field+' '+value,()=>assert.equal(bookingError(3,{...valid,[field]:value},now)?.field,field));
}
test('recheck stale time at submission',()=>assert.equal(bookingError(3,valid,new Date(+now+60000))?.step,2));
test('future day can use an earlier time',()=>assert.equal(bookingError(2,{...valid,date:'2027-01-02',time:'00:01'},now),null));
