const numero1 = 9;
const numero2 = 8;
function mayor(numero1, numero2){
    if(numero1 > numero2){
        return numero1;
    } else{
        return numero2;
    }
}
const numeroMayor = mayor(numero1, numero2);
document.getElementById("mayor").innerHTML = numeroMayor + " es el numero mayor";