import {useEffect,useRef,useState} from 'react';
import {AppState,Platform} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import {setPhotoFlow} from './reminders';
import {savePhoto,releasePhoto} from './local-photos';
const {canAttachPhoto}=require('./lib/game-ui.cjs');
export default function useTaskPhotoFlow({uid,state,setPhotos,onMessage}){
 const [busy,setBusy]=useState(false),inFlight=useRef(false),current=useRef(state);current.current=state;const key=`vivi-pending-photo-${uid}`;
 async function store(result,target){if(result?.canceled)return;if(result?.code)throw Error('Não foi possível recuperar a captura. Tente novamente.');const asset=result?.assets?.[0];if(!asset?.uri)return;const s=current.current;if(!canAttachPhoto(s,target)){onMessage('A captura não foi vinculada: essa atividade não está concluída na rotina atual.');return}const uri=await savePhoto(uid,target.date,target.id,asset);setPhotos(previous=>{if(previous[target.id])releasePhoto(previous[target.id]);return {...previous,[target.id]:uri}});onMessage('Foto da conquista salva neste aparelho!')}
 useEffect(()=>{if(Platform.OS!=='android'||!state)return;let active=true;async function recover(){if(inFlight.current)return;inFlight.current=true;try{const raw=await AsyncStorage.getItem(key);if(!raw)return;const result=await ImagePicker.getPendingResultAsync();if(result&&active){await store(result,JSON.parse(raw));await AsyncStorage.removeItem(key)}}catch{if(active)onMessage('Não foi possível recuperar a última foto. Você pode tirar outra.')}finally{await setPhotoFlow(false);inFlight.current=false}}recover();const sub=AppState.addEventListener('change',value=>{if(value==='active')recover()});return()=>{active=false;sub.remove()}},[uid,state?.date,!!state]);
 async function photo(task,camera=false){if(inFlight.current)return;inFlight.current=true;setBusy(true);const target={id:String(task.id),date:current.current.date};try{if(camera){const permission=await ImagePicker.requestCameraPermissionsAsync();if(!permission.granted){onMessage('Permita a câmera para registrar sua conquista.');return}}await AsyncStorage.setItem(key,JSON.stringify(target));await setPhotoFlow(true);const result=await(camera?ImagePicker.launchCameraAsync:ImagePicker.launchImageLibraryAsync)({mediaTypes:['images'],quality:Platform.OS==='android'?1:.8,allowsEditing:false,base64:false,exif:false});await store(result,target);await AsyncStorage.removeItem(key)}catch{onMessage('Não foi possível abrir ou salvar a foto. Tente a galeria ou confira a permissão da câmera.')}finally{await setPhotoFlow(false);inFlight.current=false;setBusy(false)}}
 return {photo,busy};
}
