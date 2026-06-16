import React, { useState } from 'react';
import { View, Text, Button, TextInput } from 'react-native';
import TaskCard from '../components/TaskCard';
import {
  agregarTarea,
  eliminarTarea,
  editarTarea,
  terminarTarea,
  completarSubtarea,
} from '../storage/taskStorage';

function HomeScreen() {
  const [tareas, setTareas] = useState([]);
  const [texto, setTexto] = useState('');
  const [referencia, setReferencia] = useState('');

  return (
    <View>
      <Text>Mis Tareas</Text>

      <TextInput
        placeholder="Escribe una tarea"
        value={texto}
        onChangeText={setTexto}
      />

      <TextInput
        placeholder="Referencia"
        value={referencia}
        onChangeText={setReferencia}
      />

      <Button
        title="Agregar"
        onPress={() => {
          setTareas(agregarTarea(tareas, texto, referencia));
          setTexto('');
          setReferencia('');
        }}
      />

      {tareas.map(tarea => (
        <TaskCard
          key={tarea.id}
          tarea={tarea}
          onEliminar={id => setTareas(eliminarTarea(tareas, id))}
          onEditar={id => setTareas(editarTarea(tareas, id, texto, referencia))}
          onTerminar={id => setTareas(terminarTarea(tareas, id))}
          onCompletarSubtarea={(idTarea, idSub) =>
            setTareas(completarSubtarea(tareas, idTarea, idSub))
          }
        />
      ))}

      <Text>Total: {tareas.length}</Text>
    </View>
  );
}

export default HomeScreen;
