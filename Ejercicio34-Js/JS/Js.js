const alumnos = [
    {
        id: 1,
        nombre: "Juan",
        apellidos: "García López",
        edad: 20,
        curso: "2DAW"
    }
];
function listarAlumnos() {
    const tabla = document.getElementById("tablaAlumnos");
    tabla.innerHTML = "";

    for (let i = 0; i < alumnos.length; i++) {
        const alumno = alumnos[i];
        tabla.innerHTML +=
            "<tr>" +
            "<td>" + alumno.id + "</td>" +
            "<td>" + alumno.nombre + "</td>" +
            "<td>" + alumno.apellidos + "</td>" +
            "<td>" + alumno.edad + "</td>" +
            "<td>" + alumno.curso + "</td>" +
            "</tr>";
    }
}
function crearAlumno() {
    const nombre = document.getElementById("nombre").value;
    const apellidos = document.getElementById("apellidos").value;
    const edad = document.getElementById("edad").value;
    const curso = document.getElementById("curso").value;
    const nuevoId = alumnos.length + 1;

    const nuevoAlumno = {
        id: nuevoId,
        nombre: nombre,
        apellidos: apellidos,
        edad: edad,
        curso: curso
    };

    alumnos.push(nuevoAlumno);
    listarAlumnos();
}
document.getElementById("btnAñadir").addEventListener("click", crearAlumno);
listarAlumnos();

function buscarAlumno() {
    const idBuscado = Number(document.getElementById("buscarId").value);
    const mensaje = document.getElementById("mensaje");
    let alumnoEncontrado = null;

    for (let i = 0; i < alumnos.length; i++) {
        if (alumnos[i].id === idBuscado) {
            alumnoEncontrado = alumnos[i];
        }
    }

    if (alumnoEncontrado !== null) {
        mensaje.textContent = "Encontrado: " + alumnoEncontrado.nombre + "" + alumnoEncontrado.apellidos + "" +
            "| Edad:" + alumnoEncontrado.edad + " | Curso: " + alumnoEncontrado.curso;
    } else {
        mensaje.textContent = "No se encontro ningun alumno con el ID" + idBuscado;
    }
}
document.getElementById("btnBuscar").addEventListener("click", buscarAlumno);

function actualizarAlumno() {
    const idBuscado = Number(document.getElementById("buscarId").value);
    const nombre = document.getElementById("nombre").value;
    const apellidos = document.getElementById("apellidos").value;
    const edad = document.getElementById("edad").value;
    const curso = document.getElementById("curso").value;
    const mensaje = document.getElementById("mensaje");

    let encontrado = false;

    for (let i = 0; i < alumnos.length; i++) {
        if (alumnos[i].id === idBuscado) {
            encontrado = true;

            if (nombre !== "") {
                alumnos[i].nombre = nombre;
            }
            if (apellidos !== "") {
                alumnos[i].apellidos = apellidos;
            }
            if (edad !== "") {
                alumnos[i].edad = edad;
            }
            if (curso !== "") {
                alumnos[i].curso = curso;
            }
        }
    }
    if (encontrado){
        mensaje.textContent = "Alumno con ID " + idBuscado + " actualizado";
        listarAlumnos();
    } else {
        mensaje.textContent = "No se encontro ningun aluno con el ID " + idBuscado;
    }
}
document.getElementById("btnActualizar").addEventListener("click",actualizarAlumno);

function eliminarAlumno(){
    const idBuscado = Number(document.getElementById("buscarId").value);
    const mensaje = document.getElementById("mensaje");
    let eliminado = false;

    for(let i = 0 ; i < alumnos.length; i++){
        if (alumnos[i].id === idBuscado){
            alumnos.splice(i, 1);
            eliminado = true ;
            break;
        }
    }

    if (eliminado){
        mensaje.textContent = "Alumno con ID " + idBuscado + " eliminado";
        listarAlumnos();
        
    } else{
        mensaje.textContent = "No se encontro ningun alumno con el ID " + idBuscado;
    }
}
document.getElementById("btnEliminar").addEventListener("click", eliminarAlumno);

