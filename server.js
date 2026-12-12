import express from "express";
import cors from "cors";
import "dotenv/config";
import conectarDB from "./config/db.js";
import mensajeRoutes from "./routes/mensajes.js";
import userRoutes from "./routes/userRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import contentRoutes from "./routes/contentRoutes.js";
import practiceLabRoutes from "./routes/practiceLabRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  "https://conecta-jr.vercel.app",
  "http://localhost:5173",
  "http://localhost:5174",
];

const corsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    const err = new Error(`Origen no permitido por CORS: ${origin}`);
    err.statusCode = 403;
    return callback(err);
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

// CORS y preflight antes de cualquier ruta (sin app.options("*", ...), incompatible con Express 5)
app.use(cors(corsOptions));

// Middleware para parsear JSON
app.use(express.json());

// Rutas del backend
app.use("/api/mensajes", mensajeRoutes);
app.use("/api/users", userRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/content", contentRoutes);
app.use("/api/practice-lab", practiceLabRoutes);

// Ruta de prueba / healthcheck
app.get("/", (req, res) => {
  res.send(`🚀 El servidor está corriendo en puerto ${PORT}`);
});

// Middleware final de errores (evita respuestas opacas en CORS o fallos internos)
app.use((err, req, res, next) => {
  const status = err.statusCode || err.status || 500;
  console.error("❌ Error en servidor:", err.message);
  res.status(status).json({
    error: status === 403 ? "CORS_FORBIDDEN" : "INTERNAL_ERROR",
    message: err.message || "Error interno del servidor",
  });
});

// Arrancar servidor solo después de conectar a MongoDB
const startServer = async () => {
  await conectarDB();
  app.listen(PORT, () => {
    console.log(`🚀 Servidor escuchando en puerto ${PORT}`);
  });
};

startServer();