import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore'
import { db } from '../firebase.js'

export function subscribeToVendors(onData, onError) {
  const approvedVendors = query(
    collection(db, 'vendors'),
    where('approved', '==', true),
  )

  return onSnapshot(
    approvedVendors,
    (snapshot) =>
      onData(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError,
  )
}

export function subscribeToPendingVendorApplications(onData, onError) {
  const pendingApplications = query(
    collection(db, 'vendors'),
    where('approved', '==', false),
  )

  return onSnapshot(
    pendingApplications,
    (snapshot) =>
      onData(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError,
  )
}

export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, 'vendors', vendorId),
    (snap) =>
      onData(snap.exists() ? { id: snap.id, ...snap.data() } : null),
    onError,
  )
}

export function subscribeToOwnedVendors(ownerUid, onData, onError) {
  const ownedVendors = query(
    collection(db, 'vendors'),
    where('ownerUid', '==', ownerUid),
  )

  return onSnapshot(
    ownedVendors,
    (snapshot) => {
      const vendors = snapshot.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .filter((item) => item.approved === true)
      onData(vendors)
    },
    onError,
  )
}

export function setVendorOpen(vendorId, isOpen) {
  return updateDoc(doc(db, 'vendors', vendorId), { isOpen })
}

export function subscribeToMenu(vendorId, onData, onError) {
  return onSnapshot(
    collection(db, 'vendors', vendorId, 'menu'),
    (snapshot) =>
      onData(
        snapshot.docs.map((d) => ({ id: d.id, vendorId, ...d.data() })),
      ),
    onError,
  )
}

export function addMenuItem(vendorId, item) {
  return addDoc(collection(db, 'vendors', vendorId, 'menu'), {
    ...item,
    available: true,
    createdAt: serverTimestamp(),
  })
}

export function setItemAvailable(vendorId, itemId, available) {
  return updateDoc(
    doc(db, 'vendors', vendorId, 'menu', itemId),
    { available },
  )
}

export function deleteMenuItem(vendorId, itemId) {
  return deleteDoc(doc(db, 'vendors', vendorId, 'menu', itemId))
}

export async function submitVendorApplication(
  ownerUid,
  { name, location, openHours },
) {
  if (!ownerUid) throw new Error('Sign in before submitting an application.')

  const vendorRef = doc(db, 'vendors', `application-${ownerUid}`)
  const existingVendor = await getDoc(vendorRef)
  if (existingVendor.exists()) {
    throw new Error('You already have a vendor application or profile.')
  }

  await setDoc(vendorRef, {
    name: name.trim(),
    location: location.trim(),
    openHours: openHours.trim(),
    isOpen: true,
    approved: false,
    ownerUid,
    createdAt: serverTimestamp(),
  })
}

export async function approveVendorApplication(application) {
  if (!application.id || !application.ownerUid) {
    throw new Error('This application is missing its vendor or owner ID.')
  }
  if (application.approved !== false) {
    throw new Error('Only pending vendor applications can be approved.')
  }

  const batch = writeBatch(db)
  batch.update(doc(db, 'vendors', application.id), {
    approved: true,
    approvedAt: serverTimestamp(),
  })
  batch.update(doc(db, 'users', application.ownerUid), { role: 'vendor' })
  await batch.commit()
}

export async function seedDemoData(vendors) {
  const batch = writeBatch(db)

  for (const { menu, id, ...vendor } of vendors) {
    batch.set(doc(db, 'vendors', id), {
      ...vendor,
      approved: true,
      ownerUid: null,
    })

    for (const { id: itemId, ...item } of menu) {
      batch.set(doc(db, 'vendors', id, 'menu', itemId), item)
    }
  }

  await batch.commit()
}