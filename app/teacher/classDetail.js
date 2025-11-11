// app/teacher/classDetail.js
import { useSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { getEnrollmentsForClass } from "../../src/helpers/firebaseHelpers";

export default function ClassDetailScreen() {
  const { classId } = useSearchParams();
  const [enrolls, setEnrolls] = useState([]);

  const loadEnrollments = async () => {
    const e = await getEnrollmentsForClass(classId);
    setEnrolls(e);
  };

  useEffect(() => {
    loadEnrollments();
  }, []);

  return (
    <View style={{ flex:1, padding:12 }}>
      <Text style={{ fontSize:22, marginBottom:12 }}>Class Detail</Text>

      <Text style={{ fontWeight:"bold" }}>Enrolled students:</Text>
      <FlatList
        data={enrolls}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={{ padding:8, borderBottomWidth:1 }}>
            <Text>{item.studentId}</Text>
          </View>
        )}
      />
    </View>
  );
}
