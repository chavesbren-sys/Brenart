// routes/productos.routes.js
const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

// Configuración de multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// POST /api/productos
router.post("/", upload.single("imagen"), (req, res) => {
  const { nombre, precio, cantidad, descripcion } = req.body;
  const imagen = req.file ? req.file.filename : null;

  if (!nombre || !precio || !cantidad) {
    return res.status(400).json({ error: "Faltan campos obligatorios" });
  }

  const producto = {
    nombre,
    precio: parseFloat(precio),
    cantidad: parseInt(cantidad),
    descripcion,
    imagen
  };



const mongoose = require('mongoose');

const productoSchema = new mongoose.Schema({
  nombre: String,
  precio: Number,
  cantidad: Number,
  descripcion: String,
  imagen: String // <-- importante
});

module.exports = mongoose.model('Producto', productoSchema);

  // Podés guardar esto en MongoDB aquí
  console.log("✅ Producto recibido:", producto);

  res.status(201).json({ mensaje: "Producto cargado correctamente", producto });
});

module.exports = router;
