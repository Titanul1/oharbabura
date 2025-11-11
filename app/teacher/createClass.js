// app/teacher/createClass.js
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";
import { createClass } from "../../src/helpers/firebaseHelpers";
export default function CreateClassScreen() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");

  const onCreate = async () => {
    try {
      // pentru simplitate folosim placeholder teacherId
      const teacherId = "teacher_uid_placeholder"; // schimbă cu auth.currentUser.uid
      await createClass({ title, description, scheduledAt, teacherId });
      Alert.alert("Class created!");
      router.back(); // revine la dashboard
    } catch (e) {
      Alert.alert("Error", e.message);
    }
  };

  return (
    <View style={{ padding:12 }}>
      <Text>Title</Text>
      <TextInput value={title} onChangeText={setTitle} style={{ borderWidth:1, padding:8, marginBottom:8 }} />

      <Text>Description</Text>
      <TextInput value={description} onChangeText={setDescription} style={{ borderWidth:1, padding:8, marginBottom:8 }} />

      <Text>Scheduled at (YYYY-MM-DD HH:mm)</Text>
      <TextInput value={scheduledAt} onChangeText={setScheduledAt} placeholder="2025-11-15 14:00" style={{ borderWidth:1, padding:8, marginBottom:12 }} />

      <Button title="Create" onPress={onCreate} />
    </View>
  );
}
