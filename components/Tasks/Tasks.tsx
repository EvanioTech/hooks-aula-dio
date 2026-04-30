import { View, Text, StyleSheet } from "react-native";

const Tasks = () => {
  return (
    <View>
      <Text>Tasks</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
  },
});
export default Tasks;