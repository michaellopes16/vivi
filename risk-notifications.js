import {Platform} from 'react-native';
import * as Notifications from 'expo-notifications';
import {ensureSoundChannels,soundChannels} from './notification-channels';
let queue=Promise.resolve();
export function refreshRiskAlerts({date,eligible}){
 if(Platform.OS==='web')return;
 queue=queue.catch(()=>{}).then(async()=>{
  const list=await Notifications.getAllScheduledNotificationsAsync();
  await Promise.all(list.filter(n=>n.content.data?.riskDate).map(n=>Notifications.cancelScheduledNotificationAsync(n.identifier)));
  if(!eligible)return;
  await ensureSoundChannels();
  for(const hour of [21,23]){const at=new Date(date+'T12:00:00');at.setHours(hour,0,0,0);if(at<=new Date())continue;
   await Notifications.scheduleNotificationAsync({content:{title:hour===23?'😠 Vivi: vamos salvar essa chama?':'🥺 Vivi está preocupada com sua ofensiva',body:'Complete sua rotina antes da meia-noite. Você consegue!',color:hour===23?'#D95C3B':'#739CB4',sound:soundChannels.main.sound,data:{riskDate:date,mood:hour===23?'angry':'worried'}},trigger:{type:Notifications.SchedulableTriggerInputTypes.DATE,date:at,channelId:soundChannels.main.id}});
  }
 });
 return queue;
}
