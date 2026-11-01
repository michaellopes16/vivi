import {getAuth,initializeAuth,getReactNativePersistence,GoogleAuthProvider,signInWithCredential} from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {GoogleSignin} from '@react-native-google-signin/google-signin';
import {firebaseApp,firebaseConfig} from './firebase-base';
let client=null;
if(firebaseApp){try{client=initializeAuth(firebaseApp,{persistence:getReactNativePersistence(AsyncStorage)})}catch(e){if(e.code!=='auth/already-initialized')throw e;client=getAuth(firebaseApp)}}
export const auth=client;
export async function googleLogout(){try{await GoogleSignin.signOut()}catch{}}
export async function googleLogin(){const webClientId=process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID||firebaseConfig.googleWebClientId;if(!webClientId)throw Object.assign(new Error('Google não configurado neste build.'),{code:'auth/google-not-configured'});GoogleSignin.configure({webClientId});await GoogleSignin.hasPlayServices({showPlayServicesUpdateDialog:true});const result=await GoogleSignin.signIn();const idToken=result.data?.idToken||result.idToken;if(!idToken)throw Object.assign(new Error('Login cancelado'),{code:'auth/popup-closed-by-user'});return signInWithCredential(auth,GoogleAuthProvider.credential(idToken));}

export async function reauthenticateAccount(user,password){const {EmailAuthProvider,reauthenticateWithCredential}=await import('firebase/auth');if(user.providerData.some(p=>p.providerId==='google.com')){GoogleSignin.configure({webClientId:process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID||firebaseConfig.googleWebClientId});const result=await GoogleSignin.signIn();const token=result.data?.idToken||result.idToken;if(!token)throw Error('Login cancelado');return reauthenticateWithCredential(user,GoogleAuthProvider.credential(token));}return reauthenticateWithCredential(user,EmailAuthProvider.credential(user.email,password))}
