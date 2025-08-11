const express = require('express');
const multer = require('multer');
const path = require('path');

const router = express.Router();

// Configuración de multer para guardar imágenes en /uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// Simulamos una base de datos temporal
let productos = [];

// Ruta para crear producto
router.post('/', upload.single('imagen'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No se subió la imagen' });
    }

    const { nombre, precio, cantidad, descripcion } = req.body;

    const nuevoProducto = {
      id: productos.length + 1,
      nombre,
      precio: parseFloat(precio),
      cantidad: parseInt(cantidad),
      descripcion,
      imagen: `/uploads/${req.file.filename}`
    };

    productos.push(nuevoProducto);
    res.status(201).json(nuevoProducto);
  } catch (err) {
    res.status(500).json({ error: 'Error al crear producto' });
  }
});

// Ruta para listar productos
router.get('/', (req, res) => {
  res.json(productos);
});

module.exports = router;
