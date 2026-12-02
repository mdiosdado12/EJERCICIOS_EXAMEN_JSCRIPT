  const años = 22;
function esMayorDeEdad(edad){

    if (años >= 18){
        return true;

    }else {
        return false;
    }


}
document.getElementById("edad").innerHTML = esMayorDeEdad(edad);