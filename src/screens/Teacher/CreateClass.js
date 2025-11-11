// src/screens/Teacher/CreateClass.js
import { useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";
import { createClass } from "../../firebase";

export default function CreateClass({ navigation, route }) {
  const { user } = route.params;
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");

  async function onCreate() {
    try {
      // scheduledAt is an ISO string for simplicity — convert on server if needed
      await createClass({
        title,
        description,
        scheduledAt: new Date(scheduledAt),
        teacherId: user.uid
      });
      Alert.alert("Created");
      navigation.goBack();
    } catch (e) {
      Alert.alert("Error", e.message);
    }
  }

  return (
    <View style={{ padding: 12 }}>
      <Text>Title</Text>
      <TextInput value={title} onChangeText={setTitle} style={{ borderWidth:1, padding:8, marginBottom:8 }} />
      <Text>Description</Text>
      <TextInput value={description} onChangeText={setDescription} style={{ borderWidth:1, padding:8, marginBottom:8 }} />
      <Text>Scheduled at (YYYY-MM-DD hh:mm)</Text>
      <TextInput value={scheduledAt} onChangeText={setScheduledAt} placeholder="2025-11-15 14:00" style={{ borderWidth:1, padding:8, marginBottom:12 }} />
      <Button title="Create" onPress={onCreate} />
    </View>
  );
}
