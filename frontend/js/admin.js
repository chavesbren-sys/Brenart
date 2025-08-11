const form = document.getElementById('form-producto');
const respuesta = document.getElementById('respuesta');
const lista = document.getElementById('lista-productos');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  if (!form.imagen.files.length) {
    respuesta.innerText = '❌ Debes subir una imagen';
    return;
  }

  const datos = new FormData(form);

  try {
    const res = await fetch('http://localhost:3000/api/productos', {
      method: 'POST',
      body: datos
    });

    const data = await res.json();

    if (res.ok) {
      respuesta.innerText = '✅ Producto cargado correctamente';
      form.reset();
      cargarProductos();
    } else {
      respuesta.innerText = '❌ Error: ' + data.error;
    }
  } catch (err) {
    respuesta.innerText = '❌ No se pudo conectar al servidor';
  }
});

async function cargarProductos() {
  try {
    const res = await fetch('http://localhost:3000/api/productos');
    const productos = await res.json();

    lista.innerHTML = '';
    productos.forEach(prod => {
      const div = document.createElement('div');
      div.className = 'producto';

      div.innerHTML = `
        <img src="http://localhost:3000${prod.imagen}" alt="${prod.nombre}" class="producto-img">
        <h3>${prod.nombre}</h3>
        <p>${prod.descripcion}</p>
        <p>Precio: $${prod.precio}</p>
        <p>Cantidad: ${prod.cantidad}</p>
      `;

      lista.appendChild(div);
    });
  } catch (err) {
    lista.innerHTML = '<p>❌ No se pudieron cargar los productos.</p>';
  }
}

cargarProductos();
