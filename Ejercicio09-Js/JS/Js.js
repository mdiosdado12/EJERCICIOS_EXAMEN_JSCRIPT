let num1 = 3;
let num2 = 1;
let num3 = 1;

if (num1 < num2 && num2 > num3){
        document.getElementById("mayor").innerHTML = "el numero " + num2 + " es mayor"
    
}else if (num2 < num3 && num3> num1){
    document.getElementById("mayor").innerHTML = "el numero " + num3 + " es mayor"
}else if (num2< num1 && num1 > num3){
      document.getElementById("mayor").innerHTML = "el numero " + num1 + " es mayor"
}


  