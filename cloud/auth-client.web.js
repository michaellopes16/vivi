import {getAuth,GoogleAuthProvider,signInWithPopup} from 'firebase/auth';
import {firebaseApp} from './firebase-base';
export const auth=firebaseApp?getAuth(firebaseApp):null;
export async function googleLogin(){return signInWithPopup(auth,new GoogleAuthProvider())}
export async function googleLogout(){}
export async function reauthenticateAccount(user,password){const {EmailAuthProvider,reauthenticateWithCredential,reauthenticateWithPopup}=await import('firebase/auth');if(user.providerData.some(p=>p.providerId==='google.com'))return reauthenticateWithPopup(user,new GoogleAuthProvider());return reauthenticateWithCredential(user,EmailAuthProvider.credential(user.email,password))}

