import readline from 'readline';
import chalk from 'chalk';
import * as gestor from './gestionar.js';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let tareas = [];

const mostrarMenu = () => {
    console.log(`\n${chalk.blue.bold('--- GESTOR DE TAREAS (ESM) ---')}`);
    console.log("1. Agregar | 2. Listar | 3. Completar | 4. Eliminar | 0. Salir");
    rl.question('Seleccione una opción: ', manejarOpcion);
};

const manejarOpcion = (opcion) => {
    switch (opcion) {
        case '1':
            rl.question('Título: ', (titulo) => {
                rl.question('Descripción: ', (desc) => {
                    console.log(chalk.cyan(gestor.agregarTarea(tareas, titulo, desc)));
                    mostrarMenu();
                });
            });
            break;
        case '2':
            console.log(chalk.bold('\nListado de Tareas:'));
            gestor.listarTareas(tareas).forEach(t => {
                const info = `${t.id}. ${t.titulo}`;
                console.log(t.completada ? chalk.green(`[✔] ${info}`) : chalk.yellow(`[ ] ${info}`));
            });
            mostrarMenu();
            break;
        case '3':
            rl.question('ID de tarea a completar: ', (id) => {
                gestor.marcarCompletada(tareas, id) 
                    ? console.log(chalk.green('¡Tarea completada!')) 
                    : console.log(chalk.red('Error: ID no encontrado.'));
                mostrarMenu();
            });
            break;
        case '4':
            rl.question('ID de tarea a eliminar: ', (id) => {
                gestor.eliminarTarea(tareas, id)
                    ? console.log(chalk.green('Tarea eliminada correctamente.'))
                    : console.log(chalk.red('Error: ID no encontrado.'));
                mostrarMenu();
            });
            break;
        case '0':
            console.log(chalk.magenta('Saliendo del gestor...'));
            rl.close();
            break;
        default:
            console.log(chalk.red('Opción no válida.'));
            mostrarMenu();
            break;
    }
};

mostrarMenu();