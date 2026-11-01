import './avatar-asset-loader';
import React from 'react';
import {View} from 'react-native';
import {SvgXml} from 'react-native-svg';
import {avatarSvg} from './lib/avatar.cjs';
export default function Avatar({avatar,config,size=44,label='Meu avatar'}){return <View accessibilityLabel={label} style={{width:size,height:size,borderRadius:size/2,overflow:'hidden'}}><SvgXml xml={avatarSvg(avatar||config)} width={size} height={size}/></View>}
