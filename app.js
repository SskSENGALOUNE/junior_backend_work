const express = require("express");
const app = express();
const port = 5001;
const userModel = require("./models/user");
const postModel = require("./models/post");
const cookieParser = require("cookie-parser");
const bcrypt = require("bcrypt");
const jswt = require("jsonwebtoken");

// ตั้งค่า View Engine
app.set("view engine", "ejs");

// Middleware (สำคัญมากสำหรับการรับค่าจาก Form)
app.use(express.json()); // เพิ่มวงเล็บตรงนี้ ()
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Route สำหรับหน้าแรก (จะไปดึงไฟล์ views/index.ejs มาโชว์)
app.get("/", (req, res) => {
  res.render("index");
});
app.get("/login", (req, res) => {
    res.render("login");
  });
  
app.post("/login", async (req, res) => {
  try {
    let { email, password, username, name, age } = req.body;

    let user = await userModel.findOne({ email });
    if (user) return res.status(500).send("User already registered");

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // สร้าง User ใหม่
    let newUser = await userModel.create({
      username,
      name,
      age,
      email,
      password: hashedPassword,
    });

    // แก้จาก user._id เป็น newUser._id
    let token = jswt.sign({ email: email, userid: newUser._id }, "shhhh");
    res.cookie("token", token);
    res.send("Registered and Logged in");
  } catch (err) {
    res.status(500).send("Error: " + err.message);
  }
});
app.post("/register", async (req, res) => {
    try {
      let { email, password, username, name, age } = req.body;
  
      let user = await userModel.findOne({ email });
      if (user) return res.status(500).send("User already registered");
  
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
  
      // สร้าง User ใหม่
      let newUser = await userModel.create({
        username,
        name,
        age,
        email,
        password: hashedPassword,
      });
  
      // แก้จาก user._id เป็น newUser._id
      let token = jswt.sign({ email: email, userid: newUser._id }, "shhhh");
      res.cookie("token", token);
      res.send("Registered and Logged in");
    } catch (err) {
      res.status(500).send("Error: " + err.message);
    }
  });

// รัน Server และเช็ก Log
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
