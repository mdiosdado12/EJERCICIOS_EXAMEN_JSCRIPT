let numero = 1;

if (numero = 0) {
    document.getElementById("variable").innerHTML =  numero + " es Cero";
} else if (numero < 0) {
    document.getElementById("variable").innerHTML = numero + " es Negativo";
} else {
    document.getElementById("variable").innerHTML = numero + " es Positivo";
}