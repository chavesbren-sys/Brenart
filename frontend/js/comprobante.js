// Cargar total desde productos en el carrito
let total = 0;
const carritoIds = JSON.parse(localStorage.getItem('carrito')) || [];

fetch('http://localhost:3000/api/productos')
  .then(res => res.json())
  .then(data => {
    const seleccionados = data.filter(p => carritoIds.includes(p._id));
    total = seleccionados.reduce((acc, prod) => acc + prod.precio, 0);
    document.getElementById('total').innerText = total;
  });

document.getElementById('contador-carrito').innerText = carritoIds.length;

// Enviar formulario
document.getElementById('form-comprobante').addEventListener('submit', async function (e) {
  e.preventDefault();

  const formData = new FormData();
  formData.append('medio', document.getElementById('medio').value);
  formData.append('archivo', document.getElementById('archivo').files[0]);

  try {
    const res = await fetch('http://localhost:3000/api/comprobante', {
      method: 'POST',
      body: formData
    });

    const data = await res.json();

    if (res.ok) {
      document.getElementById('respuesta').innerText = "✅ Comprobante enviado correctamente";
      localStorage.removeItem('carrito');
    } else {
      document.getElementById('respuesta').innerText = "❌ Error: " + data.error;
    }
  } catch (err) {
    document.getElementById('respuesta').innerText = "❌ Falló la conexión con el servidor";
  }
});
