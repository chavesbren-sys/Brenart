// Cambiá esto si tu backend está en otra dirección o puerto
const API_URL = 'http://localhost:3000/api/productos';

async function obtenerProductos() {
  try {
    const respuesta = await fetch(API_URL);
    const productos = await respuesta.json();

    const contenedor = document.getElementById('productos');
    productos.forEach(prod => {
      const div = document.createElement('div');
      div.className = 'card';
      div.innerHTML = `
        <h2>${prod.nombre}</h2>
        <p><strong>Precio:</strong> $${prod.precio}</p>
        <p><strong>Cantidad:</strong> ${prod.cantidad}</p>
        <p>${prod.descripcion || ''}</p>
        <button>Comprar</button>
      `;
      contenedor.appendChild(div);
    });

  } catch (error) {
    console.error('Error al obtener productos:', error);
  }
}

obtenerProductos();

const usuario = JSON.parse(localStorage.getItem('usuario'));

if (!usuario) {
  alert("⚠️ Debes iniciar sesión para acceder al panel.");
  location.href = 'login.html';
}


