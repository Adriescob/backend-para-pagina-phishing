// index.js
import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para que el backend entienda JSON y permita peticiones desde fuera
app.use(cors());
app.use(express.json());

// Ruta POST para recibir datos del formulario
app.post("/datos", (req, res) => {
  const { email, password } = req.body;

  console.log("📩 Datos recibidos del formulario:");
  console.log("Email:", email);
  console.log("Contraseña:", password);

  res.json({ mensaje: "Datos recibidos correctamente" });
});

// Ruta para manejar errores 404
app.all("*", (req, res) => {
  console.log(`❌ Ruta no encontrada: ${req.method} ${req.path}`);
  res.status(404).send("Ruta no encontrada");
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor escuchando en http://localhost:${PORT}`);
});
