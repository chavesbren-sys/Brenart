
document.getElementById("formulario").addEventListener("submit", function (e) {
  e.preventDefault();

  const producto = {
    nombre: document.getElementById("nombre").value,
    precio: Number(document.getElementById("precio").value),
    cantidad: Number(document.getElementById("cantidad").value),
    descripcion: document.getElementById("descripcion").value
  };

  fetch('http://localhost:3000/productos', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    nombre: nombre,
    precio: precio,
    cantidad: cantidad,
    descripcion: descripcion
  });
    .then(res => res.json())
    .then(data => {
      console.log("✅ Producto guardado:", data);
      alert("Producto guardado con éxito");
    })
    .catch(error => {
      console.error("❌ Error:", error);
      alert("Hubo un error al guardar el producto");
    });
});

