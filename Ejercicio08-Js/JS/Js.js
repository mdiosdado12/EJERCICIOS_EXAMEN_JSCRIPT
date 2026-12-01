let nota = 3;

if (nota >= 9 && 10) {
    document.getElementById("nota").innerHTML = nota + " Sobresaliente";
} else if (nota >= 7) {
    document.getElementById("nota").innerHTML = nota + " Notable";
}else if (nota >= 6) {
    document.getElementById("nota").innerHTML = nota + " Bien";
} else if (nota >= 5) {
    document.getElementById("nota").innerHTML = nota + " Aprobado";
} else if (nota >= 0) {
    document.getElementById("nota").innerHTML = nota + " Suspenso";
} else {
    document.getElementById("nota").innerHTML = "Nota no válida";
}