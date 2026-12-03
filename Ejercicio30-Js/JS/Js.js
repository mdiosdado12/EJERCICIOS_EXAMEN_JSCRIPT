const formulario = document.getElementById("formulario");
const boton = document.getElementById("btn");
const nombre = document.getElementById("nombre");
const apellido = document.getElementById("apellidos");
const edad = document.getElementById("edad");
const email = document.getElementById("email");

const avisoNombre = document.getElementById("aviso-nombre");
const avisoApellido = document.getElementById("aviso-apellido");
const avisoEdad = document.getElementById("aviso-edad")
const avisoEmail = document.getElementById("aviso-email")



formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    if (nombre.value === "") {
        avisoNombre.innerHTML = "El nombre es obligatorio"
       
        return;

    }
    if (apellido.value === "") {
        avisoApellido.innerHTML = "El apellido es obligatorio"
      
        return;

    }

    if (edad.value < 18) {
        avisoEdad.innerHTML = "La edad debe estar entre 18 y 100."
       
        return;

    }
    if (edad.value > 100) {
        avisoEdad.innerHTML = "La edad debe estar entre 18 y 100."
        
        return;

    }

    const emailValor = email.value.trim();

    if (emailValor === "") {
        avisoEmail.innerHTML = "El email es obligatorio";
        
        return;
    }

    if (!emailValor.includes("@")) {
        avisoEmail.innerHTML = "El Email debe ser valido";
       
        return;
    }

    avisoNombre.innerHTML = "";
    document.getElementById("destino").innerHTML = "Nombre :" + nombre.value + "<br> Apellido :" +
        apellido.value + "<br> Edad :" + edad.value + "<br> Email :" + email.value;
    document.getElementById("confirmacion").innerHTML = "El formulario ha sido enviado correctamente";

})



