import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const rawUri = (process.env.MONGODB_URI || "mongodb://127.0.0.1:27017").trim();
    const cleanedUri = rawUri.replace(/\/+$/, "");
    const hasDbName = /^mongodb(\+srv)?:\/\/[^/]+\/[^?]+/.test(cleanedUri);
    const finalUri = hasDbName ? cleanedUri : `${cleanedUri}/Eco-finds`;

    await mongoose.connect(finalUri, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log("Database connected to:", mongoose.connection.host);
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};
