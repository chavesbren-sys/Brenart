const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const multer = require('multer');

const Producto = require('./models/Producto');
const Usuario = require('./models/Usuario');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// Conexión a MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/tienda', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log('✅ Conectado a MongoDB'))
  .catch(err => console.error('❌ Error al conectar:', err));

// Ruta de prueba
app.get('/api', (req, res) => {
  res.send('Servidor funcionando correctamente ✅');
});


// CRUD de productos
app.get('/api/productos', async (req, res) => {
  try {
    const productos = await Producto.find();
    res.json(productos);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener productos' });
  }
});

app.post('/api/productos', async (req, res) => {
  try {
    const producto = new Producto(req.body);
    await producto.save();
    res.status(201).json(producto);
  } catch (err) {
    res.status(400).json({ error: 'Error al guardar producto', detalle: err.message });
  }
});

app.put('/api/productos/:id', async (req, res) => {
  try {
    const actualizado = await Producto.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(actualizado);
  } catch (err) {
    res.status(400).json({ error: 'Error al editar producto' });
  }
});

app.delete('/api/productos/:id', async (req, res) => {
  try {
    await Producto.findByIdAndDelete(req.params.id);
    res.json({ mensaje: 'Producto eliminado' });
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar producto' });
  }
});


// Subida de comprobantes
const storage = multer.diskStorage({
  destination: 'backend/uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

app.post('/api/comprobante', upload.single('archivo'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No se subió ningún archivo' });
  }
  console.log("🧾 Comprobante recibido:", req.file.filename);
  res.status(200).json({ mensaje: 'Comprobante recibido' });
});


// Registro de usuarios
app.post('/api/registro', async (req, res) => {
  try {
    const { nombre, email, password } = req.body;

    const existe = await Usuario.findOne({ email });
    if (existe) return res.status(400).json({ error: 'Ya existe un usuario con ese email' });

    const nuevo = new Usuario({ nombre, email, password });
    await nuevo.save();

    res.status(201).json({ mensaje: 'Usuario registrado', usuario: nuevo });
  } catch (err) {
    res.status(400).json({ error: 'Error al registrar usuario' });
  }
});


// Login de usuarios
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  const usuario = await Usuario.findOne({ email });
  if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });

  if (usuario.password !== password)
    return res.status(401).json({ error: 'Contraseña incorrecta' });

  res.status(200).json({ mensaje: 'Login exitoso', usuario });
});


// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor REST activo en http://localhost:${PORT}`);
});
const express = require('express');
const cors = require('cors');
const path = require('path');
const productosRoutes = require('./routes/productos');

const app = express();
app.use(cors());
app.use(express.json());

// Servir carpeta uploads como estática
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/productos', productosRoutes);

app.listen(3000, () => console.log('Servidor en http://localhost:3000'));
