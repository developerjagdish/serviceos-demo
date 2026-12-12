import {test} from 'node:test';
import assert from 'node:assert/strict';
import {advance,openTicket,balance,stages} from './ticket.mjs';
const ready=(index=0)=>stages.slice(0,5).reduce((t,a)=>advance(t,a),openTicket(index));
test('an estimate must be approved before repair',()=>assert.throws(()=>advance(openTicket(),'Repair')));
test('stale approval cannot be repeated',()=>{const t=stages.slice(0,3).reduce((t,a)=>advance(t,a),openTicket());assert.throws(()=>advance(t,'Approval'))});
test('reject zero, fractional and excessive payments',()=>{for(const n of [0,-100,1.1,290001])assert.throws(()=>advance(ready(),'Payment',n))});
test('partial payment leaves the original intact and updates the balance',()=>{let t=ready(),u=advance(t,'Payment',50000);assert.equal(t.paid,0);assert.equal(u.step,5);assert.equal(balance(u),240000)});
test('settlement creates a final invoice',()=>{let t=ready(1),u=advance(t,'Payment',balance(t));assert.equal(balance(u),0);assert.equal(u.step,6);assert.throws(()=>advance(u,'Payment',100))});
