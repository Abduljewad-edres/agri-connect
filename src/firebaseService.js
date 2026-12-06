import {
  collection, getDocs, doc, getDoc, setDoc, addDoc,
  updateDoc, deleteDoc, onSnapshot, query, orderBy
} from 'firebase/firestore';
import { db } from './firebase';

// ── Generic helpers ──────────────────────────────────────────────

export async function fetchCollection(name) {
  const snap = await getDocs(collection(db, name));
  return snap.docs.map(d => ({ ...d.data(), _docId: d.id }));
}

export function subscribeCollection(name, callback, orderField = null) {
  const q = orderField
    ? query(collection(db, name), orderBy(orderField, 'desc'))
    : collection(db, name);
  return onSnapshot(q, snap => {
    callback(snap.docs.map(d => ({ ...d.data(), _docId: d.id })));
  });
}

export async function addItem(collectionName, item) {
  const docRef = doc(db, collectionName, String(item.id));
  await setDoc(docRef, item);
  return item;
}

export async function updateItem(collectionName, item) {
  const docRef = doc(db, collectionName, String(item.id));
  await updateDoc(docRef, item);
}

export async function deleteItem(collectionName, id) {
  await deleteDoc(doc(db, collectionName, String(id)));
}

export async function addOrder(order) {
  const docRef = await addDoc(collection(db, 'orders'), order);
  return { ...order, _docId: docRef.id };
}

// ── Settings (single document) ───────────────────────────────────
export function subscribeSettings(callback) {
  return onSnapshot(doc(db, 'meta', 'settings'), snap => {
    if (snap.exists()) callback(snap.data());
  });
}

export async function saveSettings(data) {
  await setDoc(doc(db, 'meta', 'settings'), data, { merge: true });
}

// ── Seed helpers ─────────────────────────────────────────────────
export async function seedCollection(name, items) {
  const existing = await getDocs(collection(db, name));
  if (!existing.empty) return;
  for (const item of items) {
    await setDoc(doc(db, name, String(item.id)), item);
  }
}

export async function seedSettings(data) {
  const snap = await getDoc(doc(db, 'meta', 'settings'));
  if (snap.exists()) return;
  await setDoc(doc(db, 'meta', 'settings'), data);
}

// ── Receipt: convert file to base64 string ───────────────────────
export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => resolve(e.target.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
