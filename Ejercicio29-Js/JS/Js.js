const formulario = document.getElementById("formulario");
const boton = document.getElementById("btn");
const nombre = document.getElementById("nombre");
const apellido = document.getElementById("apellidos");
const edad = document.getElementById("edad");
const email = document.getElementById("email");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();
    document.getElementById("destino").innerHTML = "Nombre :" + nombre.value + "<br> Apellido :" +
     apellido.value +"<br> Edad :" + edad.value +"<br> Email :" + email.value;
 
})