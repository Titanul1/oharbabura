// src/screens/Auth/LoginScreen.js
import { useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";
import { loginUser } from "../../firebase";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function onLogin() {
    try {
      await loginUser(email, password);
    } catch (e) {
      Alert.alert("Login failed", e.message);
    }
  }

  return (
    <View style={{ padding: 16 }}>
      <Text>Email</Text>
      <TextInput value={email} onChangeText={setEmail} autoCapitalize="none" style={{ borderWidth:1, padding:8, marginBottom:8 }} />
      <Text>Password</Text>
      <TextInput value={password} onChangeText={setPassword} secureTextEntry style={{ borderWidth:1, padding:8, marginBottom:16 }} />
      <Button title="Login" onPress={onLogin} />
      <View style={{height:12}} />
      <Button title="Register" onPress={() => navigation.navigate("Register")} />
    </View>
  );
}
