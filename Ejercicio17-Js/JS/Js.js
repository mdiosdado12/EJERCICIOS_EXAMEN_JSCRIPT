
    const filas = 6;
    const contenedor = document.getElementById("resultado");

    for (let i = 1; i <= filas; i++) {
      const asteriscos = "*".repeat(i);
      contenedor.innerHTML += asteriscos + "<br>";
    }

