// Firestore service layer for Pulse — repair marketplace app
// Wire this into screens once `npm install firebase` succeeds and
// src/config/firebase.js has real config values.
//
// Collections:
//   problems          { id, title, description, category, urgency, budget,
//                       location, customerId, customerName, customerPhone,
//                       status, assignedTechId, assignedTechName, quote,
//                       photos, createdAt, updatedAt }
//   problems/{id}/quotes  { id, techId, techName, amount, message, status,
//                          createdAt }   status: pending | accepted | rejected
//   problems/{id}/messages { id, senderId, senderName, senderRole, text,
//                           createdAt }  senderRole: customer | technician
//   transactions      { id, problemId, techId, amount, status, createdAt }  status: pending | paid | refunded

import {
  collection,
  doc,
  addDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore';

import { db } from '../config/firebase';

// ---------- Problems ----------

export const problemsRef = () => collection(db, 'problems');

export const createProblem = async (problemData) => {
  const docRef = await addDoc(collection(db, 'problems'), {
    ...problemData,
    status: 'open',
    quote: null,
    assignedTechId: null,
    assignedTechName: null,
    photos: problemData.photos || [],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
};

export const getProblem = async (id) => {
  const snap = await getDoc(doc(db, 'problems', id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
};

export const getOpenProblems = async () => {
  const q = query(
    collection(db, 'problems'),
    where('status', '==', 'open'),
    orderBy('createdAt', 'desc')
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const getProblemsByCustomer = async (customerId) => {
  const q = query(
    collection(db, 'problems'),
    where('customerId', '==', customerId),
    orderBy('createdAt', 'desc')
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const getProblemsByTechnician = async (techId) => {
  const q = query(
    collection(db, 'problems'),
    where('assignedTechId', '==', techId),
    orderBy('createdAt', 'desc')
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const updateProblem = async (id, updates) => {
  await updateDoc(doc(db, 'problems', id), {
    ...updates,
    updatedAt: serverTimestamp(),
  });
};

export const acceptQuote = async (problemId, quoteId, techId, techName, amount) => {
  // Accept a quote: assign tech, set quote, flip status to 'quoted' (awaiting customer confirmation)
  await updateDoc(doc(db, 'problems', problemId), {
    status: 'quoted',
    assignedTechId: techId,
    assignedTechName: techName,
    quote: amount,
    updatedAt: serverTimestamp(),
  });
  // Mark this quote as accepted, others as rejected
  const quotesSnap = await getDocs(
    query(collection(db, 'problems', problemId, 'quotes'), where('status', '==', 'pending'))
  );
  for (const qDoc of quotesSnap.docs) {
    await updateDoc(qDoc.ref, {
      status: qDoc.id === quoteId ? 'accepted' : 'rejected',
    });
  }
};

export const startJob = async (problemId) => {
  await updateDoc(doc(db, 'problems', problemId), {
    status: 'in_progress',
    updatedAt: serverTimestamp(),
  });
};

export const completeJob = async (problemId) => {
  await updateDoc(doc(db, 'problems', problemId), {
    status: 'completed',
    updatedAt: serverTimestamp(),
  });
};

// ---------- Quotes ----------

export const submitQuote = async (problemId, quoteData) => {
  const docRef = await addDoc(collection(db, 'problems', problemId, 'quotes'), {
    ...quoteData,
    status: 'pending',
    createdAt: serverTimestamp(),
  });
  return docRef.id;
};

export const getQuotes = async (problemId) => {
  const q = query(
    collection(db, 'problems', problemId, 'quotes'),
    orderBy('createdAt', 'desc')
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

// ---------- Messages ----------

export const sendMessage = async (problemId, messageData) => {
  const docRef = await addDoc(collection(db, 'problems', problemId, 'messages'), {
    ...messageData,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
};

export const subscribeToMessages = (problemId, onMessage) => {
  const q = query(
    collection(db, 'problems', problemId, 'messages'),
    orderBy('createdAt', 'asc')
  );
  return onSnapshot(q, (snap) => {
    const messages = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    onMessage(messages);
  });
};

// ---------- Transactions / Earnings ----------

export const recordTransaction = async (transactionData) => {
  const docRef = await addDoc(collection(db, 'transactions'), {
    ...transactionData,
    status: 'pending',
    createdAt: serverTimestamp(),
  });
  return docRef.id;
};

export const getTransactionsByTechnician = async (techId) => {
  const q = query(
    collection(db, 'transactions'),
    where('techId', '==', techId),
    orderBy('createdAt', 'desc')
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};
