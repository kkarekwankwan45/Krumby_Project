require("dotenv").config();
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");

const app = express();
const port = process.env.PORT || 3000;
const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/krumby";

// รองรับการทำงานผ่าน Reverse Proxy / HTTPS บนเซิร์ฟเวอร์จริง (เช่น Render)
app.set("trust proxy", 1);

// ตั้งค่า View Engine และ Static Files
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ตั้งค่า Session
app.use(
  session({
    secret: process.env.SESSION_SECRET || "krumby-secret-key-2026",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24 * 7,
    },
  }),
);

// ส่งตัวแปรส่วนกลาง (cartCount, isAdmin, customer) ไปทุกหน้า EJS
app.use((req, res, next) => {
  const cart = req.session?.cart || {};
  res.locals.cartCount = Object.values(cart).reduce(
    (sum, qty) => sum + Number(qty || 0),
    0,
  );
  res.locals.isAdmin = Boolean(req.session?.isAdmin);
  res.locals.customer = req.session?.customer || null;
  next();
});

// Routes
app.use("/api", require("./routes/api"));
app.use("/", require("./routes/auth"));
app.use("/", require("./routes/shop"));
app.use("/admin", require("./routes/admin"));

// หน้า 404 กรณีไม่พบเส้นทาง
app.use((req, res) => {
  res.status(404).send("ไม่พบหน้าที่คุณต้องการ (404)");
});

// Error Handler ส่วนกลาง
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์");
});

// เชื่อมต่อฐานข้อมูล MongoDB ให้สำเร็จก่อนเปิดรับการเชื่อมต่อ
mongoose
  .connect(mongoUri)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(port, () => {
      console.log(`Krumby Server Running at http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });
