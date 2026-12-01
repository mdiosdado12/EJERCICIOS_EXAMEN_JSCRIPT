
function factorial(numero){
let resultado = 1;

    for(let i = numero ; i >= 1; i--){
       
        resultado = resultado * i;
    } 
    
    return resultado;
}
 document.getElementById("factorial").innerHTML = factorial(6);
