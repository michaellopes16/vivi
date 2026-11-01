const {weekKey}=require('./model.cjs');
function rankedPeople(people,{uid,date,scope='Todos',following=[],ranking=false,search=''}){return people.filter(person=>(!ranking||(person.ranking&&person.week===weekKey(date)))&&(scope!=='Amigos'||following.includes(person.id)||person.id===uid)).sort((a,b)=>ranking?b.xp-a.xp||a.nickname.localeCompare(b.nickname):a.nickname.localeCompare(b.nickname)).map((person,index)=>({...person,place:index+1})).filter(person=>person.nickname.toLocaleLowerCase('pt-BR').includes(search.toLocaleLowerCase('pt-BR')))}
function canAttachPhoto(state,target){return !!state&&!!target&&target.date===state.date&&state.tasks.some(task=>String(task.id)===String(target.id)&&task.count>=task.goal)}
module.exports={rankedPeople,canAttachPhoto};
