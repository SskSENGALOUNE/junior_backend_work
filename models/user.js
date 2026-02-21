const mongoose = require("mongoose");
require("dotenv").config(); // โหลดค่าจาก .env

// ดึงค่ามาจากกระบวนการรัน (Environment Variables)
const dbURI = process.env.MONGODB_URI;

mongoose.connect(dbURI);

// ใน models/user.js
const userSchema = mongoose.Schema({
  username: String,
  name: String,
  age: Number,
  email: String,
  password: String,
  posts: [{ type: mongoose.Schema.Types.ObjectId, ref: "post" }],
});

module.exports = mongoose.model("User", userSchema);
