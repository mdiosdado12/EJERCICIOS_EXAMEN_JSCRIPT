let celsius = 16;

function celsiusAFahrenheit(celsius) {
    return celsius * 9 / 5 + 32;
}

let fahrenheit = celsiusAFahrenheit(celsius);

document.getElementById("temperatura").innerHTML = "Celsius :" + celsius + "<br>Son " + fahrenheit + " fahrenheit";