// src/screens/Auth/RegisterScreen.js
import { useState } from "react";
import { Alert, Button, Picker, Text, TextInput, View } from "react-native";
import { registerUser } from "../../firebase";

export default function RegisterScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("student");

  async function onRegister() {
    try {
      await registerUser(email, password, name, role);
    } catch (e) {
      Alert.alert("Register failed", e.message);
    }
  }

  return (
    <View style={{ padding: 16 }}>
      <Text>Name</Text>
      <TextInput value={name} onChangeText={setName} style={{ borderWidth:1, padding:8, marginBottom:8 }} />
      <Text>Email</Text>
      <TextInput value={email} onChangeText={setEmail} autoCapitalize="none" style={{ borderWidth:1, padding:8, marginBottom:8 }} />
      <Text>Password</Text>
      <TextInput value={password} onChangeText={setPassword} secureTextEntry style={{ borderWidth:1, padding:8, marginBottom:8 }} />
      <Text>Role</Text>
      <View style={{ borderWidth:1, marginBottom:12 }}>
        <Picker selectedValue={role} onValueChange={(v) => setRole(v)}>
          <Picker.Item label="Student" value="student" />
          <Picker.Item label="Teacher" value="teacher" />
        </Picker>
      </View>
      <Button title="Register" onPress={onRegister} />
    </View>
  );
}
