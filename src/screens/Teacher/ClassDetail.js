// src/screens/Teacher/ClassDetail.js
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Alert, Button, FlatList, Text, View } from "react-native";
import { db, getAttendanceForClass, getEnrollmentsForClass, markAttendance, startSession } from "../../firebase";

export default function ClassDetail({ route, navigation }) {
  const { classId } = route.params;
  const [enrolls, setEnrolls] = useState([]);
  const [classInfo, setClassInfo] = useState(null);
  const [sessionId, setSessionId] = useState(null);
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    async function load() {
      const cSnap = await getDoc(doc(db, "classes", classId));
      if (cSnap.exists()) setClassInfo({ id: cSnap.id, ...cSnap.data() });

      const e = await getEnrollmentsForClass(classId);
      setEnrolls(e);
      // load attendance (all sessions) for quick report
      const a = await getAttendanceForClass(classId);
      setAttendance(a);
    }
    load();
  }, []);

  async function onStart() {
    try {
      const sId = await startSession({ classId, teacherId: classInfo.teacherId });
      setSessionId(sId);
      Alert.alert("Session started");
    } catch (e) {
      Alert.alert("Error", e.message);
    }
  }

  async function onMark(studentId, status) {
    if (!sessionId) {
      Alert.alert("Start session first");
      return;
    }
    try {
      await markAttendance({ sessionId, classId, studentId, status });
      Alert.alert("Marked");
      // reload attendance
      const a = await getAttendanceForClass(classId);
      setAttendance(a);
    } catch (e) {
      Alert.alert("Error", e.message);
    }
  }

  return (
    <View style={{flex:1, padding:12}}>
      <Text style={{fontSize:18, fontWeight:'bold'}}>{classInfo?.title}</Text>
      <Text>{classInfo?.description}</Text>
      <View style={{height:12}} />
      <Button title={sessionId ? "Session active" : "Start Session"} onPress={onStart} disabled={!!sessionId} />
      <View style={{height:12}} />
      <Text style={{fontWeight:'bold'}}>Enrolled students</Text>
      <FlatList
        data={enrolls}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <View style={{padding:8, borderBottomWidth:1, flexDirection:'row', justifyContent:'space-between', alignItems:'center'}}>
            <Text>{item.studentId}</Text>
            <View style={{flexDirection:'row'}}>
              <Button title="Present" onPress={() => onMark(item.studentId, "present")} />
              <View style={{width:8}} />
              <Button title="Absent" onPress={() => onMark(item.studentId, "absent")} />
            </View>
          </View>
        )}
      />
      <View style={{height:12}} />
      <Button title="View Attendance Report" onPress={() => navigation.navigate("AttendanceReport", { classId })} />
    </View>
  );
}
