import {collection,collectionGroup,doc,getDoc,getDocs,query,where,limit,setDoc,writeBatch,serverTimestamp} from 'firebase/firestore';
import {gameRequest} from './game-service';
import {deleteUser} from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {db} from './firebase-base';
import {reauthenticateAccount} from './auth-client';
import {clearAccountPhotos} from '../local-photos';
import {clearReminders} from '../reminders';
export async function removeAccount(user,password){await reauthenticateAccount(user,password);await gameRequest('deleteData');const uid=user.uid;
 const tombstone=doc(db,'deletedAccounts',uid);if(!(await getDoc(tombstone)).exists())await setDoc(tombstone,{ownerUid:uid,deletedAt:serverTimestamp()});
 const refs=new Map();const add=ref=>refs.set(ref.path,ref);
 const following=await getDocs(collection(db,'connections',uid,'following')),followers=await getDocs(collection(db,'connections',uid,'followers'));
 const pairs=[];following.forEach(d=>pairs.push([d.ref,doc(db,'connections',d.id,'followers',uid)]));followers.forEach(d=>pairs.push([d.ref,doc(db,'connections',d.id,'following',uid)]));
 for(let i=0;i<pairs.length;i+=8){const batch=writeBatch(db);pairs.slice(i,i+8).flat().forEach(ref=>batch.delete(ref));await batch.commit()}
 const inbox=await getDocs(collection(db,'pokes',uid,'from'));inbox.forEach(d=>add(d.ref));
 const outbox=await getDocs(query(collectionGroup(db,'from'),where('from','==',uid)));outbox.forEach(d=>add(d.ref));
 const groups=await getDocs(query(collection(db,'challenges'),where('creator','==',uid),limit(100)));for(const group of groups.docs){const members=await getDocs(query(collection(db,'challenges',group.id,'members'),limit(100)));members.forEach(d=>add(d.ref));add(group.ref)}
 const memberships=await getDocs(collection(db,'challengeLists',uid,'items'));memberships.forEach(d=>{add(d.ref);add(doc(db,'challenges',d.id,'members',uid))});
 // Delete membership and mirrors together; deletion validators allow the tombstoned owner.
 const all=[...refs.values(),doc(db,'publicProfiles',uid),doc(db,'users',uid,'app','state')];for(let i=0;i<all.length;i+=100){const batch=writeBatch(db);all.slice(i,i+100).forEach(ref=>batch.delete(ref));await batch.commit()}
 await clearReminders();await clearAccountPhotos(uid);await AsyncStorage.removeItem(`viva-account-${uid}`);await deleteUser(user);
}
