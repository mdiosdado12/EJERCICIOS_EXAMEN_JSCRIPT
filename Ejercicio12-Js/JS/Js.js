let numero = "";

for( let i = 0 ; i <= 100 ; i++ ){
    numero = numero + i + " ";

    if(i % 2 === 0){
        i++;


    }


}
document.getElementById("pares").innerHTML = numero;