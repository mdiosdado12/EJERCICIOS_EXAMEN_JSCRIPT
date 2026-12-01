
let pares = 0;
let impares = 0;
let multiplos = 0;


for( let i = 1 ; i <= 100 ; i++ ){
    if (i % 2 === 0){
       pares =  pares + 1;

    }else {
        impares = impares + 1;

    }


}
for (let i = 1 ; i <= 100 ; i++ ){
    if (i % 5 === 0){
        multiplos = multiplos + 1


    }



}

document.getElementById("contador pares").innerHTML = "Total de Pares : " + pares;
document.getElementById("contador impares").innerHTML = "Total de Impares : " + impares;
document.getElementById("contador multiplos").innerHTML = "Total de Multiplos de 5  : " + multiplos;
