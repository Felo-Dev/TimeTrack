function crearTarea(texto, referencia) {
  return {
    id: Date.now(),
    titulo: texto,
    referencia,
    inicio: new Date(),
    fin: null,
    subTareas: [],
  };
}

function agregarTarea(tareas, texto, referencia) {
  if (texto.trim() === '') return tareas;
  return [...tareas, crearTarea(texto, referencia)];
}

function eliminarTarea(tareas, id) {
  return tareas.filter(tarea => tarea.id !== id);
}

function editarTarea(tareas, id, texto, referencia) {
  return tareas.map(tarea =>
    tarea.id === id ? { ...tarea, titulo: texto, referencia } : tarea,
  );
}

function terminarTarea(tareas, id) {
  return tareas.map(tarea =>
    tarea.id === id ? { ...tarea, fin: new Date() } : tarea,
  );
}

function completarSubtarea(tareas, idTarea, idSub) {
  return tareas.map(tarea => {
    if (tarea.id !== idTarea) return tarea;
    return {
      ...tarea,
      subTareas: tarea.subTareas.map(sub =>
        sub.id === idSub ? { ...sub, completada: !sub.completada } : sub,
      ),
    };
  });
}

function calcularTiempo(tarea) {
  if (!tarea.fin) return null;
  const diferencia = tarea.fin.getTime() - tarea.inicio.getTime();
  return Math.floor(diferencia / 60000);
}

function formatoTiempo(tarea) {
  const minutos = calcularTiempo(tarea);
  if (minutos === null) return 'En progreso';
  const horas = Math.floor(minutos / 60);
  const resto = minutos % 60;
  return `${horas}h ${resto}m`;
}

export {
  agregarTarea,
  eliminarTarea,
  editarTarea,
  terminarTarea,
  completarSubtarea,
  calcularTiempo,
  formatoTiempo,
};
