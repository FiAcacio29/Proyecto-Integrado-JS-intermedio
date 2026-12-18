// Gestor de tareas
// 1) Crear un array para cargar todas las tareas
const prompt = require("prompt-sync")({sigint: true});
let tareas = [];

function cargarNuevaTarea(nombreRecibido, fechaLimiteRecibida= null){
    tareas.push({nombre: nombreRecibido, completada: false,fechaLimite:fechaLimiteRecibida});
};

// Eliminar una Tarea

function eliminarTarea(indice){
    if(indice >= 0 && indice < tareas.length){
        tareas.splice(indice,1);
        console.log("Tarea eliminada correctamente!");
    }else{
        console.log("Indice de tarea invalido");
    };
};


// Funcion para marcar tarea como completada 

function tareaRealizada(indice){
    if (indice >= 0 && indice < tareas.length){
        tareas[indice].completada = true;
        console.log("Tarea Realizada")
    }else{
        console.log("Numero de indice inexistente")
    };
};

// Modificar tarea especifica 

function modificarTarea(indice, nomMod, nvaFecha= null){
    if(indice >= 0 && indice < tareas.length){
        tareas[indice].nombre = nomMod;
        if(nvaFecha !== null){
            tareas[indice].fechaLimite = nvaFecha
        };
        console.log("Tarea modificada con exito");
    }else{
        console.log("Indice Invalido")
    };

};


// Funcion para mostrar el menu de opciones
function mostrarMenu(){
    console.log("----Menu----");
    console.log("1) Agregar tarea");
    console.log("2) Eliminar tarea");
    console.log("3) Marcar tarea como completada");
    console.log("4) Modificar una tarea");
    console.log("5) Mostrar todas las tareas");
    console.log("0) Salir");
};

// Funcion para interactuar con el usuario

function interUsuario(){
    let opcion = -1
    
    while(opcion != 0){
        mostrarMenu();
        opcion = parseInt(prompt("Ingrese la opcion seleccionada:"));

        switch(opcion){
            case 1:
                let nombreTareaNueva = prompt("Ingrese el nombre de la tarea a cargar:");
                cargarNuevaTarea(nombreTareaNueva);
                break;
            case 2:
                let indiceAEliminar = parseInt(prompt("Ingrese el indice a eliminar;"));
                eliminarTarea(indiceAEliminar);
                break;
            case 3:
                let indiceACompletar= parseInt(prompt("Ingrese el indice de tarea a completa:"));
                tareaRealizada(indiceACompletar);
                break;
            case 4:
                let indiceModificado = parseInt(prompt("Ingrese el indice de la tarea a modificar:"));
                let nuevoNom = prompt("Ingrese el nuevo nombre de su tarea:");
                modificarTarea(indiceModificado, nuevoNom);
                break;
            case 5:
                console.log("---LISTA DE TAREAS---");
                console.log(tareas);
                break;
            default:
                console.log("Opcion Invalida");
                break;
        }
    };

}

interUsuario();


