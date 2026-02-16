import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";

export default function ProfileCard() {
  const [following, setFollowing] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        {/* Profile Image */}
        <Image
          source={{ uri: "https://i.pravatar.cc/300" }}
          style={styles.avatar}
        />

        {/* Name & Title */}
        <Text style={styles.name}>Emdad Hossain</Text>
        <Text style={styles.title}>Full Stack Developer</Text>
        <Text style={styles.bio}>
          Building AI-powered mobile apps | 15 years experience | 100 Days of
          Code 🚀
        </Text>

        {/* Stats Row */}
        <View style={styles.statsContainer}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>127</Text>
            <Text style={styles.statLabel}>Projects</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statNumber}>1.2K</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statNumber}>456</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.primaryButton]}
            onPress={() => setFollowing(!following)}
          >
            <Text style={styles.primaryButtonText}>
              {following ? "✓ Following" : "+ Follow"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.button, styles.secondaryButton]}>
            <Text style={styles.secondaryButtonText}>Message</Text>
          </TouchableOpacity>
        </View>

        {/* Skills */}
        <View style={styles.skillsContainer}>
          <Text style={styles.skillsTitle}>Skills</Text>
          <View style={styles.skillsRow}>
            <View style={styles.skill}>
              <Text style={styles.skillText}>React Native</Text>
            </View>
            <View style={styles.skill}>
              <Text style={styles.skillText}>Python</Text>
            </View>
            <View style={styles.skill}>
              <Text style={styles.skillText}>ML/AI</Text>
            </View>
          </View>
          <View style={styles.skillsRow}>
            <View style={styles.skill}>
              <Text style={styles.skillText}>TypeScript</Text>
            </View>
            <View style={styles.skill}>
              <Text style={styles.skillText}>Node.js</Text>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 16,
    borderWidth: 4,
    borderColor: "#007AFF",
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    color: "#666",
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    color: "#888",
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 20,
  },
  statsContainer: {
    flexDirection: "row",
    width: "100%",
    marginBottom: 24,
  },
  stat: {
    flex: 1,
    alignItems: "center",
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  statLabel: {
    fontSize: 12,
    color: "#888",
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    backgroundColor: "#e0e0e0",
  },
  buttonContainer: {
    flexDirection: "row",
    width: "100%",
    marginBottom: 24,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    marginHorizontal: 4,
  },
  primaryButton: {
    backgroundColor: "#007AFF",
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  secondaryButton: {
    backgroundColor: "#f0f0f0",
  },
  secondaryButtonText: {
    color: "#333",
    fontSize: 16,
    fontWeight: "600",
  },
  skillsContainer: {
    width: "100%",
  },
  skillsTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 12,
  },
  skillsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 8,
  },
  skill: {
    backgroundColor: "#E8F4FF",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  skillText: {
    color: "#007AFF",
    fontSize: 14,
    fontWeight: "500",
  },
});
