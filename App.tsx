import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
import ProfileCard from "./components/ProfileCard";

export default function App() {
  return (
    <View style={styles.container}>
      <ProfileCard
        name="Yehia Moataz"
        role="Mobile Applications Developer"
      />

      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EEF2F7",
    alignItems: "center",
    justifyContent: "center",
  },
});