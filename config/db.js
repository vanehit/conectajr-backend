import mongoose from "mongoose";

const conectarDB = async () => {
  try {
    const uri = process.env.MONGO_URI || process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("Falta MONGO_URI o MONGODB_URI en las variables de entorno");
    }

    await mongoose.connect(uri, {
      dbName: process.env.DB_NAME || "conectajr",
    });

    console.log("✅ Conectado a MongoDB");
  } catch (error) {
    console.error("❌ Error de conexión a MongoDB:", error.message);
    process.exit(1);
  }
};

export default conectarDB;