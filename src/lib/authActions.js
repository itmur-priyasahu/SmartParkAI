import { auth, isFirebaseConfigured } from './firebase';
import { createUserWithEmailAndPassword, sendPasswordResetEmail, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth';

function requireFirebase() {
  if (!isFirebaseConfigured || !auth) throw new Error('Firebase is not configured yet. Add your Firebase keys to the .env file and restart Expo.');
}
export async function signIn(email, password) { requireFirebase(); return signInWithEmailAndPassword(auth, email.trim(), password); }
export async function signUp(name, email, password) {
  requireFirebase();
  const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
  await updateProfile(credential.user, { displayName: name.trim() });
  return credential;
}
export async function resetPassword(email) { requireFirebase(); return sendPasswordResetEmail(auth, email.trim()); }
export async function logOut() { requireFirebase(); return signOut(auth); }
