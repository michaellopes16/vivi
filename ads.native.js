import React,{useEffect,useState} from 'react';
import {View,Text,Platform,useWindowDimensions,AppState} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useTheme} from './theme';
import {requireOptionalNativeModule} from 'expo-modules-core';
import {gameRequest} from './cloud/game-service';
import {auth} from './cloud/auth-client';
import {createAdCache} from './ad-cache';
const config=require('./lib/ad-config.cjs');
const {canShowBreak,recordBreak}=require('./lib/ad-frequency.cjs');
export const supportsAds=Platform.OS==='android',adTestMode=process.env.EXPO_PUBLIC_ADMOB_LIVE!=='true';
let lastFullscreenAt=0;
let sdk=null,initializing=null,inFlight=false,rewardWatching=false,rewardCache=null,breakCaches=new Map(),rewardTicket=null,rewardJob=null;
function library(){if(!sdk)sdk=require('react-native-google-mobile-ads');return sdk}
export async function prepareAds(){if(!supportsAds)return false;if(!initializing)initializing=(async()=>{const m=library();await require('./lib/ad-consent.cjs').consentGate(m.AdsConsent);await m.default().setRequestConfiguration({maxAdContentRating:m.MaxAdContentRating.G});await m.default().initialize();return true})().catch(e=>{initializing=null;throw e});return initializing}
function caches(){const m=library();if(!rewardCache)rewardCache=createAdCache({create:(_,options)=>m.RewardedAd.createForAdRequest(options.unit,options.request),loadedEvent:m.RewardedAdEventType.LOADED,errorEvent:m.AdEventType.ERROR});}
export function clearAdCache(){rewardCache?.clear();breakCaches.forEach(cache=>cache.clear());breakCaches.clear();rewardTicket=null;rewardJob=null}
export async function adPrivacy(){if(!supportsAds)return;clearAdCache();await library().AdsConsent.showPrivacyOptionsForm();initializing=null}
export async function preloadRewarded(placement){
 if(!supportsAds||inFlight)return false;const user=auth.currentUser;if(!user)return false;
 if(rewardJob)return rewardJob.promise;
 const key=user.uid+':'+placement;
 if(rewardTicket?.key===key&&rewardCache?.peek(key))return true;
 const job={};rewardJob=job;job.promise=(async()=>{await prepareAds();if(auth.currentUser?.uid!==user.uid)return false;caches();const session=adTestMode?null:await gameRequest('adStart',{placement});const request={requestNonPersonalizedAdsOnly:true,...(session?{serverSideVerificationOptions:{userId:user.uid,customData:session.session}}:{})};await rewardCache.load(key,{unit:adTestMode?library().TestIds.REWARDED:config.units[placement],request});if(auth.currentUser?.uid!==user.uid){rewardCache.clear();return false}rewardTicket={key,session:session?.session||null};return true})().finally(()=>{if(rewardJob===job)rewardJob=null});return job.promise;
}
export async function watchRewarded(placement){
 if(inFlight||rewardWatching)throw Error('Um anúncio já está em andamento.');const user=auth.currentUser;if(!user)throw Error('Entre na sua conta.');rewardWatching=true;let ownsScreen=false;
 try{let waitTimer;try{await Promise.race([preloadRewarded(placement),new Promise((_,reject)=>{waitTimer=setTimeout(()=>reject(Error('O vídeo ainda está sendo preparado. Tente novamente em instantes.')),8000)})])}finally{clearTimeout(waitTimer)}const key=user.uid+':'+placement;if(auth.currentUser?.uid!==user.uid||rewardTicket?.key!==key)throw Error('O vídeo está sendo preparado. Tente novamente em instantes.');if(inFlight||AppState.currentState!=='active')throw Error('Volte ao aplicativo para assistir.');const ad=rewardCache.take(key),ticket=rewardTicket;rewardTicket=null;if(!ad)throw Error('Nenhum anúncio disponível agora. Tente mais tarde.');inFlight=true;ownsScreen=true;lastFullscreenAt=Date.now();const m=library();return await new Promise((resolve,reject)=>{let earned=false,done=false;const off=[];const finish=error=>{if(done)return;done=true;off.forEach(f=>f());error?reject(require('./lib/ad-errors.cjs').adLoadError(error)):resolve({earned,test:adTestMode,session:ticket.session})};off.push(ad.addAdEventListener(m.RewardedAdEventType.EARNED_REWARD,()=>{earned=true}),ad.addAdEventListener(m.AdEventType.CLOSED,()=>finish()),ad.addAdEventListener(m.AdEventType.ERROR,finish));try{ad.show().catch(finish)}catch(error){finish(error)}})}catch(error){if(adTestMode){try{const env=requireOptionalNativeModule('ViviNative')?.adEnvironment?.();if(env)error.diagnostic=(error.diagnostic||error.message)+'\nAmbiente: '+env}catch{}}throw error}finally{if(ownsScreen){inFlight=false;lastFullscreenAt=Date.now()}rewardWatching=false}
}
function cacheForBreak(unit){if(!breakCaches.has(unit)){const m=library();breakCaches.set(unit,createAdCache({create:()=>m.InterstitialAd.createForAdRequest(unit,{requestNonPersonalizedAdsOnly:true}),loadedEvent:m.AdEventType.LOADED,errorEvent:m.AdEventType.ERROR}))}return breakCaches.get(unit)}
function breakUnit(kind){const m=library();return adTestMode?m.TestIds.INTERSTITIAL:kind==='mission'?(process.env.EXPO_PUBLIC_ADMOB_MISSION_INTERSTITIAL||config.interstitials.mission):(process.env.EXPO_PUBLIC_ADMOB_PAUSE_INTERSTITIAL||config.interstitials.pause)}
export async function preloadBreakAd(kind='mission'){if(!supportsAds)return false;await prepareAds();caches();const unit=breakUnit(kind);if(!unit||!/^ca-app-pub-\d{16}\/\d{10}$/.test(unit))return false;await cacheForBreak(unit).load(unit);return true}
export async function showBreakAd(kind,{uid,date,startedAt}){
 if(!supportsAds||inFlight||rewardWatching||Date.now()-lastFullscreenAt<180000||AppState.currentState!=='active')return false;caches();const unit=breakUnit(kind);if(!unit||!cacheForBreak(unit).peek(unit))return false;inFlight=true;
 try{const key='vivi-ad-frequency:'+uid;let record={};try{record=JSON.parse(await AsyncStorage.getItem(key)||'{}')}catch{}const now=Date.now();if(!canShowBreak({kind,now,startedAt,date,record})||AppState.currentState!=='active')return false;const ad=cacheForBreak(unit).take(unit);if(!ad)return false;await AsyncStorage.setItem(key,JSON.stringify(recordBreak(record,kind,date,now)));lastFullscreenAt=Date.now();const m=library();return await new Promise(resolve=>{let done=false;const off=[];const finish=()=>{if(done)return;done=true;off.forEach(f=>f());resolve(true)};off.push(ad.addAdEventListener(m.AdEventType.CLOSED,finish),ad.addAdEventListener(m.AdEventType.ERROR,finish));try{ad.show().catch(finish)}catch{finish()}})}catch{return false}finally{inFlight=false}
}
export function RankingAd(){const {width}=useWindowDimensions();const p=useTheme(),[ready,setReady]=useState(false),[failed,setFailed]=useState(false);useEffect(()=>{let live=true;(async()=>{if(!adTestMode){const status=await gameRequest('adStatus');if(!status.enabled)return false}return prepareAds()})().then(ok=>{if(live)setReady(ok)}).catch(()=>{});return()=>{live=false}},[]);if(!supportsAds||!ready||failed||width<360)return null;const m=library();return <View style={{alignItems:'center',gap:12,paddingVertical:24,borderTopWidth:1,borderColor:p.border,marginTop:24}}><Text style={{color:p.muted,fontSize:11}}>Publicidade{adTestMode?' · teste':''}</Text><m.BannerAd unitId={adTestMode?m.TestIds.BANNER:config.units.ranking} size={m.BannerAdSize.BANNER} requestOptions={{requestNonPersonalizedAdsOnly:true}} onAdFailedToLoad={()=>setFailed(true)}/></View>}
