let nombre = "Miguel";
let apellidos = "Diosdado Fontádez";
let edad = 21;
let ciudad = "Jerez de la Frontera";
let altura = 1.78;
let mayorEdad = false;

if (edad >= 18) {
    mayorEdad = true;
    console.log("Es mayor de edad");
} else {
    mayorEdad = false;
    console.log("Es menor de edad");
}


document.getElementById("datos").innerHTML = nombre + " " + apellidos + " tiene " + edad + " años, mide " + altura + " metros y vive en " + ciudad + ". Es mayor de edad: " + mayorEdad;
console.log("Nombre: " + nombre);
console.log("Apellidos: " + apellidos);
console.log("Edad: " + edad);
console.log("Ciudad: " + ciudad);
console.log("Altura: " + altura);
console.log("Es mayor de edad: " + mayorEdad);

