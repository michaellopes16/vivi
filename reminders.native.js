import {requireOptionalNativeModule} from 'expo-modules-core';
const native=requireOptionalNativeModule('ViviNative');
export async function syncReminders({uid,state}){if(native)native.sync(JSON.stringify({uid,date:state.date,tasks:state.tasks,done:state.history[state.date]==='done',preferences:state.profile.preferences}))}
export async function clearReminders(){native?.clear()}

export async function setPhotoFlow(active){native?.setPhotoFlow(active)}
export async function getNotificationEvents(){try{return JSON.parse(native?.pendingEvents()||'[]')}catch{return []}}
export async function ackNotificationEvents(events){native?.ackEvents(JSON.stringify(events.map(e=>e.id)))}
