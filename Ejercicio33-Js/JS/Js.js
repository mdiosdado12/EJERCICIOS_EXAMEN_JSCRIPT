const nombre = document.getElementById("nombre");
const resultado = document.getElementById("resultado")

nombre.addEventListener("keyup", function(){
    if (nombre.value === ""){
        resultado.textContent = "";

    } else{

        resultado.textContent = "Has escrito : " + nombre.value ;
    }
    




})