// src/screens/Student/StudentHome.js
import { useEffect, useState } from "react";
import { Alert, Button, FlatList, Text, View } from "react-native";
import { enrollStudent, getClassesForStudent } from "../../firebase";

export default function StudentHome({ user, navigation }) {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    async function load() {
      const data = await getClassesForStudent();
      setClasses(data);
    }
    load();
  }, []);

  async function onEnroll(classId) {
    try {
      await enrollStudent(classId, user.uid);
      Alert.alert("Enrolled");
    } catch (e) {
      Alert.alert("Error", e.message);
    }
  }

  return (
    <View style={{flex:1, padding:12}}>
      <FlatList
        data={classes}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <View style={{padding:12, borderBottomWidth:1}}>
            <Text style={{fontWeight:'bold'}}>{item.title}</Text>
            <Text>{item.description}</Text>
            <View style={{height:8}} />
            <Button title="Enroll" onPress={() => onEnroll(item.id)} />
            <View style={{height:6}} />
            <Button title="Open" onPress={() => navigation.navigate("ClassDetailStudent", { classId: item.id })} />
          </View>
        )}
      />
    </View>
  );
}
