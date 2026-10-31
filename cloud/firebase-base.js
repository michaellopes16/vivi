import {initializeApp,getApps} from 'firebase/app';
import {getFirestore} from 'firebase/firestore';
import publicConfig from '../firebase.public.json';
export const firebaseConfig={...publicConfig};
export const firebaseReady=!!(firebaseConfig.apiKey&&firebaseConfig.projectId&&firebaseConfig.appId);
export const firebaseApp=firebaseReady?(getApps()[0]||initializeApp(firebaseConfig)):null;
export const db=firebaseApp?getFirestore(firebaseApp):null;
