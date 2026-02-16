import { useState } from "react";
import { StyleSheet, View, TouchableOpacity, Text } from "react-native";
import ProfileCard from "./ProfileCard";
import ListDemo from "./ListDemo";
import FlexboxDemo from "./FlexboxDemo";

export default function App() {
  const [screen, setScreen] = useState("profile");

  return (
    <View style={styles.container}>
      {screen === "profile" && <ProfileCard />}
      {screen === "list" && <ListDemo />}
      {screen === "flexbox" && <FlexboxDemo />}

      {/* Navigation */}
      <View style={styles.nav}>
        <TouchableOpacity
          style={[
            styles.navButton,
            screen === "profile" && styles.activeButton,
          ]}
          onPress={() => setScreen("profile")}
        >
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navButton, screen === "list" && styles.activeButton]}
          onPress={() => setScreen("list")}
        >
          <Text style={styles.navText}>List</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.navButton,
            screen === "flexbox" && styles.activeButton,
          ]}
          onPress={() => setScreen("flexbox")}
        >
          <Text style={styles.navText}>Flexbox</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  nav: {
    flexDirection: "row",
    backgroundColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
  },
  navButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: "center",
    borderRadius: 8,
    marginHorizontal: 4,
  },
  activeButton: {
    backgroundColor: "#007AFF",
  },
  navText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
});
