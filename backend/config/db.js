const mongoose = require("mongoose");

let isConnected = false;

const connectDB = async () => {
  if (!process.env.MONGO_URI || process.env.MONGO_URI.includes("<username>")) {
    console.warn("⚠️  MONGO_URI not set — DB features disabled. Login still works.");
    return;
  }
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    isConnected = true;
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.warn("⚠️  Server continues running — only DB routes will be unavailable.");
  }
};

const getIsConnected = () => isConnected;

module.exports = { connectDB, getIsConnected };
