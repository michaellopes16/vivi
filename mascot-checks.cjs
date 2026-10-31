const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const ctx={};vm.createContext(ctx);
vm.runInContext(fs.readFileSync('mood.js','utf8').replaceAll('export ',''),ctx);
assert.equal(ctx.moodFor({complete:true,pending:0,streak:7,hour:23}),'celebrate');
assert.equal(ctx.moodFor({pending:2,streak:7,hour:20}),'happy');
assert.equal(ctx.moodFor({pending:2,streak:7,hour:21}),'worried');
assert.equal(ctx.moodFor({pending:2,streak:7,hour:23}),'angry');
assert.equal(ctx.moodFor({pending:2,streak:0,hour:23}),'happy');
vm.runInContext(fs.readFileSync('mascot-art.js','utf8').replaceAll('export ',''),ctx);
const art=vm.runInContext("socialSvg(15,'30/10/2026')",ctx);
assert.match(art,/width="1080" height="1350"/);assert.match(art,/>15<\/text>/);assert.match(art,/dias de ofensiva/);
assert.match(vm.runInContext("socialSvg(1,'30/10/2026')",ctx),/>dia de ofensiva<\/text>/);
assert.ok(!vm.runInContext("socialSvg(3,'<script>alert(1)</script>')",ctx).includes('<script>'));
assert.notEqual(vm.runInContext("foxSvg('worried')",ctx),vm.runInContext("foxSvg('angry')",ctx));
if(process.argv[2]){const png=fs.readFileSync(process.argv[2]);assert.equal(png.subarray(1,4).toString(),'PNG');assert.equal(png.readUInt32BE(16),1080);assert.equal(png.readUInt32BE(20),1350);}
console.log('Verificações passaram: humores, limites de horário, arte dinâmica e sanitização; PNG validado quando fornecido.');
