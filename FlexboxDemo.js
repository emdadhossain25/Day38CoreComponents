import { StyleSheet, Text, View, ScrollView } from "react-native";

export default function FlexboxDemo() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.title}>Flexbox Layouts</Text>

        {/* Row Layout */}
        <View style={styles.demo}>
          <Text style={styles.label}>Flex Direction: Row</Text>
          <View style={styles.rowContainer}>
            <View style={[styles.box, { backgroundColor: "#FF6B6B" }]}>
              <Text style={styles.boxText}>1</Text>
            </View>
            <View style={[styles.box, { backgroundColor: "#4ECDC4" }]}>
              <Text style={styles.boxText}>2</Text>
            </View>
            <View style={[styles.box, { backgroundColor: "#45B7D1" }]}>
              <Text style={styles.boxText}>3</Text>
            </View>
          </View>
        </View>

        {/* Column Layout */}
        <View style={styles.demo}>
          <Text style={styles.label}>Flex Direction: Column (default)</Text>
          <View style={styles.columnContainer}>
            <View style={[styles.box, { backgroundColor: "#FF6B6B" }]}>
              <Text style={styles.boxText}>1</Text>
            </View>
            <View style={[styles.box, { backgroundColor: "#4ECDC4" }]}>
              <Text style={styles.boxText}>2</Text>
            </View>
            <View style={[styles.box, { backgroundColor: "#45B7D1" }]}>
              <Text style={styles.boxText}>3</Text>
            </View>
          </View>
        </View>

        {/* Justify Content */}
        <View style={styles.demo}>
          <Text style={styles.label}>Justify Content: Space Between</Text>
          <View style={styles.spaceBetween}>
            <View style={[styles.smallBox, { backgroundColor: "#FF6B6B" }]} />
            <View style={[styles.smallBox, { backgroundColor: "#4ECDC4" }]} />
            <View style={[styles.smallBox, { backgroundColor: "#45B7D1" }]} />
          </View>
        </View>

        {/* Align Items */}
        <View style={styles.demo}>
          <Text style={styles.label}>Align Items: Center</Text>
          <View style={styles.centerContainer}>
            <View style={[styles.box, { backgroundColor: "#FF6B6B" }]}>
              <Text style={styles.boxText}>Centered!</Text>
            </View>
          </View>
        </View>

        {/* Flex Grow */}
        <View style={styles.demo}>
          <Text style={styles.label}>Flex: 1 (Fill Space)</Text>
          <View style={styles.rowContainer}>
            <View style={[styles.flexBox, { backgroundColor: "#FF6B6B" }]}>
              <Text style={styles.boxText}>Flex: 1</Text>
            </View>
            <View style={[styles.box, { backgroundColor: "#4ECDC4" }]}>
              <Text style={styles.boxText}>Fixed</Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  section: {
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
  },
  demo: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
    color: "#333",
  },
  rowContainer: {
    flexDirection: "row",
    height: 80,
  },
  columnContainer: {
    flexDirection: "column",
  },
  spaceBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    height: 60,
  },
  centerContainer: {
    justifyContent: "center",
    alignItems: "center",
    height: 120,
  },
  box: {
    width: 80,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    margin: 4,
    borderRadius: 8,
  },
  smallBox: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  flexBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    margin: 4,
    borderRadius: 8,
  },
  boxText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
