import { useSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Button, StyleSheet, Text, View } from "react-native";
import { getClassById } from "../../src/helpers/firebaseHelpers";

export default function ClassDetailStudent() {
  const { classId } = useSearchParams();
  const [classInfo, setClassInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const c = await getClassById(classId);
        setClassInfo(c);
      } catch (e) {
        Alert.alert("Error", e.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [classId]);

  const canAttend = () => {
    if (!classInfo?.scheduledAt) return false;
    const scheduled = new Date(classInfo.scheduledAt.seconds * 1000);
    const now = new Date();
    const diff = Math.abs(now - scheduled);
    return diff <= 1000 * 60 * 30; // +-30 min
  };

  const onAttend = () => {
    if (!canAttend()) return Alert.alert("Too early or late to join class");
    Alert.alert("You joined the class! Attendance will be marked by the teacher.");
  };

  if (loading) {
    return (
      <View style={{flex:1, justifyContent:'center', alignItems:'center'}}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{classInfo?.title}</Text>
      <Text style={styles.description}>{classInfo?.description}</Text>
      <Text style={styles.date}>
        Scheduled: {classInfo?.scheduledAt ? new Date(classInfo.scheduledAt.seconds * 1000).toLocaleString() : "N/A"}
      </Text>
      <View style={{ marginTop:12 }}>
        <Button title="Join Class" onPress={onAttend} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:16, backgroundColor:"#f0f2f5" },
  title: { fontSize:20, fontWeight:"bold", marginBottom:8 },
  description: { fontSize:16, color:"#555", marginBottom:6 },
  date: { fontSize:14, color:"#888" }
});
