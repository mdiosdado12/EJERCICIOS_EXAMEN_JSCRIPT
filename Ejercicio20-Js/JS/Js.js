const nombres = ["Ana", "Carlos", "Lucía", "Pedro", "Sofía"];
const nombreBuscado = "Miguel";

let encontrado = false;
for (const nombre of nombres) {
    if (nombre === nombreBuscado) {
        encontrado = true;
    }
}
if (encontrado) {
    document.getElementById("encontrado").innerHTML = "El alumno existe";

}else{
        document.getElementById("encontrado").innerHTML = "El alumno no existe";
}