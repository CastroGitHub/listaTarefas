import { useState } from "react";
import { View, Text, TextInput, Button,  FlatList, StyleSheet} from "react-native";

export default function App(){
const [task, setTask] = useState("");
const [tasks, setTasks] = useState([]);

const addTask = () =>{
  setTasks([...tasks, {key: Math.random().toString(), value: task}])
  setTask("");
}

const lista = [{
  nome: "Castro",
  idade: "19",
},]
  return(
    <View style = {estilos.app}>
      <Text style={estilos.titulo}>LISTA DE TAREFAS</Text>
      <TextInput style={estilos.input} placeholder="Adicionar Tarefa"
      onChangeText={setTask}
      value={task}/>

      <button title="Adicionar" onPress={addTask}></button>

      <FlatList
      data={task}
      renderItem={({item}) => {
        <Text styles={estilos.tarefa}>{item.value}</Text>
      }}/>
    </View>
  )
}

const estilos = StyleSheet.create({
app:{
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  backGroundColor: '#f3eda0ff',
},
titulo:{
  fontSize: 23,
  fontWeight: 'bold',
  textAlign: 'center',
  marginTop: 150,
},
input:{
  borderWidth: 1.5,
  borderRadius: 5,
  width: 200,
  height: 80,
  marginBottom: 60,
},
tarefa:{
  fontSize: 20,
  borderBottomWidth: 1,
  borderBottomColor: 'blue',
  marginBottom: 25,
},
})