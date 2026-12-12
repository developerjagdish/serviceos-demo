export const stages=['Intake','Diagnosis','Approval','Repair','Quality check','Payment','Invoice'];
export const jobs=[
  {id:'W-204',device:'Notebook · 14 inch',issue:'Battery drains quickly',diagnosis:'Battery wear confirmed',part:'Battery pack',parts:248000,labour:42000},
  {id:'W-205',device:'Phone · 6 inch',issue:'Charging is intermittent',diagnosis:'Connector requires replacement',part:'USB-C assembly',parts:125000,labour:35000}
];
export function openTicket(index=0){
  if(!jobs[index]) throw Error('Unknown ticket');
  return {job:jobs[index],step:0,paid:0,history:[]};
}
export const balance = t => t.job.parts+t.job.labour-t.paid;
export function advance(ticket,action,amount=0){
  const {step,history}=ticket;
  if(action!==stages[step]||step===6)throw Error('This action is no longer available');
  const entry={stage:action,amount:0};
  let paid=ticket.paid;
  if(action==='Payment'){
    if(!Number.isSafeInteger(amount)||amount<=0||amount>balance(ticket))throw Error('Enter a positive payment up to the outstanding balance');
    paid+=amount;
    entry.amount=amount;
  }
  const next=action==='Payment'&&amount<balance(ticket)?step:step+1;
  return {...ticket,step:next,paid,history:history.concat(entry)};
}
