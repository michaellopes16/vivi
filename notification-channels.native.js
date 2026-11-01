import {requireOptionalNativeModule} from 'expo-modules-core';
import * as Notifications from 'expo-notifications';
export const soundChannels=require('./lib/notification-sounds.cjs');
export async function ensureSoundChannels(){const native=requireOptionalNativeModule('ViviNative');if(native?.ensureSoundChannels){native.ensureSoundChannels();return}for(const channel of Object.values(soundChannels))await Notifications.setNotificationChannelAsync(channel.id,{name:channel.name,sound:channel.sound,importance:Notifications.AndroidImportance.DEFAULT})}
