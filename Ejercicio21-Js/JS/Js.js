const numeros = [4, 7, 12, 19, 24, 3, 8, 15, 30, 11];
const paresBucle = [];

for(const numero of numeros){
    if(numero % 2 === 0){
        paresBucle.push(numero);

    }
    document.getElementById("filtrado").innerHTML = paresBucle;
}
const paresFilter = numeros.filter(function(numero){
    return numero % 2 === 0;


})
document.getElementById("filtrado2").innerHTML = paresFilter;