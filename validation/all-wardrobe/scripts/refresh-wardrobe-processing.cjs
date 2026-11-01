const fs=require('fs'),{spawn}=require('child_process');
const d='outputs/wardrobe-all',jobs=JSON.parse(fs.readFileSync(d+'/jobs.json'));
const queue=jobs.filter(j=>{try{const s=JSON.parse(fs.readFileSync(d+'/jobs/'+j.key+'.json'));return s.status==='draft-ready-for-visual-review'&&s.processingRevision!==2}catch{return false}});
let index=0,done=0;const errors=[];
async function worker(){while(index<queue.length){const j=queue[index++];await new Promise(resolve=>{const child=spawn(process.execPath,['work/process-wardrobe-job.cjs',j.key],{env:process.env,stdio:['ignore','pipe','pipe']});let output='';child.stdout.on('data',b=>output+=b);child.stderr.on('data',b=>output+=b);child.on('exit',code=>{if(code)errors.push({key:j.key,output});else done++;resolve()})})}}
Promise.all(Array.from({length:3},worker)).then(()=>{console.log(JSON.stringify({refreshed:done,errors}));if(errors.length)process.exitCode=1});
