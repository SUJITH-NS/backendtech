const mongoose = require("mongoose")

async function connectDB() {
  await mongoose.connect("mongodb+srv://Backend:Backend1@cluster0.dtoxtap.mongodb.net/libt");
  console.log("MONGODB connected.");
}

module.exports = connectDB;