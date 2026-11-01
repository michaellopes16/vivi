import {Asset} from 'expo-asset';
let player=null;
export function playCelebrationSound(){if(typeof Audio==='undefined')return;try{if(player){player.pause();player=null}const audio=new Audio(Asset.fromModule(require('./assets/sounds/vivi_chama_acesa.wav')).uri);player=audio;audio.volume=.65;audio.onended=()=>{if(player===audio)player=null};audio.play().catch(()=>{if(player===audio)player=null})}catch{}}
