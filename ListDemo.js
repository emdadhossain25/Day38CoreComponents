import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  FlatList,
  Image,
} from "react-native";

const DUMMY_DATA = [
  { id: "1", title: "Day 37: React Native Setup", likes: 24 },
  { id: "2", title: "Day 38: Core Components", likes: 31 },
  { id: "3", title: "Day 39: Navigation", likes: 18 },
  { id: "4", title: "Day 40: State Management", likes: 42 },
  { id: "5", title: "Day 41: API Integration", likes: 27 },
  { id: "6", title: "Day 42: Native Modules", likes: 15 },
  { id: "7", title: "Day 43: Deploy App", likes: 56 },
];

export default function ListDemo() {
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image
        source={{ uri: `https://picsum.photos/80?random=${item.id}` }}
        style={styles.thumbnail}
      />
      <View style={styles.content}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.likes}>❤️ {item.likes} likes</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Learning Journey</Text>

      <FlatList
        data={DUMMY_DATA}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingTop: 60,
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  list: {
    padding: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 16,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  likes: {
    fontSize: 14,
    color: "#666",
  },
});
