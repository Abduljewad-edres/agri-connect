import {
  collection, getDocs, doc, getDoc, setDoc,
  deleteDoc, onSnapshot, query, orderBy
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
  return onSnapshot(
    q,
    snap => {
      callback(snap.docs.map(d => ({ ...d.data(), _docId: d.id })));
    },
    err => {
      console.error(`Firestore subscribe error (${name}):`, err);
    }
  );
}

export async function addItem(collectionName, item) {
  const docId = String(item._docId || item.id);
  const clean = Object.fromEntries(Object.entries(item).filter(([k]) => k !== '_docId'));
  const docRef = doc(db, collectionName, docId);
  await setDoc(docRef, clean);
  return { ...clean, _docId: docId };
}

export async function updateItem(collectionName, item, docId = null) {
  const targetId = String(docId || item._docId || item.id);
  const clean = Object.fromEntries(Object.entries(item).filter(([k]) => k !== '_docId'));
  const docRef = doc(db, collectionName, targetId);
  await setDoc(docRef, clean, { merge: true });
}

export async function deleteItem(collectionName, id, docId = null) {
  const targetId = String(docId || id);
  await deleteDoc(doc(db, collectionName, targetId));
}

export async function addOrder(order) {
  const docId = String(order.id);
  const docRef = doc(db, 'orders', docId);
  await setDoc(docRef, order);
  return { ...order, _docId: docId };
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
