// Intentamos recuperar el carrito guardado
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Mostrar productos en el carrito al cargar la página
window.onload = function () {
  actualizarCarrito();
};

function agregarAlCarrito(nombre, precio) {
  carrito.push({ nombre, precio });
  localStorage.setItem("carrito", JSON.stringify(carrito));
  actualizarCarrito();
}

function actualizarCarrito() {
  const listaCarrito = document.getElementById("lista-carrito");
  const totalElemento = document.getElementById("total");

  if (!listaCarrito || !totalElemento) return; // evita errores si no están en esta página

  listaCarrito.innerHTML = "";
  let total = 0;

  carrito.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = `${item.nombre} - $${item.precio}`;
    listaCarrito.appendChild(li);
    total += item.precio;
  });

  totalElemento.textContent = total;
}

function finalizarCompra() {
  if (carrito.length === 0) {
    alert("El carrito está vacío.");
    return;
  }

  let mensaje = "Hola! Quiero hacer una compra:\n";
  carrito.forEach(item => {
    mensaje += `🛍 ${item.nombre} - $${item.precio}\n`;
  });

  const total = carrito.reduce((acc, item) => acc + item.precio, 0);
  mensaje += `\n💵 Total: $${total}`;

  const mensajeURL = encodeURIComponent(mensaje);
  const numero = "5491131883748"; // Cambiá por tu número

  window.open(`https://wa.me/${numero}?text=${mensajeURL}`, "_blank");

  // Limpiar carrito después de enviar
  carrito = [];
  localStorage.removeItem("carrito");
  actualizarCarrito();
}

function vaciarCarrito() {
  if (carrito.length === 0) {
    alert("El carrito ya está vacío.");
    return;
  }

  if (confirm("¿Estás segura de que querés vaciar el carrito?")) {
    carrito = [];
    localStorage.removeItem("carrito");
    actualizarCarrito();
  }
const mp = new MercadoPago('TU_CLAVE_PUBLICA', {
  locale: 'es-AR'
});

document.getElementById("botonPago").addEventListener("click", function() {
  // Armamos los items según carrito
  const items = carrito.map(item => ({
    title: item.nombre,
    unit_price: item.precio,
    quantity: 1
  }));

  fetch("https://api.mercadopago.com/checkout/preferences", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer TU_ACCESS_TOKEN" // clave privada (no mostrar en frontend real)
    },
    body: JSON.stringify({ items })
  })
  .then(response => response.json())
  .then(data => {
    window.open(data.init_point, "_blank");
  })
  .catch(error => console.error("Error creando preferencia: ", error));
});


}


