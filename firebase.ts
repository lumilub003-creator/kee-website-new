import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import {
  getFirestore,
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy
} from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import firebaseConfigData from '../../firebase-applet-config.json';

// Initialize Firebase App
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfigData);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(
  app,
  firebaseConfigData.firestoreDatabaseId || undefined
);
export const storage = getStorage(app);

export default app;

// Firebase Firestore Helpers with real-time sync capabilities
export async function syncCollectionToFirestore<T extends { id?: string; orderId?: string }>(
  collectionName: string,
  items: T[],
  idKey: keyof T = 'id'
) {
  try {
    for (const item of items) {
      const docId = String(item[idKey] || item.id || item.orderId);
      if (docId) {
        await setDoc(doc(db, collectionName, docId), item, { merge: true });
      }
    }
  } catch (err) {
    console.warn(`Firestore sync warning for ${collectionName}:`, err);
  }
}

export async function saveDocumentToFirestore<T>(
  collectionName: string,
  docId: string,
  data: T
) {
  try {
    await setDoc(doc(db, collectionName, docId), data, { merge: true });
  } catch (err) {
    console.warn(`Failed to save document ${docId} to ${collectionName}:`, err);
  }
}

export async function deleteDocumentFromFirestore(
  collectionName: string,
  docId: string
) {
  try {
    await deleteDoc(doc(db, collectionName, docId));
  } catch (err) {
    console.warn(`Failed to delete document ${docId} from ${collectionName}:`, err);
  }
}

export async function fetchCollectionFromFirestore<T>(collectionName: string): Promise<T[]> {
  try {
    const snapshot = await getDocs(collection(db, collectionName));
    return snapshot.docs.map((doc) => doc.data() as T);
  } catch (err) {
    console.warn(`Failed to fetch ${collectionName} from Firestore:`, err);
    return [];
  }
}

export function subscribeToCollection<T>(
  collectionName: string,
  onData: (data: T[]) => void
) {
  try {
    return onSnapshot(
      collection(db, collectionName),
      (snapshot) => {
        const items = snapshot.docs.map((doc) => doc.data() as T);
        onData(items);
      },
      (error) => {
        console.warn(`Realtime listener error on ${collectionName}:`, error);
      }
    );
  } catch (e) {
    console.warn(`Subscription failed for ${collectionName}:`, e);
    return () => {};
  }
}
