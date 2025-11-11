// src/screens/Teacher/TeacherHome.js
import { useEffect, useState } from "react";
import { Button, FlatList, Text, TouchableOpacity, View } from "react-native";
import { getClassesForTeacher } from "../../firebase";

export default function TeacherHome({ user, navigation }) {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    async function load() {
      const data = await getClassesForTeacher(user.uid);
      setClasses(data);
    }
    load();
  }, []);

  return (
    <View style={{flex:1, padding:12}}>
      <Button title="Create Class" onPress={() => navigation.navigate("CreateClass", { user })} />
      <FlatList
        data={classes}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <TouchableOpacity onPress={() => navigation.navigate("ClassDetail", { classId: item.id })}>
            <View style={{padding:12, borderBottomWidth:1}}>
              <Text style={{fontWeight:'bold'}}>{item.title}</Text>
              <Text>{item.description}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
