const precio = 100;
const porcentaje = 21;


function calcularIVA(precio, porcentaje){
  const importeIva = precio * (porcentaje / 100);
   return  importeIva ;
}
const resultadoIva = calcularIVA(precio,porcentaje);
document.getElementById("Iva").innerHTML = resultadoIva;