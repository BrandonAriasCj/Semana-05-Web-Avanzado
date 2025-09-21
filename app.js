const express = require("express");
const app = express();
const cors = require("cors");
const morgan = require("morgan");

// Middleware
app.use(express.json()); // Para leer JSON en las solicitudes
app.use(cors()); // Permitir solicitudes de otros dominios
app.use(morgan("dev")); // detalles de cada petición

// importamos los módulos de rutas
const ticketRoutes = require("./routes/ticket.routes");
const notificationRoutes = require("./routes/notifications.routes");

// rutas bases
app.use("/tickets", ticketRoutes);
app.use("/notifications", notificationRoutes);

// Middleware de manejo de errores (siempre al final)
function errorHandler(err, req, res, next) {
  console.error("Error capturado:", err.message);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Error interno del servidor",
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
    code: err.status || 500
  });
}

app.get("/test-error", (req, res, next) => {
  const err = new Error("Algo salió mal en /test-error, detectado por el Middleware global");
  err.status = 500; // ahora sí
  next(err);
});



app.use(errorHandler);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
