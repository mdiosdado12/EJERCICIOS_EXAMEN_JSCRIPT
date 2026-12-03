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
            "<tr>";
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

