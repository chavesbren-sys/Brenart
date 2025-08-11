const carritoIds = JSON.parse(localStorage.getItem('carrito')) || [];
const contenedor = document.getElementById('carrito-contenedor');
const totalSpan = document.getElementById('total');
document.getElementById('contador-carrito').innerText = carritoIds.length;

let productos = [];

fetch('http://localhost:3000/api/productos')
  .then(response => response.json())
  .then(data => {
    productos = data.filter(p => carritoIds.includes(p._id));
    mostrarCarrito();
  })
  .catch(error => console.error('❌ Error al cargar productos:', error));

function mostrarCarrito() {
  contenedor.innerHTML = '';
  let total = 0;

  productos.forEach((prod, index) => {
    const div = document.createElement('div');
    div.className = 'producto';

    div.innerHTML = `
      <img src="${prod.imagen}" alt="${prod.nombre}" class="producto-img">
      <h3>${prod.nombre}</h3>
      <p>${prod.descripcion}</p>
      <p>Precio: $${prod.precio}</p>
      <button onclick="eliminarDelCarrito(${index})">Eliminar</button>
    `;

    contenedor.appendChild(div);
    total += prod.precio;
  });

  totalSpan.innerText = total;
}

function eliminarDelCarrito(indice) {
  carritoIds.splice(indice, 1);
  localStorage.setItem('carrito', JSON.stringify(carritoIds));
  location.reload();
}

function irAPagar() {
  window.location.href = "comprobante.html";
}
