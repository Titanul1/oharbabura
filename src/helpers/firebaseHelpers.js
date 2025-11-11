import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";
import { auth, db } from "../firebase";

import {
  addDoc,
  collection,
  doc,
  getDocs,
  query,
  setDoc,
  where
} from "firebase/firestore";

// --- AUTH ---
export const registerUser = async (email, password, name, role) => {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  // creează document simplu în users
  await setDoc(doc(db, "users", cred.user.uid), { name, email, role });
  return cred.user;
};

export const loginUser = async (email, password) => {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
};

export const logoutUser = async () => {
  await signOut(auth);
};

// --- CLASSES ---
export const createClass = async ({ title, description, scheduledAt, teacherId }) => {
  const ref = await addDoc(collection(db, "classes"), { title, description, scheduledAt, teacherId });
  return ref.id;
};

export const getAllClasses = async () => {
  const q = query(collection(db, "classes"));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

// --- ENROLLMENTS ---
export const enrollStudent = async (classId, studentId) => {
  await addDoc(collection(db, "enrollments"), { classId, studentId });
};

export const getEnrollmentsForClass = async (classId) => {
  const q = query(collection(db, "enrollments"), where("classId", "==", classId));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};
