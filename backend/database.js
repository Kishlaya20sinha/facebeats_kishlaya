const mongoose = require("mongoose");

const mongoURL = "mongodb://localhost:27017/MusicSystem";

const connectToMongo = async () => {
  try {
    await mongoose.connect(mongoURL);
    console.log("✅ Connected to MongoDB");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
  }
};

module.exports = connectToMongo;
