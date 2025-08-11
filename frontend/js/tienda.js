// Llamar a los productos del backend
fetch('http://localhost:3000/api/productos')
  .then(response => response.json())
  .then(data => mostrarProductos(data))
  .catch(error => console.error('❌ Error al cargar productos:', error));

function mostrarProductos(productos) {
  const contenedor = document.getElementById('productos');
  contenedor.innerHTML = '';

  productos.forEach(prod => {
    const div = document.createElement('div');
    div.className = 'producto';

    div.innerHTML = `
      <img src="${prod.imagen}" alt="${prod.nombre}" class="producto-img">
      <h2>${prod.nombre}</h2>
      <p>${prod.descripcion}</p>
      <p><strong>Precio:</strong> $${prod.precio}</p>
      <p><strong>Stock:</strong> ${prod.cantidad}</p>
      <button onclick="agregarAlCarrito('${prod._id}')">Agregar al carrito</button>
    `;

    contenedor.appendChild(div);
  });
}

function agregarAlCarrito(id) {
  let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  carrito.push(id);
  localStorage.setItem('carrito', JSON.stringify(carrito));

  document.getElementById('contador-carrito').innerText = carrito.length;
}
