import { collection, doc, onSnapshot, runTransaction, serverTimestamp, setDoc, query, where } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';

export const initialSlots = Array.from({ length: 20 }, (_, index) => ({
  id: index + 1,
  status: [2, 5, 7, 11, 14, 16, 18, 20].includes(index + 1) ? 'Occupied' : 'Available',
  zone: ['A', 'B', 'C', 'D'][Math.floor(index / 5)],
}));

export function subscribeToSlots(callback, onError) {
  if (!isFirebaseConfigured || !db) { callback(initialSlots); return () => {}; }
  return onSnapshot(collection(db, 'parkingSlots'), async (snapshot) => {
    if (snapshot.empty) {
      await Promise.all(initialSlots.map((slot) => setDoc(doc(db, 'parkingSlots', String(slot.id)), slot, { merge: true })));
      return;
    }
    callback(snapshot.docs.map((item) => ({ id: Number(item.id), ...item.data() })).sort((a, b) => a.id - b.id));
  }, onError);
}

export async function reserveSlot(slot, user) {
  if (!isFirebaseConfigured || !db) throw new Error('Connect Firebase before making a real booking.');
  const slotRef = doc(db, 'parkingSlots', String(slot.id));
  const bookingRef = doc(collection(db, 'bookings'));
  await runTransaction(db, async (transaction) => {
    const current = await transaction.get(slotRef);
    if (current.exists() && current.data().status === 'Occupied') throw new Error('This parking slot is already occupied. Please choose another one.');
    transaction.set(slotRef, { id: slot.id, zone: slot.zone, status: 'Occupied' }, { merge: true });
    transaction.set(bookingRef, { userId: user.uid, userEmail: user.email || '', slotId: slot.id, zone: slot.zone, status: 'Active', createdAt: serverTimestamp() });
  });
}

export function subscribeToBookings(userId, callback, onError) {
  if (!isFirebaseConfigured || !db) { callback([]); return () => {}; }
  const q = query(collection(db, 'bookings'), where('userId', '==', userId), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snapshot) => callback(snapshot.docs.map((item) => ({ id: item.id, ...item.data() }))), onError);
}
