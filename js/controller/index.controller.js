let tareas = [];

const txtTarea = document.getElementById("txtTarea");
const prioridad = document.getElementById("prioridad");
const btnAgregar = document.getElementById("btnAgregar");
const listaTareas = document.getElementById("listaTarea");
const contador = document.getElementById("contador");
let contadorTareas = 0;

function eliminarTarea(index) {
    tareas.splice(index,1);

    mostrarTareas();
    contadorTareas--;

    Swal.fire({
        icon: "success",
        title: "Tarea eliminada",
        text: "La tarea se eliminó correctamente.",
        confirmButtonText: "Aceptar"
    });
}

function mostrarTareas()
{
    listaTareas.innerHTML = "";

    tareas.forEach(function(tareas,index){
        listaTareas.innerHTML += `
            <article class="bg-light rounded-3 p-3 d-flex justify-content-between align-items-center">

                <div>
                    <h5 class="mb-1">Nombre: ${tareas.nombre}</h5>
                    <p class="mb-0 text-muted">Prioridad: ${tareas.prioridad}</p>
                </div>

                <div>
                    <button class="btn btn-danger btn-sm" onclick="eliminarTarea(${index})">
                        Eliminar
                    </button>
                </div>
S
            </article>
        `;
    });
}

function limpiarFormulario()
{
    txtTarea.value = "";
    prioridad.value = "";
    txtTarea.focus();
}

function agregarTarea()
{
    const nombreTarea = txtTarea.value.trim();
    const prioridadTarea = prioridad.value;

    if(nombreTarea == "" || prioridadTarea == "")
    {
        Swal.fire({
            icon: "warning",
            title: "Campos incompletos",
            text: "Debes escribir una tarea y seleccionar una prioridad.",
            confirmButtonText: 'Aceptar'
        });

        return;

    }

    const tarea = {
        nombre: nombreTarea,
        prioridad: prioridadTarea,
    };

    tareas.push(tarea);

    mostrarTareas();
    limpiarFormulario();

    Swal.fire({
        icon: "success",
        title: "Tarea agregada",
        text: "La tarea se agregó correctamente.",
        confirmButtonText: "Aceptar"
    });

}

function aumento()
{

}

btnAgregar.addEventListener("click", agregarTarea)
{
    contadorTareas++;
}
