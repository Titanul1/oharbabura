// src/firebase.js
import { initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  signOut as fbSignOut,
  getAuth,
  signInWithEmailAndPassword,
} from "firebase/auth";
import {
  addDoc,
  collection,
  doc,
  getDocs,
  getFirestore,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where
} from "firebase/firestore";

const firebaseConfig = {

};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Auth helpers
export async function registerUser(email, password, name, role) {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;
  // create user doc
  await setDoc(doc(db, "users", user.uid), {
    name,
    email,
    role,
    createdAt: serverTimestamp()
  });
  return user;
}

export async function loginUser(email, password) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  return credential.user;
}

export async function logout() {
  await fbSignOut(auth);
}

// Classes
export async function createClass({ title, description, scheduledAt, teacherId }) {
  const ref = await addDoc(collection(db, "classes"), {
    title,
    description,
    scheduledAt,
    teacherId,
    createdAt: serverTimestamp()
  });
  return ref.id;
}

export async function getClassesForStudent() {
  const q = query(collection(db, "classes"), orderBy("scheduledAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function getClassesForTeacher(teacherId) {
  const q = query(collection(db, "classes"), where("teacherId", "==", teacherId), orderBy("scheduledAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
}

// Enrollments
export async function enrollStudent(classId, studentId) {
  // check existing enrollment
  const q = query(collection(db, "enrollments"), where("classId", "==", classId), where("studentId", "==", studentId));
  const existing = await getDocs(q);
  if (!existing.empty) throw new Error("Already enrolled");
  const ref = await addDoc(collection(db, "enrollments"), {
    classId,
    studentId,
    enrolledAt: serverTimestamp()
  });
  return ref.id;
}

export async function getEnrollmentsForClass(classId) {
  const q = query(collection(db, "enrollments"), where("classId", "==", classId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
}

// Sessions (starting a class)
export async function startSession({ classId, teacherId }) {
  const ref = await addDoc(collection(db, "sessions"), {
    classId,
    teacherId,
    startedAt: serverTimestamp()
  });
  return ref.id;
}

// Attendance
export async function markAttendance({ sessionId, classId, studentId, status }) {
  // status: "present" | "absent"
  const ref = await addDoc(collection(db, "attendance"), {
    sessionId,
    classId,
    studentId,
    status,
    markedAt: serverTimestamp()
  });
  return ref.id;
}

export async function getAttendanceForClass(classId) {
  const q = query(collection(db, "attendance"), where("classId", "==", classId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
}
