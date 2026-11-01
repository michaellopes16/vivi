import * as FS from 'expo-file-system/legacy';
const folder=(uid,date)=>`${FS.documentDirectory}vivi-photos/${encodeURIComponent(uid)}/${date}/`;
const file=(uid,date,id)=>`${folder(uid,date)}${encodeURIComponent(id)}.jpg`;
export async function savePhoto(uid,date,id,asset){const info=await FS.getInfoAsync(asset.uri);if(info.size>15*1024*1024)throw Error('Escolha uma foto com até 15 MB.');await FS.makeDirectoryAsync(folder(uid,date),{intermediates:true});const target=file(uid,date,id);await FS.copyAsync({from:asset.uri,to:target});return `${target}?v=${Date.now()}`}
export async function getPhoto(uid,date,id){const target=file(uid,date,id);return (await FS.getInfoAsync(target)).exists?target:null}
export async function deletePhoto(uid,date,id){await FS.deleteAsync(file(uid,date,id),{idempotent:true})}
export async function saveExport(uid,uri,name){const target=folder(uid,'exports');await FS.makeDirectoryAsync(target,{intermediates:true});const path=`${target}${Date.now()}-${name}`;await FS.copyAsync({from:uri,to:path});return path}
export function releasePhoto(){}
export async function clearAccountPhotos(uid){await FS.deleteAsync(`${FS.documentDirectory}vivi-photos/${encodeURIComponent(uid)}/`,{idempotent:true})}
