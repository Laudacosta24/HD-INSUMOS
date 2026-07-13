let carrito = [];

const CLAVE_CARRITO = "carrito";

let botones = document.querySelectorAll(".agregar-carrito");

let contenedorCarrito = document.getElementById("contenedor-carrito");

let totalCarrito = document.getElementById("total-carrito");

let botonVaciar = document.getElementById("vaciar-carrito");

let botonPagar = document.getElementById("pagar-carrito");

function guardarCarrito() {

    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));

}

function cargarCarrito() {

    let carritoGuardado = localStorage.getItem(CLAVE_CARRITO);

    if (carritoGuardado) {

        carrito = JSON.parse(carritoGuardado);

        contenedorCarrito.innerHTML = "";

        for (let producto of carrito) {

            let productoCarrito = document.createElement("p");

            productoCarrito.innerHTML = producto.nombre + " - $" + producto.precio;

            contenedorCarrito.appendChild(productoCarrito);

        }

        actualizarTotal();

    }

}


function actualizarTotal() {

    let total = 0;

    for (let producto of carrito) {

        total = total + Number(producto.precio);

    }

    totalCarrito.innerHTML = "Total: $" + total;

}

for (let boton of botones) {

    boton.addEventListener("click", function () {

        let producto = {
            nombre: boton.dataset.nombre,
            precio: boton.dataset.precio
        };

        carrito.push(producto);

        guardarCarrito();

        actualizarTotal();

        console.log(carrito);

        let productoCarrito = document.createElement("p");

productoCarrito.innerHTML = producto.nombre + " - $" + producto.precio;

contenedorCarrito.appendChild(productoCarrito);

    });

}

botonVaciar.addEventListener("click", function () {

    carrito = [];

    contenedorCarrito.innerHTML = "";

    totalCarrito.innerHTML = "Total: $0";

    guardarCarrito();

});

cargarCarrito();

botonPagar.addEventListener("click", function () {

    if (carrito.length == 0) {

        Swal.fire({
            icon: "warning",
            title: "Carrito vacío",
            text: "Agregá productos antes de pagar."
        });

        return;
    }

    Swal.fire({
        icon: "success",
        title: "¡Pago exitoso!",
        html: "Total abonado: <strong>$" + totalCarrito.textContent.replace("Total: $", "") + "</strong>",
        confirmButtonText: "Aceptar",
        confirmButtonColor: "#f59e0b"
    });

    carrito = [];

    contenedorCarrito.innerHTML = "";

    totalCarrito.innerHTML = "Total: $0";

    guardarCarrito();

});