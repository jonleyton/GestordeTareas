import { crearTarea } from './logica.js';

export const agregarTarea = (tareas, titulo, descripcion) => {
    const id = tareas.length > 0 ? tareas[tareas.length - 1].id + 1 : 1;
    const nuevaTarea = crearTarea(id, titulo, descripcion);
    tareas.push(nuevaTarea);
    return `Tarea "${titulo}" añadida con éxito.`;
};

export const listarTareas = (tareas) => tareas;

export const marcarCompletada = (tareas, id) => {
    const tarea = tareas.find(t => t.id === parseInt(id));
    if (tarea) {
        tarea.completada = true;
        return true;
    }
    return false;
};

export const eliminarTarea = (tareas, id) => {
    const indice = tareas.findIndex(t => t.id === parseInt(id));
    if (indice !== -1) {
        tareas.splice(indice, 1);
        return true;
    }
    return false;
};