// Importación de módulos
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

// Inicialización de Express y HTTP
const app = express();
const server = http.createServer(app);

// Configuración de Socket.IO con CORS habilitado
const io = new Server(server, {
  cors: {
    origin: "*", // Permití todos los orígenes, o poné el puerto de tu frontend (por ejemplo: "http://localhost:3000")
    methods: ["GET", "POST"]
  }
});

// Middlewares
app.use(cors()); // Permite solicitudes desde otros orígenes
app.use(express.json()); // Permite recibir datos en formato JSON

// Manejo de eventos del chat
io.on("connection", (socket) => {
  console.log("🟢 Nuevo usuario conectado");

  socket.on("chat message", (msg) => {
    console.log("📩 Mensaje recibido:", msg);
    io.emit("chat message", msg); // Envía el mensaje a todos los conectados
  });

  socket.on("disconnect", () => {
    console.log("🔴 Usuario desconectado");
  });
});

// Levantar el servidor en el puerto 3001
server.listen(3001, () => {
  console.log("🚀 Servidor corriendo en http://localhost:3001");
});
