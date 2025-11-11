import { useRouter } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";
import { auth, db } from "../src/firebase";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onLogin = async () => {
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      const snap = await getDoc(doc(db, "users", cred.user.uid));
      if (snap.exists()) {
        const role = snap.data().role;
        // Trimitem utilizatorul la dashboard în funcție de rol
        if (role === "teacher") router.push("/teacher/dashboard");
        else router.push("/student/dashboard");
      } else {
        Alert.alert("User doc not found!");
      }
    } catch (e) {
      Alert.alert("Login failed", e.message);
    }
  };

  return (
    <View style={{ padding:16, justifyContent:"center", flex:1 }}>
      <Text>Email</Text>
      <TextInput value={email} onChangeText={setEmail} autoCapitalize="none" style={{ borderWidth:1, padding:8, marginBottom:12 }} />
      <Text>Password</Text>
      <TextInput value={password} onChangeText={setPassword} secureTextEntry style={{ borderWidth:1, padding:8, marginBottom:12 }} />
      <Button title="Login" onPress={onLogin} />
    </View>
  );
}
