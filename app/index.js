import { useRouter } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { auth } from "../src/firebase";

export default function Home() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        router.replace("/dashboard"); // trimite la dashboard dacă deja logat
      } else {
        setChecking(false);
      }
    });
    return unsub;
  }, []);

  if (checking) return <View style={{flex:1, justifyContent:"center", alignItems:"center"}}><Text>Loading...</Text></View>;

  return (
    <View style={{ flex:1, justifyContent:"center", alignItems:"center" }}>
      <Text style={{ fontSize:26, marginBottom:30 }}>Attendance App</Text>
      <TouchableOpacity onPress={() => router.push("/login")} style={{ backgroundColor:"#007AFF", padding:12, borderRadius:8, marginVertical:5 }}>
        <Text style={{ color:"white", fontSize:18 }}>Login</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => router.push("/register")} style={{ backgroundColor:"#34C759", padding:12, borderRadius:8, marginVertical:5 }}>
        <Text style={{ color:"white", fontSize:18 }}>Register</Text>
      </TouchableOpacity>
    </View>
  );
}
