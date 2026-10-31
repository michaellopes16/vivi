export const dateKey=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export function weeklyXP(history,tasks,today=new Date()){
  const monday=new Date(today);monday.setDate(monday.getDate()-(monday.getDay()+6)%7);
  const start=dateKey(monday);
  return Object.entries(history).filter(([k,v])=>k>=start&&v==='done').length*100+tasks.filter(t=>t.count>=t.goal).length*20;
}
export function challengeProgress(history,c,today=dateKey()){
  return Object.entries(history).filter(([k,v])=>v==='done'&&k>=(c.started||today)).length;
}
