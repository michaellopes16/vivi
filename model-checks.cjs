const assert=require('node:assert/strict'),m=require('./lib/model.cjs'),a=require('./lib/avatar.cjs');
let checks=0;function test(name,fn){fn();checks++;console.log('✓ '+name)}
const task=(id,time='10:00',goal=1)=>({id,name:'Atividade '+id,icon:'🌱',time,goal,count:0});
const base=()=>({...m.createInitial({displayName:'Ana'},new Date('2026-10-31T15:00Z')),tasks:[task('a'),task('b','18:00',2)]});
test('Contas novas sem exemplos',()=>{const s=m.createInitial();assert.deepEqual(s.tasks,[]);assert.deepEqual(s.challenges,[]);assert.equal(s.crystals,0);assert.equal(s.freezes,0)});
test('Meia-noite São Paulo',()=>{assert.equal(m.dateKey(new Date('2026-11-01T02:59:59Z')),'2026-10-31');assert.equal(m.dateKey(new Date('2026-11-01T03:00Z')),'2026-11-01')});
test('Relógio e fallback de fuso',()=>{assert.deepEqual(m.clockParts(new Date('2026-10-31T13:30Z')),{hour:10,minute:30});assert.equal(m.timezone('invalido'),'America/Sao_Paulo')});
test('Conclusão depende de todas as quantidades',()=>{let s=m.checkTask(base(),'a');s=m.checkTask(s,'b');assert.equal(s.history[s.date],undefined);s=m.checkTask(s,'b');assert.equal(s.history[s.date],'done');assert.equal(m.checkTask(s,'b'),s);assert.equal(m.checkTask(s,'a',true),s)});
test('Check inexistente e mesmo dia não alteram estado',()=>{const s=base();assert.equal(m.checkTask(s,'x'),s);assert.equal(m.rollover(s,s.date),s)});
test('Virada mantém atividades e zera checks',()=>{const s=m.checkTask(base(),'a'),n=m.rollover(s,'2026-11-01');assert.deepEqual(n.tasks.map(t=>t.id),s.tasks.map(t=>t.id));assert.ok(n.tasks.every(t=>t.count===0))});
test('Bloqueio consumido uma única vez, sem aumentar ofensiva',()=>{const n=m.rollover({...base(),freezes:1,history:{'2026-10-30':'done'}},'2026-11-01');assert.equal(n.history['2026-10-31'],'frozen');assert.equal(n.freezes,0);assert.equal(m.streak(n.history),1);assert.equal(m.rollover(n,n.date),n)});
test('Ausências não geram saldo negativo',()=>{const n=m.rollover({...base(),freezes:1},'2026-11-03');assert.equal(n.history['2026-10-31'],'frozen');assert.equal(n.history['2026-11-01'],'missed');assert.equal(n.freezes,0);assert.equal(m.streak(n.history),0)});
test('Dia completo não gasta bloqueio',()=>{const s={...base(),freezes:1};s.history[s.date]='done';assert.equal(m.rollover(s,'2026-11-01').freezes,1)});
test('Relógio atrasado preserva progresso',()=>{const s=base();assert.equal(m.rollover(s,'2026-10-30'),s)});
test('Próxima atividade ordenada e ignora concluídas',()=>{assert.equal(m.nextTask([task('b','18:00'),task('a','08:00')]).id,'a');assert.equal(m.nextTask([{...task('a'),count:1},task('b')]).id,'b')});
test('Humores nos limiares e após conclusão',()=>{const tasks=[task('a')];assert.equal(m.moodFor({tasks,hour:10,minute:29}),'happy');assert.equal(m.moodFor({tasks,hour:10,minute:30}),'worried');assert.equal(m.moodFor({tasks,hour:12}),'angry');assert.equal(m.moodFor({complete:true}),'satisfied')});
test('XP apenas da semana vigente',()=>{const s=base();s.history={'2026-10-25':'done','2026-10-26':'done'};assert.equal(m.weekKey(s.date),'2026-10-26');assert.equal(m.weeklyXP(s),100)});
test('Bônus de 7 dias',()=>{const h=Object.fromEntries(Array.from({length:7},(_,i)=>[m.addDays('2026-10-25',i),'done']));assert.equal(m.rewardForDay(h),130)});
test('Avatar impede valores e campos arbitrários',()=>{const avatar=a.normalizeAvatar({skin:'<script>',role:'admin'});assert.ok(a.AVATAR_OPTIONS.skin.includes(avatar.skin));assert.equal(avatar.role,undefined);assert.ok(!a.avatarSvg({hairColor:'" onload="alert(1)'}).includes('onload'))});
test('Personagens com imagens distintas',()=>{for(const key of ['species'])assert.equal(new Set(a.AVATAR_OPTIONS[key].map(v=>a.avatarSvg({[key]:v}))).size,a.AVATAR_OPTIONS[key].length)});
test('Fotos e URIs não entram no estado remoto',()=>{const s=base();s.photos={a:'data:image/png;base64,private'};s.tasks[0].photoUri='file:///private.jpg';const n=m.normalizeState(s,{},new Date('2026-10-31T15:00Z'));assert.ok(!JSON.stringify(n).includes('private'));assert.equal(n.photos,undefined)});
test('Perfil e preferências persistem',()=>{const s=base();s.profile.preferences.allowPokes=false;s.profile.avatar.hair='braids';const n=m.normalizeState(s,{},new Date('2026-10-31T15:00Z'));assert.equal(n.profile.preferences.allowPokes,false);assert.equal(n.profile.avatar.hair,'braids')});
test('Estado inválido é rejeitado',()=>{const s=base();s.tasks[0].count=101;assert.throws(()=>m.normalizeState(s))});

test('Recuperar ofensiva exige saldo e não pode repetir o mesmo dia',()=>{const s={...base(),crystals:100,history:{'2026-10-29':'done','2026-10-30':'missed'}};const n=m.restoreMissed(s);assert.equal(n.crystals,0);assert.equal(n.history['2026-10-30'],'frozen');assert.equal(m.streak(n.history),1);assert.equal(m.restoreMissed(n),n);assert.equal(m.restoreMissed({...s,crystals:99}).history['2026-10-30'],'missed')});































































































console.log(`${checks} verificações de domínio passaram.`);
