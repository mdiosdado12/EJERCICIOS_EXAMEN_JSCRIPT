const boton = document.getElementById("btnContador");
const contador = document.getElementById("contador");
let numero = 0;


addEventListener("click", function () {
    numero++;

    contador.innerHTML = numero + "<br>"

})