import {Platform} from 'react-native';
import * as Notifications from 'expo-notifications';
import {ensureSoundChannels} from './notification-channels';
import {gameRequest} from './cloud/game-service';
if(Platform.OS!=='web')Notifications.setNotificationHandler({handleNotification:async()=>({shouldShowBanner:true,shouldShowList:true,shouldPlaySound:true,shouldSetBadge:false})});
export async function registerPush(){if(Platform.OS!=='android')return {supported:false};await ensureSoundChannels();const permission=await Notifications.getPermissionsAsync();if(!permission.granted)return {granted:false};const token=await Notifications.getDevicePushTokenAsync();await gameRequest('registerPush',{token:token.data,soundVersion:1});return {registered:true}}

export async function unregisterPush(){if(Platform.OS!=='android')return;const p=await Notifications.getPermissionsAsync();if(!p.granted)return;const token=await Notifications.getDevicePushTokenAsync();await gameRequest('unregisterPush',{token:token.data})}
