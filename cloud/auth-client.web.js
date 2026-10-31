import {getAuth,GoogleAuthProvider,signInWithPopup} from 'firebase/auth';
import {firebaseApp} from './firebase-base';
export const auth=firebaseApp?getAuth(firebaseApp):null;
export async function googleLogin(){return signInWithPopup(auth,new GoogleAuthProvider())}
export async function googleLogout(){}
