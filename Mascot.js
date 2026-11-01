import React,{useEffect,useRef,useState} from 'react';
import {Animated,Easing,AccessibilityInfo,View,Text,Image,AppState} from 'react-native';
import {SvgXml} from 'react-native-svg';
import {faceSvg,blockedFlameSvg} from './mascot-art';
import {useTheme} from './theme';
const {spriteLayout}=require('./lib/sprite-layout.cjs');
import {spriteAnimations} from './sprite-config';
export function useReducedMotion(){const [reduced,setReduced]=useState(false);useEffect(()=>{AccessibilityInfo.isReduceMotionEnabled().then(setReduced);const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',setReduced);return()=>sub.remove()},[]);return reduced;}
export default function Fox({size=120,mood='happy',animate=true}){
 const [frame,setFrame]=useState(0),[active,setActive]=useState(AppState.currentState!=='background'),reduced=useReducedMotion();
 const animation=spriteAnimations[mood==='satisfied'?'celebrate':mood]||spriteAnimations.happy;
 useEffect(()=>{const sub=AppState.addEventListener('change',s=>setActive(s==='active'));return()=>sub.remove()},[]);
 useEffect(()=>{setFrame(0);if(reduced||!animate||!active)return;let step=0;const t=setInterval(()=>{step=(step+1)%animation.frames.length;setFrame(step)},1000/animation.fps);return()=>clearInterval(t)},[mood,reduced,animate,active]);
 const column=reduced||!animate?animation.still:animation.frames[frame%animation.frames.length];
 const layout=spriteLayout(size,column,animation.row,mood==='celebrate'||mood==='satisfied');
 return <View accessibilityLabel={`Vivi ${{happy:'acenando',satisfied:'satisfeita',celebrate:'comemorando com saltos',worried:'preocupada',angry:'determinada'}[mood]||'acenando'}`} testID={`vivi-sprite-${mood}`} style={{width:size,height:size,alignItems:'center',justifyContent:'center'}}><View style={{width:layout.width,height:layout.height,overflow:'hidden'}}><Image source={require('./assets/vivi-actions-sheet.png')} accessible={false} resizeMode='stretch' style={{position:'absolute',width:layout.imageWidth,height:layout.imageHeight,maxWidth:undefined,left:layout.left,top:layout.top}}/></View></View>
}
export function BrandLogo({size=34,light=false}){const p=useTheme();return <View accessibilityLabel='Vivi — sua rotina ganha vida' style={{flexDirection:'row',gap:9,alignItems:'center'}}><SvgXml xml={faceSvg()} width={size} height={size}/><Text style={{fontSize:size*.9,fontWeight:'900',letterSpacing:-1.5,color:light?'#FFF6E6':p.ink}}>Vivi</Text></View>}
export function BlockIcon({size=25}){return <View accessibilityLabel='Fogo congelado — bloqueio de ofensiva'><SvgXml xml={blockedFlameSvg} width={size} height={size}/></View>}
export function Confetti({reduceMotion=false}){const p=useRef(new Animated.Value(0)).current,systemReduced=useReducedMotion(),reduced=reduceMotion||systemReduced;useEffect(()=>{if(reduced)return;const a=Animated.loop(Animated.timing(p,{toValue:1,duration:2400,easing:Easing.linear,useNativeDriver:true}));a.start();return()=>a.stop()},[reduced]);return <View pointerEvents='none' style={{position:'absolute',inset:0,overflow:'hidden'}}>{Array.from({length:24},(_,i)=><Animated.View key={i} style={{position:'absolute',left:`${(i*41)%100}%`,top:reduced?`${(i*19)%100}%`:-40,width:i%2?7:10,height:i%2?18:8,borderRadius:3,backgroundColor:['#F16A3B','#75A78C','#ECC56F','#9DCADF'][i%4],opacity:reduced?.65:p.interpolate({inputRange:[0,.15,.85,1],outputRange:[0,1,1,0]}),transform:[{translateY:reduced?0:p.interpolate({inputRange:[0,1],outputRange:[-i*13,700-i*3]})},{rotate:reduced?'25deg':p.interpolate({inputRange:[0,1],outputRange:['0deg',`${i%2?360:-360}deg`]})}]}}/>)}</View>}
