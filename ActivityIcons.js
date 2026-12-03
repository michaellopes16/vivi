import {useTheme} from './theme';
import React,{useState} from 'react';
import {View,Text,Pressable,ScrollView,TextInput} from 'react-native';
const {ACTIVITY_ICON_GROUPS,findActivityIcons}=require('./lib/activity-icons.cjs');
export const activityIcons=ACTIVITY_ICON_GROUPS.flatMap(group=>group.icons);
export default function IconChoices({value,onChange}){
 const p=useTheme(),[query,setQuery]=useState(''),[category,setCategory]=useState('all');
 const groups=findActivityIcons({query,category});
 return <View style={{gap:10}}>
  <TextInput accessibilityLabel='Buscar ícone de atividade' placeholder='Buscar: água, corrida, música…' placeholderTextColor={p.muted} value={query} onChangeText={setQuery} style={{minHeight:46,paddingHorizontal:12,borderWidth:1,borderColor:p.border,borderRadius:12,color:p.ink,backgroundColor:p.background}}/>
  <View style={{flexDirection:'row',flexWrap:'wrap',gap:7,paddingBottom:4}}>
   {[{id:'all',label:'Todos'},...ACTIVITY_ICON_GROUPS].map(group=><Pressable key={group.id} accessibilityRole='button' accessibilityState={{selected:category===group.id}} onPress={()=>setCategory(group.id)} style={{maxWidth:'100%',minHeight:44,paddingHorizontal:13,justifyContent:'center',borderRadius:12,borderWidth:1,borderColor:category===group.id?p.green:p.border,backgroundColor:category===group.id?p.greenSoft:p.cardAlt}}><Text selectable={false} style={{color:category===group.id?p.green:p.ink,fontWeight:'700',userSelect:'none'}}>{group.label}</Text></Pressable>)}
  </View>
  <ScrollView nestedScrollEnabled style={{maxHeight:260}} contentContainerStyle={{gap:12,paddingBottom:4}}>
   {groups.map(group=><View key={group.id} style={{gap:7}}><Text style={{color:p.muted,fontSize:12,fontWeight:'700'}}>{group.label}</Text><View style={{flexDirection:'row',flexWrap:'wrap',gap:8}}>{group.icons.map(([icon,label])=><Pressable key={icon} accessibilityRole='button' accessibilityLabel={`Ícone ${label}`} accessibilityState={{selected:value===icon}} onPress={()=>onChange(icon)} style={{width:49,height:49,borderRadius:13,backgroundColor:value===icon?p.orangeSoft:p.cardAlt,borderWidth:2,borderColor:value===icon?p.orange:p.border,alignItems:'center',justifyContent:'center'}}><Text style={{fontSize:24}}>{icon}</Text>{value===icon&&<Text style={{position:'absolute',right:1,top:-3,fontSize:12,fontWeight:'900',color:p.orange}}>✓</Text>}</Pressable>)}</View></View>)}
   {!groups.length&&<Text accessibilityLiveRegion='polite' style={{color:p.muted,paddingVertical:12}}>Nenhum ícone encontrado. Tente outra palavra ou categoria.</Text>}
  </ScrollView>
 </View>;
}
