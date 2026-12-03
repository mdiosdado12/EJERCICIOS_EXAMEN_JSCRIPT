const boton = document.getElementById("btnCambiar")

boton.addEventListener("click",function(){
    boton.style.color = "green";
    boton.style.fontSize = "30px";
    boton.style.backgroundColor = "blue";

    document.getElementById("titulo").innerHTML="No vea que locura como cambia"
});