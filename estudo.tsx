import { View,Text,StyleSheet } from "react-native";

const Home = () => {
  return (
    <View style={Style.container}>
      <Text style={Style.text}>Home</Text>
    </View>
  );
};

const Style = StyleSheet.create({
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

export default Home;