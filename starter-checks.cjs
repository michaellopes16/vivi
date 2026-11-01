const assert=require('node:assert/strict'),{suggestedTasks,normalizeState,createInitial}=require('./lib/model.cjs');
assert.deepEqual(suggestedTasks([]),[]);
assert.equal(suggestedTasks(['invalid']).length,0);
const tasks=suggestedTasks(['health','movement','sleep','focus','balance','health']);
assert.equal(tasks.length,7);assert.equal(new Set(tasks.map(t=>t.id)).size,7);
assert.ok(tasks.every(t=>t.count===0&&t.goal===1&&/^\d\d:\d\d$/.test(t.time)));
const state=createInitial({});state.tasks=tasks;const restored=normalizeState(state);assert.deepEqual(restored.tasks,tasks);
assert.ok(suggestedTasks(['focus']).every(t=>t.id==='starter-focus'));
console.log('Sugestões por objetivo, ausência de duplicatas, rotina vazia e persistência passaram.');
