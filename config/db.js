import mongoose from "mongoose";

const conectarDB = async () => {
  try {
    const rawUri = process.env.MONGO_URI || process.env.MONGODB_URI;
    const uri = rawUri?.trim();

    if (!uri) {
      throw new Error("Falta MONGO_URI o MONGODB_URI en las variables de entorno");
    }

    const dbName = (process.env.DB_NAME || "conectajr").trim();

    await mongoose.connect(uri, { dbName });

    console.log(`✅ Conectado a MongoDB (db: ${dbName})`);
  } catch (error) {
    console.error("❌ Error de conexión a MongoDB:", error.message);
    process.exit(1);
  }
};

export default conectarDB;