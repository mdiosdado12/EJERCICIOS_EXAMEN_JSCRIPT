const nombres = [
    "Juan",
    "María",
    "Pedro",
    "Ana",
    "Luis"
];

const lista = document.getElementById("lista")

for( const nombre of nombres){
    lista.innerHTML += "<li>" + nombre + "</li>"




}