// src/screens/Student/ClassDetailStudent.js
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Alert, Button, Text, View } from "react-native";
import { db } from "../../firebase";

export default function ClassDetailStudent({ route, navigation, user }) {
  const { classId } = route.params;
  const [classInfo, setClassInfo] = useState(null);

  useEffect(() => {
    async function load() {
      const snap = await getDoc(doc(db, "classes", classId));
      if (snap.exists()) setClassInfo({ id: snap.id, ...snap.data() });
    }
    load();
  }, []);

  function canAttend() {
    const scheduled = classInfo?.scheduledAt ? new Date(classInfo.scheduledAt.seconds * 1000) : null;
    if (!scheduled) return false;
    const now = new Date();
    // simple rule: allow attending only within +-30 minutes
    const diff = Math.abs(now - scheduled);
    return diff <= 1000 * 60 * 30;
  }

  async function onAttend() {
    if (!canAttend()) {
      Alert.alert("Too early or late to join this class");
      return;
    }
    // For this simplified app, the student "joining" does nothing but could call a cloud function / write a presence doc
    Alert.alert("You joined the class (attendance must be marked by teacher).");
  }

  return (
    <View style={{padding:12}}>
      <Text style={{fontSize:18, fontWeight:'bold'}}>{classInfo?.title}</Text>
      <Text>{classInfo?.description}</Text>
      <View style={{height:12}} />
      <Button title="Attend (join)" onPress={onAttend} />
    </View>
  );
}
