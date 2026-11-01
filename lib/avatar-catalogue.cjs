const COLORS={terracotta:'#C7734F',orange:'#D97B3F',oat:'#CDA56E',cocoa:'#845C43',chocolate:'#59483E',ivory:'#F4E7CF',cream:'#FFF6E8',slate:'#78848E',charcoal:'#343C3F',lilac:'#AC91BD',sage:'#8FA68D',teal:'#397D7D',blue:'#789ABD',olive:'#9CA660',forest:'#244B43',rose:'#CDA19D',white:'#FAFAF5',denim:'#56748D',wine:'#80566B',gold:'#C09B54'};
const ALL=['none','tshirt','jacket','hoodie'];
const CHARACTERS={
 fox:{name:'Vivi',label:'Raposa',primary:'orange',secondary:'ivory',width:68,headScale:.84,headY:24,tail:'fox',outfits:ALL},
 capybara:{name:'Caju',label:'Capivara',primary:'oat',secondary:'ivory',width:96,headScale:.9,headY:29,tail:'none',outfits:ALL},
 rabbit:{name:'Luna',label:'Coelho',primary:'lilac',secondary:'ivory',width:59,headScale:.76,headY:18,tail:'puff',outfits:ALL},
 cat:{name:'Nino',label:'Gato',primary:'teal',secondary:'ivory',width:65,headScale:.83,headY:25,tail:'cat',outfits:ALL},
 bear:{name:'Theo',label:'Urso',primary:'cocoa',secondary:'oat',width:105,headScale:.9,headY:32,tail:'none',outfits:ALL},
 bird:{name:'Pio',label:'Pássaro',primary:'blue',secondary:'ivory',width:73,headScale:.78,headY:32,tail:'feathers',wings:true,outfits:['none','tshirt','jacket']},
 lion:{name:'Sol',label:'Leão',primary:'oat',secondary:'ivory',width:79,headScale:.85,headY:28,tail:'lion',outfits:ALL},
 armadillo:{name:'Tito',label:'Tatu',primary:'cocoa',secondary:'oat',width:84,headScale:.78,headY:31,tail:'armadillo',shell:true,outfits:['none','tshirt','jacket']},
 dragon:{name:'Íris',label:'Dragão',primary:'sage',secondary:'ivory',width:80,headScale:.82,headY:27,tail:'dragon',wings:true,outfits:['none','tshirt','jacket']},
 horse:{name:'Gael',label:'Cavalo',primary:'terracotta',secondary:'ivory',width:74,headScale:.85,headY:23,tail:'horse',outfits:ALL},
 panda:{name:'Mei',label:'Panda',primary:'charcoal',secondary:'ivory',width:103,headScale:.9,headY:31,tail:'none',outfits:ALL},
 owl:{name:'Olívia',label:'Coruja',primary:'wine',secondary:'ivory',width:84,headScale:.83,headY:28,tail:'feathers',wings:true,outfits:['none','tshirt','jacket']},
 frog:{name:'Zeca',label:'Sapo',primary:'olive',secondary:'ivory',width:68,headScale:.86,headY:33,tail:'none',outfits:['none','tshirt','jacket']},
 wolf:{name:'Lupo',label:'Lobo',primary:'slate',secondary:'ivory',width:77,headScale:.85,headY:26,tail:'fox',outfits:ALL},
 raccoon:{name:'Ravi',label:'Guaxinim',primary:'slate',secondary:'ivory',width:77,headScale:.83,headY:29,tail:'raccoon',outfits:ALL},
 otter:{name:'Otto',label:'Lontra',primary:'terracotta',secondary:'ivory',width:72,headScale:.8,headY:31,tail:'otter',outfits:ALL}
};
const {WARDROBE}=require('./avatar-items.cjs');
for(const [id,c] of Object.entries(CHARACTERS)){c.id=id;c.status='ready';c.source='original-reference';c.outfits=['none',...Object.keys(WARDROBE)];if(['bird','owl','dragon'].includes(id))c.outfits=['none','R01','R02','R03','R04','R12'];if(id==='armadillo')c.outfits=['none','R12'];c.glasses=['none','A01','A02','A03','A04','A05','A06'];if(['capybara','armadillo','horse','frog','wolf'].includes(id))c.glasses=['none'];c.hats=['none','A07','A08','A09','A10','A11','A12'];if(['dragon','owl','frog'].includes(id))c.hats=['none'];if(['rabbit','horse'].includes(id))c.hats=['none','A07','A12'];if(id==='bird')c.hats=['none','A12'];c.scarves=['none','A13','A14','A15','A16','A17','A18'];c.beards=['none'];c.expressions=['calm','friendly','focused','wink','joyful','curious','sleepy'];c.anchorStatus='fitted-v1';}
const fitted=require('./avatar-wearables-data.cjs');for(const[id,c]of Object.entries(CHARACTERS)){const r=fitted[id];c.outfits=['none',...Object.keys(r.outfits)];c.glasses=['none',...Object.keys(r.accessories).filter(k=>Number(k.slice(1))<=6)];c.hats=['none',...Object.keys(r.accessories).filter(k=>Number(k.slice(1))>=7&&Number(k.slice(1))<=12)];c.scarves=['none',...Object.keys(r.accessories).filter(k=>Number(k.slice(1))>=13)];}module.exports={COLORS,CHARACTERS};
