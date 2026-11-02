import {Platform} from 'react-native';
import {auth} from './auth-client';
// Web requests stay same-origin; Android uses the validated server or a build override.
const base=Platform.OS==='web'?'':(process.env.EXPO_PUBLIC_GAME_API_URL||'https://vivi-rotina.netlify.app').replace(/\/$/,'');
export async function gameRequest(action,body={}){const user=auth?.currentUser;if(!user)throw Error('Entre na sua conta.');const token=await user.getIdToken();const response=await fetch(base+'/api/game',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({action,...body})});const data=await response.json().catch(()=>({error:'Serviço indisponível.'}));if(!response.ok)throw Error(data.error||'Não foi possível concluir.');return data}
