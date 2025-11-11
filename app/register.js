import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";
import { auth, db } from "../src/firebase";

export default function Register() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");

  const onRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert("Please fill all fields");
      return;
    }
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      // Creăm user doc
      await setDoc(doc(db, "users", cred.user.uid), {
        name,
        email,
        role,
        createdAt: serverTimestamp(),
      });
      Alert.alert("Account created! Login now.");
      router.push("/login");
    } catch (e) {
      Alert.alert("Registration failed", e.message);
    }
  };

  return (
    <View style={{ padding:16 }}>
      <Text>Name</Text>
      <TextInput value={name} onChangeText={setName} style={{ borderWidth:1, padding:8, marginBottom:12 }} />
      <Text>Email</Text>
      <TextInput value={email} onChangeText={setEmail} autoCapitalize="none" style={{ borderWidth:1, padding:8, marginBottom:12 }} />
      <Text>Password</Text>
      <TextInput value={password} onChangeText={setPassword} secureTextEntry style={{ borderWidth:1, padding:8, marginBottom:12 }} />
      <Text>Role</Text>
      <View style={{ flexDirection:"row", marginBottom:12 }}>
        <Button title="Student" onPress={() => setRole("student")} color={role==="student"?"#007AFF":"#888"} />
        <View style={{ width:12 }} />
        <Button title="Teacher" onPress={() => setRole("teacher")} color={role==="teacher"?"#007AFF":"#888"} />
      </View>
      <Button title="Register" onPress={onRegister} />
    </View>
  );
}
