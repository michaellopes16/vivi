const assert=require('node:assert/strict'),{rankedPeople,canAttachPhoto}=require('./lib/game-ui.cjs');
const people=[{id:'a',nickname:'A',xp:80,ranking:true,week:'2026-10-26'},{id:'b',nickname:'B',xp:150,ranking:true,week:'2026-10-26'},{id:'c',nickname:'C',xp:900,ranking:true,week:'2026-10-19'},{id:'d',nickname:'D',xp:200,ranking:false,week:'2026-10-26'}];
let rows=rankedPeople(people,{date:'2026-10-31',ranking:true});assert.deepEqual(rows.map(p=>[p.id,p.place]),[['b',1],['a',2]]);
rows=rankedPeople(people,{date:'2026-10-31',ranking:true,search:'A'});assert.equal(rows[0].place,2);
rows=rankedPeople(people,{uid:'a',date:'2026-10-31',ranking:true,scope:'Amigos',following:[]});assert.deepEqual(rows.map(p=>p.id),['a']);
assert.equal(people[0].place,undefined);
const state={date:'2026-10-31',tasks:[{id:42,count:1,goal:1},{id:'pending',count:0,goal:1}]};assert.equal(canAttachPhoto(state,{date:state.date,id:'42'}),true);assert.equal(canAttachPhoto(state,{date:'2026-10-30',id:42}),false);assert.equal(canAttachPhoto(state,{date:state.date,id:'pending'}),false);assert.equal(canAttachPhoto(state,{date:state.date,id:'removed'}),false);assert.equal(canAttachPhoto(null,{}),false);
console.log('Ranking: posições estáveis na busca, semana, participação e amigos; fotos: conclusão, data e tarefa válidas.');
