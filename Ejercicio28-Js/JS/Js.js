const botonOcultar = document.getElementById("btnOcultar");
const botonMostrar = document.getElementById("btnMostrar");
const texto = document.getElementById("texto");

botonOcultar.addEventListener("click",function(){
    botonOcultar.style.display = "none";
    texto.style.display = "none";
    botonMostrar.style.display = "block";
})

botonMostrar.addEventListener("click",function(){
    botonMostrar.style.display = "none";
    texto.style.display = "block";
    botonOcultar.style.display = "block";
})