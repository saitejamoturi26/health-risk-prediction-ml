// backend/config/db.js
// Establishes and exports the Mongoose connection to MongoDB.

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // These options are the recommended defaults for Mongoose 7+
      serverSelectionTimeoutMS: 5000, // fail fast during dev if Mongo is down
    });
    console.log(`[DB] MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[DB] Connection error: ${error.message}`);
    // Exit the process so the developer sees the problem immediately
    process.exit(1);
  }
};

module.exports = connectDB;
