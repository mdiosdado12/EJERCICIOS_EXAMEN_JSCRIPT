const nombre = document.getElementById("nombre");

nombre.addEventListener("keyup", function () {
    if (nombre.value === "") {
        console.log("");
    } else {
            console.log("Has escrito : " + nombre.value);
    }
});