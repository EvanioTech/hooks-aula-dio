import { View,Text, StyleSheet, TextInput, Button } from "react-native";
import { useState,useEffect, useReducer} from "react";





const listener = (state: any , action: any) => {
  switch (action.type) {
    case 'add':
      
        return { tasks: [...state.tasks, {name: action.inputValue, isDone:false}] };
      case 'delete':
        return { tasks: [] };
      
    default:
      return state;
  }
}

const Home = () => {
  const [inputValue, setInputValue] = useState("");
  const [state, dispatch] = useReducer(listener, { tasks: [] });
  

    const AddTask = () => {
       dispatch({ type: 'add',  inputValue });
       
    };

    const DeleteTasks = () => {
      dispatch({ type: 'delete' });
    };

  return (
    <View style={styles.container}>
    <View style={styles.container2}>
        <TextInput
          placeholder="Digite sua tarefa"
          style={styles.input}
          value={inputValue}
          onChangeText={(text) => setInputValue(text)}
        />
      <Button title="Adicionar Tarefa" onPress={AddTask} />
    </View>
    {state.tasks.map((item: any) => <Text>{item.name}</Text> )}
    <Text onPress={DeleteTasks}>delete</Text>
   </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
        justifyContent: "center",
        alignItems: "center",
        
  },
    container2: {
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row",
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
  },
    input: {
      borderWidth: 1,
      borderColor: "gray",
      width: 200,
      height: 40,
      margin: 10,
      borderRadius: 5,
    }
});

export default Home;