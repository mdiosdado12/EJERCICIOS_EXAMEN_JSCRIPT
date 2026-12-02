const numeros = [12, 5, 28, 3, 19, 42, 8, 15, 1, 24];

let suma = 0;
let mayor = numeros[0];
let menor = numeros[0];

for (const numero of numeros) {
  suma += numero;

  if (numero > mayor) {
    mayor = numero;
  }

  if (numero < menor) {
    menor = numero;
  }

  const media = suma / numeros.length;

document.getElementById("suma").innerHTML = suma;
document.getElementById("media").innerHTML = media;
document.getElementById("mayor").innerHTML = mayor;
document.getElementById("menor").innerHTML = menor;

}

