const precio = 150;
const iva = 21;
const importeIva = (precio * iva)/100 
const precioTotal = precio - importeIva;
const descuento = precioTotal * 0.10;
const precioDescuento = precioTotal - descuento;

document.getElementById("resultados").innerHTML ="Precio Inicial :" + precio + "<br> Importe IVA:" + importeIva + "<br>Precio Total :" + precioTotal + "<br>Precio con Descuento :" + precioDescuento;




