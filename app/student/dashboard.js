// student/dashboard.js
import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";
import { logoutUser } from "../../src/helpers/firebaseHelpers";

export default function StudentDashboard() {
  const router = useRouter();

  const onLogout = async () => {
    await logoutUser();
    router.replace("/");
  };

  return (
    <View style={{flex:1, justifyContent:"center", alignItems:"center"}}>
      <Text style={{ fontSize:22, marginBottom:20 }}>Student Dashboard</Text>
      <Button title="Log out" onPress={onLogout} />
    </View>
  );
}
