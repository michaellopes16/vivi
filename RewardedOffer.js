import React,{useState,useEffect} from 'react';
import {View,Text,Pressable} from 'react-native';
import {useTheme} from './theme';
import {supportsAds,adTestMode,watchRewarded,preloadRewarded} from './ads';
import {gameRequest} from './cloud/game-service';
export default function RewardedOffer({placement='rewards',canClaim=false,onMessage,compact=false}){
 const p=useTheme(),[busy,setBusy]=useState(false),[note,setNote]=useState(''),[diagnostic,setDiagnostic]=useState(''),[details,setDetails]=useState(false),[availability,setAvailability]=useState(null);
 useEffect(()=>{if(!supportsAds||adTestMode||!canClaim)return;let live=true;const load=()=>gameRequest('adStatus').then(status=>{if(live)setAvailability(status)}).catch(()=>{if(live)setAvailability(null)});load();const timer=setInterval(load,60000);return()=>{live=false;clearInterval(timer)}},[canClaim]);
 useEffect(()=>{if(supportsAds&&canClaim&&(adTestMode||availability?.enabled&&availability.remaining>0))preloadRewarded(placement).catch(()=>{});},[placement,canClaim,availability?.enabled,availability?.remaining]);
 if(!supportsAds)return null;
 const available=adTestMode||availability?.enabled&&availability.remaining>0;
 async function watch(){if(busy||!canClaim||!available)return;setBusy(true);setNote('');setDiagnostic('');setDetails(false);try{
  const result=await watchRewarded(placement);let text;
  if(result.test)text='Anúncio de teste concluído. Nenhum diamante foi creditado.';
  else if(!result.earned)text='Vídeo fechado antes da recompensa. Nenhum diamante foi creditado.';
  else{setNote('Vídeo concluído. Confirmando sua recompensa…');let credited=0;for(let i=0;i<10;i++){const receipt=await gameRequest('adReceipt',{session:result.session});if(receipt.credited){credited=receipt.credited;break}if(!receipt.pending)break;await new Promise(resolve=>setTimeout(resolve,1200))}text=credited?`${credited} diamantes adicionados à sua conta!`:'A confirmação do Google ainda não chegou. O saldo será atualizado quando ela chegar; você não precisa assistir novamente.'}
  setNote(text);onMessage?.(text);
 }catch(e){setNote(e.message);if(adTestMode)setDiagnostic(e.diagnostic||'')}
 finally{if(!adTestMode)try{setAvailability(await gameRequest('adStatus'))}catch{}setBusy(false)}}
 const label=busy?'Preparando ou confirmando…':!canClaim?'Aguarde sincronizar':adTestMode?'Assistir ao anúncio de teste':!availability?'Verificar disponibilidade':!availability.enabled?'Anúncios em preparação':availability.remaining===0?'Limite de hoje atingido':'Assistir e ganhar 10 💎';
 const disabled=busy||!canClaim||!!availability&&!available;
 return <View style={{padding:compact?12:22,gap:12,borderRadius:18,borderWidth:1,borderColor:p.border,backgroundColor:p.surface,alignSelf:'stretch'}}>
  <Text style={{color:p.ink,fontSize:compact?15:20,fontWeight:'800'}}>{placement==='block'?'Faltam diamantes?':'Um bônus para sua jornada'}</Text>
  <Text style={{color:p.muted,lineHeight:20,fontSize:12}}>{adTestMode?'Vídeo de teste · sem crédito de diamantes.':'Opcional · +10 diamantes por vídeo concluído. Até 3 recompensas por dia, somando todas as telas. Não altera XP nem o ranking.'}</Text>
  {!adTestMode&&availability?.enabled&&<Text style={{color:p.muted,fontSize:12}}>{availability.remaining} de 3 recompensas disponíveis hoje</Text>}
  <Pressable accessibilityRole='button' disabled={disabled} onPress={()=>!adTestMode&&!availability?gameRequest('adStatus').then(setAvailability).catch(()=>setNote('Não foi possível consultar os bônus. Confira sua conexão.')):watch()} style={{backgroundColor:p.green,padding:16,borderRadius:12,opacity:disabled?.5:1,alignItems:'center',minHeight:48}}><Text style={{color:p.onAccent,fontWeight:'800'}}>{label}</Text></Pressable>
  {!!note&&<Text accessibilityLiveRegion='polite' style={{color:p.muted,fontSize:12,lineHeight:19}}>{note}</Text>}
  {adTestMode&&!!diagnostic&&<><Pressable accessibilityRole='button' onPress={()=>setDetails(value=>!value)} style={{paddingVertical:12}}><Text style={{color:p.green,fontWeight:'700'}}>{details?'Ocultar detalhes':'Detalhes do teste'}</Text></Pressable>{details&&<Text selectable style={{color:p.muted,fontSize:11,lineHeight:17}}>{diagnostic}</Text>}</>}
 </View>
}
