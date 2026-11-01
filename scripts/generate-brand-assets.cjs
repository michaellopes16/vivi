const fs=require('fs'),vm=require('vm');
const {Resvg}=require('@resvg/resvg-js');
const context={};vm.createContext(context);vm.runInContext(fs.readFileSync('mascot-art.js','utf8').replaceAll('export ',''),context);
const face=vm.runInContext('faceSvg()',context);
const head=face.replace(/<svg[^>]*>/,'').replace('</svg>','');
function save(file,svg){fs.writeFileSync(file,new Resvg(svg,{font:{loadSystemFonts:true}}).render().asPng())}
fs.mkdirSync('assets/play',{recursive:true});
save('assets/vivi-face-icon.png',face.replace('width="200" height="200"','width="1024" height="1024"'));fs.writeFileSync('assets/vivi-logo-transparent.svg',face);
for(const size of [512])save('assets/play/icon-512.png',`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 200 200"><rect width="200" height="200" fill="#FFF0D3"/><svg x="28" y="28" width="144" height="144" viewBox="30 4 140 132">${head}</svg></svg>`);
save('assets/play/feature-1024x500.png',`<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="500" viewBox="0 0 1024 500"><rect width="1024" height="500" fill="#BA4929"/><circle cx="920" cy="30" r="300" fill="#D96737"/><circle cx="100" cy="500" r="300" fill="#A83E27"/><svg x="95" y="90" width="300" height="300" viewBox="30 4 140 132">${head}</svg><text x="445" y="240" font-family="Arial,sans-serif" font-size="105" font-weight="900" fill="#FFF0D3">Vivi</text><text x="450" y="300" font-family="Arial,sans-serif" font-size="30" fill="#FFF0D3">Um dia de cada vez.</text></svg>`);
console.log('Ícone 1024, ícone Play 512 e feature graphic 1024×500 gerados.');
for(const mood of ['happy','worried','angry','satisfied'])save('assets/vivi-icon-'+mood+'.png',vm.runInContext('iconSvg('+JSON.stringify(mood)+')',context));
