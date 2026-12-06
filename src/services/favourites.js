import {
  arrayRemove,
  arrayUnion,
  doc,
  onSnapshot,
  setDoc,
} from 'firebase/firestore'
import { db } from '../firebase.js'

export function subscribeToMyFavourites(uid, onData, onError) {
  return onSnapshot(
    doc(db, 'favourites', uid),
    (snapshot) => {
      onData(snapshot.exists() ? snapshot.data().itemIds ?? [] : [])
    },
    onError,
  )
}

export function addFavourite(uid, itemId) {
  return setDoc(
    doc(db, 'favourites', uid),
    { itemIds: arrayUnion(itemId) },
    { merge: true },
  )
}

export function removeFavourite(uid, itemId) {
  return setDoc(
    doc(db, 'favourites', uid),
    { itemIds: arrayRemove(itemId) },
    { merge: true },
  )
}