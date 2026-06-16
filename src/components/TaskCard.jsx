import React from 'react';
import { View, Text, Button } from 'react-native';
import { formatoTiempo } from '../storage/taskStorage';

function TaskCard({ tarea, onEliminar, onEditar, onTerminar, onCompletarSubtarea }) {
  return (
    <View>
      <Text>{tarea.titulo}</Text>
      <Text>{tarea.referencia}</Text>

      {tarea.subTareas.map(sub => (
        <View key={sub.id}>
          <Text>- {sub.titulo}</Text>
          <Button
            title={sub.completada ? 'Terminada' : 'Pendiente'}
            onPress={() => onCompletarSubtarea(tarea.id, sub.id)}
          />
        </View>
      ))}

      <Button title="Eliminar" onPress={() => onEliminar(tarea.id)} />
      <Button title="Editar" onPress={() => onEditar(tarea.id)} />

      {tarea.fin ? (
        <View>
          <Text>Terminada el: {tarea.fin.toLocaleString()}</Text>
          <Text>Tiempo: {formatoTiempo(tarea)}</Text>
        </View>
      ) : (
        <Button title="Terminar" onPress={() => onTerminar(tarea.id)} />
      )}
    </View>
  );
}

export default TaskCard;
