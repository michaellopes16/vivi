import {requireOptionalNativeModule} from 'expo-modules-core';
export function playCelebrationSound(){try{requireOptionalNativeModule('ViviNative')?.playCelebrationSound?.()}catch{}}
