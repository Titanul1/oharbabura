// app/teacher/dashboard.js
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Button, FlatList, Text, TouchableOpacity, View } from "react-native";
import { getAllClasses, logoutUser } from "../../src/helpers/firebaseHelpers";

export default function TeacherDashboard() {
  const router = useRouter();
  const [classes, setClasses] = useState([]);

  // Încarcă clasele profesorului
  const loadClasses = async () => {
    const all = await getAllClasses();
    // filtrăm clasele doar pentru profesor curent
    // pentru simplitate presupunem că ai uid salvat undeva
    const userUid = "teacher_uid_placeholder"; // schimbă cu auth.currentUser.uid dacă vrei
    const teacherClasses = all.filter(c => c.teacherId === userUid);
    setClasses(teacherClasses);
  };

  useEffect(() => {
    loadClasses();
  }, []);

  const onLogout = async () => {
    await logoutUser();
    router.replace("/");
  };

  return (
    <View style={{flex:1, padding:12}}>
      <Text style={{ fontSize:22, marginBottom:20 }}>Teacher Dashboard</Text>
      <Button title="Log out" onPress={onLogout} />

      <View style={{ height:12 }} />

      <Button title="Create Class" onPress={() => router.push("/teacher/createClass")} />

      <View style={{ height:20 }} />

      <FlatList
        data={classes}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => router.push(`/teacher/classDetail?classId=${item.id}`)}
            style={{ padding:12, borderBottomWidth:1, marginBottom:8 }}
          >
            <Text style={{ fontWeight:"bold" }}>{item.title}</Text>
            <Text>{item.description}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
