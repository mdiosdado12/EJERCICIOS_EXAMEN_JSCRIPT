const productos = [];
let siguienteId = 1;
let idEditando = null;

function listarProductos() {
    const tabla = document.getElementById("tablaProductos");
    tabla.innerHTML = "";

    for (let i = 0; i < productos.length; i++) {
        const producto = productos[i];
        tabla.innerHTML +=
        "<tr>" +
            "<td>" + producto.id + "</td>" +
            "<td>" + producto.nombre + "</td>" +
            "<td>" + producto.precio + "</td>" +
            "<td>" + producto.stock + "</td>" +
            "<td>" + producto.categoria + "</td>" +
            "<td>" +
            "<button class='btnEditar' data-id='" + producto.id + "'>Editar</button> " +
            "<button class='btnEliminar' data-id='" + producto.id + "'>Eliminar</button>" +
            "</td>" +
            "</tr>";
    }
    ponerEventosBotones();
}

function ponerEventosBotones() {
    const botonesEditar = document.getElementsByClassName("btnEditar");
    const botonesEliminar = document.getElementsByClassName("btnEliminar");

    for (let i = 0; i < botonesEditar.length; i++) {
        botonesEditar[i].addEventListener("click", editarProducto);
    }
    for (let i = 0; i < botonesEliminar.length; i++) {
        botonesEliminar[i].addEventListener("click", eliminarProducto)
    }
}

function guardarProducto() {
    const nombre = document.getElementById("nombre").value;
    const precio = document.getElementById("precio").value;
    const stock = document.getElementById("stock").value;
    const categoria = document.getElementById("categoria").value;
    const mensaje = document.getElementById("mensaje");

    if (idEditando === null) {
        const nuevoProducto = {
            id: siguienteId,
            nombre: nombre,
            precio: precio,
            stock: stock,
            categoria: categoria
        };

        siguienteId++;
        productos.push(nuevoProducto);
        mensaje.textContent = " Producto Añadido"
    } else {
        for (let i = 0; i < productos.length; i++) {
            if (productos[i].id === idEditando) {
                productos[i].nombre = nombre;
                productos[i].precio = precio;
                productos[i].stock = stock;
                productos[i].categoria = categoria;
            }
        }
        mensaje.textContent = "Producto con ID " + idEditando + "actualizado";
        idEditando = null;
    }
    limpiarFormulario();
    listarProductos();
}

function editarProducto(evento) {
    const id = Number(evento.target.getAttribute("data-id"));

    for (let i = 0; i < productos.length; i++) {
        if (productos[i].id === id) {
            document.getElementById("nombre").value = productos[i].nombre;
            document.getElementById("precio").value = productos[i].precio;
            document.getElementById("stock").value = productos[i].stock;
            document.getElementById("categoria").value = productos[i].categoria;
            idEditando = id;
        }
    }
}

function eliminarProducto(evento) {
    const id = Number(evento.target.getAttribute("data-id"));

    for (let i = 0; i < productos.length; i++) {
        if (productos[i].id === id) {
            productos.splice(i, 1);
            break;
        }
    }
    document.getElementById("mensaje").innerHTML = "El produto con ID " + id + " ha sido eliminado "
    listarProductos();
}

function limpiarFormulario() {
    document.getElementById("nombre").value = "";
    document.getElementById("precio").value = "";
    document.getElementById("stock").value = "";
    document.getElementById("categoria").value = "";
}
document.getElementById("btnGuardar").addEventListener("click", guardarProducto);
listarProductos();
