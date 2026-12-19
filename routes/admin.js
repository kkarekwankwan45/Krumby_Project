const router = require("express").Router();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Product = require("../models/Product");
const Order = require("../models/Order");

const ALLOWED_STATUSES = [
  "pending",
  "preparing",
  "shipped",
  "completed",
  "cancelled",
];

function requireAdmin(req, res, next) {
  if (!req.session || !req.session.isAdmin) {
    return res.redirect("/admin/login");
  }
  next();
}

function formProduct(body) {
  const price = Number(body.price);
  const stock = Number(body.stock);
  if (
    !body.name?.trim() ||
    !Number.isFinite(price) ||
    price < 0 ||
    !Number.isInteger(stock) ||
    stock < 0
  ) {
    return null;
  }
  return {
    name: body.name.trim(),
    description: (body.description || "").trim(),
    category: (body.category || "ทั่วไป").trim(),
    price,
    stock,
    imageUrl: (body.imageUrl || "").trim(),
  };
}

// หน้าเข้าสู่ระบบ Admin
router.get("/login", (req, res) => {
  if (req.session?.isAdmin) return res.redirect("/admin");
  res.render("admin/login", { error: null });
});

router.post("/login", async (req, res, next) => {
  try {
    const email = String(req.body.email || "")
      .toLowerCase()
      .trim();
    const password = String(req.body.password || "");
    const user = await User.findOne({ email, role: "admin" });

    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res
        .status(401)
        .render("admin/login", { error: "อีเมลหรือรหัสผ่านไม่ถูกต้อง" });
    }

    req.session.regenerate((err) => {
      if (err) return next(err);
      req.session.isAdmin = true;
      res.redirect("/admin");
    });
  } catch (err) {
    next(err);
  }
});

router.post("/logout", requireAdmin, (req, res) => {
  req.session.destroy(() => res.redirect("/"));
});

// หน้าจัดการหลัก (รองรับทั้ง /admin และ /admin/dashboard)
router.get(["/", "/dashboard"], requireAdmin, async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    const orders = await Order.find().sort({ createdAt: -1 });
    const totalSales = orders
      .filter((o) => o.status !== "cancelled")
      .reduce((sum, o) => sum + o.total, 0);

    res.render("admin/index", { products, orders, totalSales });
  } catch (err) {
    next(err);
  }
});

// ฟอร์มเพิ่มสินค้าใหม่
router.get("/products/new", requireAdmin, (req, res) => {
  res.render("admin/form", { product: null, error: null });
});

router.post("/products", requireAdmin, async (req, res, next) => {
  try {
    const data = formProduct(req.body);
    if (!data) {
      return res.status(400).render("admin/form", {
        product: req.body,
        error: "กรุณากรอกชื่อสินค้า ราคา และจำนวนสต็อกให้ถูกต้อง",
      });
    }
    await Product.create(data);
    res.redirect("/admin");
  } catch (err) {
    next(err);
  }
});

// ฟอร์มแก้ไขสินค้า
router.get("/products/:id/edit", requireAdmin, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.sendStatus(404);
    const product = await Product.findById(req.params.id);
    if (!product) return res.sendStatus(404);
    res.render("admin/form", { product, error: null });
  } catch (err) {
    next(err);
  }
});

router.post("/products/:id/edit", requireAdmin, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.sendStatus(404);
    const data = formProduct(req.body);
    if (!data) {
      return res.status(400).render("admin/form", {
        product: { ...req.body, _id: req.params.id },
        error: "ข้อมูลสินค้าไม่ถูกต้อง กรุณาตรวจสอบราคาและจำนวนสต็อก",
      });
    }
    await Product.findByIdAndUpdate(req.params.id, data, {
      runValidators: true,
    });
    res.redirect("/admin");
  } catch (err) {
    next(err);
  }
});

// ลบสินค้า
router.post("/products/:id/delete", requireAdmin, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.sendStatus(404);
    await Product.findByIdAndDelete(req.params.id);
    res.redirect("/admin");
  } catch (err) {
    next(err);
  }
});

// หน้าจัดการคำสั่งซื้อทั้งหมด (รองรับกรองตามสถานะ ?status=...)
router.get("/orders", requireAdmin, async (req, res, next) => {
  try {
    const activeStatus = ALLOWED_STATUSES.includes(req.query.status)
      ? req.query.status
      : "all";

    const filter = activeStatus === "all" ? {} : { status: activeStatus };
    const orders = await Order.find(filter).sort({ createdAt: -1 });
    const allOrders = await Order.find({}, "status");

    const counts = {
      all: allOrders.length,
      pending: allOrders.filter((o) => o.status === "pending").length,
      preparing: allOrders.filter((o) => o.status === "preparing").length,
      shipped: allOrders.filter((o) => o.status === "shipped").length,
      completed: allOrders.filter((o) => o.status === "completed").length,
      cancelled: allOrders.filter((o) => o.status === "cancelled").length,
    };

    res.render("admin/orders", { orders, activeStatus, counts });
  } catch (err) {
    next(err);
  }
});

// อัปเดตสถานะคำสั่งซื้อ + ข้อมูลขนส่งและเลขพัสดุ
router.post("/orders/:id/status", requireAdmin, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.sendStatus(404);
    const status = String(req.body.status || "");
    if (!ALLOWED_STATUSES.includes(status)) {
      return res.status(400).send("สถานะคำสั่งซื้อไม่ถูกต้อง");
    }

    const updateData = {
      status,
      courier: String(req.body.courier || "").trim(),
      trackingNumber: String(req.body.trackingNumber || "").trim(),
    };

    await Order.findByIdAndUpdate(req.params.id, updateData, {
      runValidators: true,
    });

    const backUrl = req.get("Referrer") || "/admin/orders";
    res.redirect(backUrl);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
