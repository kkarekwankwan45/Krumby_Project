const router = require("express").Router();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const multer = require("multer");
const sharp = require("sharp");
const User = require("../models/User");
const Product = require("../models/Product");
const Order = require("../models/Order");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("อนุญาตเฉพาะไฟล์รูปภาพเท่านั้น"));
    }
  },
});

function handleUpload(req, res, next) {
  upload.single("imageFile")(req, res, (err) => {
    if (err) {
      return res.status(400).render("admin/form", {
        product: { ...req.body, _id: req.params.id || undefined },
        error: `อัปโหลดรูปไม่สำเร็จ: ${err.message}`,
      });
    }
    next();
  });
}

const FILTER_STATUSES = [
  "pending",
  "preparing",
  "shipped",
  "cancel_requested",
  "completed",
  "cancelled",
];

const MANUAL_STATUSES = ["pending", "preparing", "shipped"];

async function requireAdmin(req, res, next) {
  // ปิดแคชหน้า Admin ทุกหน้า ป้องกันชื่อสินค้าและรูปเก่าค้างหลังกดบันทึก
  res.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
  res.set("Pragma", "no-cache");
  res.set("Expires", "0");

  if (!req.session || !req.session.isAdmin) {
    return res.redirect("/admin/login");
  }
  try {
    res.locals.cancelRequestCount = await Order.countDocuments({
      status: "cancel_requested",
    });
  } catch (_) {
    res.locals.cancelRequestCount = 0;
  }
  next();
}

async function formProduct(body, file) {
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

  // ถัามีไฟล์ใหม่อัปโหลด ให้ย่อและแปลงเป็น WebP ทันที
  let uploadedDataUrl = "";
  if (file && file.buffer) {
    const compressedBuffer = await sharp(file.buffer)
      .rotate()
      .resize(800, 800, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 78 })
      .toBuffer();
    uploadedDataUrl = `data:image/webp;base64,${compressedBuffer.toString("base64")}`;
  }

  const imageUrl = uploadedDataUrl || (body.imageUrl || "").trim();

  return {
    name: body.name.trim(),
    description: (body.description || "").trim(),
    category: (body.category || "ทั่วไป").trim(),
    price,
    stock,
    imageUrl,
  };
}

async function restockOrderItems(order) {
  for (const item of order.items || []) {
    const productId = item.product;
    const qty = Number(item.quantity || 0);
    if (productId && qty > 0) {
      await Product.findByIdAndUpdate(productId, {
        $inc: { stock: qty },
      });
    }
  }
}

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

router.get(
  ["/", "/dashboard", "/products"],
  requireAdmin,
  async (req, res, next) => {
    try {
      const [products, orders] = await Promise.all([
        Product.find().sort({ createdAt: -1 }).lean(),
        Order.find({}, "status total").sort({ createdAt: -1 }).lean(),
      ]);
      const totalSales = orders
        .filter((o) => o.status !== "cancelled")
        .reduce((sum, o) => sum + o.total, 0);

      res.render("admin/index", { products, orders, totalSales });
    } catch (err) {
      next(err);
    }
  },
);

router.get("/products/new", requireAdmin, (req, res) => {
  res.render("admin/form", { product: null, error: null });
});

router.post("/products", requireAdmin, handleUpload, async (req, res) => {
  try {
    const data = await formProduct(req.body, req.file);
    if (!data) {
      return res.status(400).render("admin/form", {
        product: req.body,
        error: "กรุณากรอกชื่อสินค้า ราคา และจำนวนสต็อกให้ถูกต้อง",
      });
    }
    await Product.create(data);
    res.redirect("/admin");
  } catch (err) {
    console.error("Create product error:", err);
    res.status(400).render("admin/form", {
      product: req.body,
      error: `บันทึกสินค้าไม่สำเร็จ: ${err.message}`,
    });
  }
});

router.get("/products/:id/edit", requireAdmin, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.sendStatus(404);
    const product = await Product.findById(req.params.id).lean();
    if (!product) return res.sendStatus(404);
    res.render("admin/form", { product, error: null });
  } catch (err) {
    next(err);
  }
});

router.post(
  "/products/:id/edit",
  requireAdmin,
  handleUpload,
  async (req, res) => {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) return res.sendStatus(404);
      const existing = await Product.findById(req.params.id);
      if (!existing) return res.sendStatus(404);

      const data = await formProduct(req.body, req.file);
      if (!data) {
        return res.status(400).render("admin/form", {
          product: { ...req.body, _id: req.params.id },
          error: "ข้อมูลสินค้าไม่ถูกต้อง กรุณาตรวจสอบราคาและจำนวนสต็อก",
        });
      }

      // ถ้าไม่ได้อัปโหลดไฟล์ใหม่และไม่ได้กรอก URL ใหม่ ให้คงรูปเดิมใน MongoDB ไว้เสมอ
      if (!data.imageUrl) {
        data.imageUrl = existing.imageUrl;
      }

      await Product.findByIdAndUpdate(req.params.id, data, {
        runValidators: true,
        new: true,
      });
      res.redirect("/admin");
    } catch (err) {
      console.error("Update product error:", err);
      res.status(400).render("admin/form", {
        product: { ...req.body, _id: req.params.id },
        error: `แก้ไขสินค้าไม่สำเร็จ: ${err.message}`,
      });
    }
  },
);

router.post("/products/:id/delete", requireAdmin, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.sendStatus(404);
    await Product.findByIdAndDelete(req.params.id);
    res.redirect("/admin");
  } catch (err) {
    next(err);
  }
});

router.get("/orders", requireAdmin, async (req, res, next) => {
  try {
    const activeStatus = FILTER_STATUSES.includes(req.query.status)
      ? req.query.status
      : "all";

    const filter = activeStatus === "all" ? {} : { status: activeStatus };
    const orders = await Order.find(filter).sort({ createdAt: -1 }).lean();
    const allOrders = await Order.find({}, "status").lean();

    const counts = {
      all: allOrders.length,
      pending: 0,
      preparing: 0,
      shipped: 0,
      cancel_requested: 0,
      completed: 0,
      cancelled: 0,
    };

    allOrders.forEach((o) => {
      if (typeof counts[o.status] === "number") {
        counts[o.status] += 1;
      }
    });

    res.render("admin/orders", { orders, activeStatus, counts });
  } catch (err) {
    next(err);
  }
});

router.post(
  "/orders/:id/cancel-approve",
  requireAdmin,
  async (req, res, next) => {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) return res.sendStatus(404);
      const order = await Order.findById(req.params.id);
      if (order && order.status === "cancel_requested") {
        await restockOrderItems(order);
        order.status = "cancelled";
        order.cancelledAt = new Date();
        await order.save();
      }
      const backUrl = req.get("Referrer") || "/admin/orders";
      res.redirect(backUrl);
    } catch (err) {
      next(err);
    }
  },
);

router.post(
  "/orders/:id/cancel-reject",
  requireAdmin,
  async (req, res, next) => {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) return res.sendStatus(404);
      const order = await Order.findById(req.params.id);
      if (order && order.status === "cancel_requested") {
        order.status = ["pending", "preparing"].includes(order.previousStatus)
          ? order.previousStatus
          : "pending";
        order.previousStatus = "";
        order.cancelReason = "";
        order.cancelRequestedAt = null;
        await order.save();
      }
      const backUrl = req.get("Referrer") || "/admin/orders";
      res.redirect(backUrl);
    } catch (err) {
      next(err);
    }
  },
);

router.post("/orders/:id/status", requireAdmin, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.sendStatus(404);
    const status = String(req.body.status || "");
    if (!MANUAL_STATUSES.includes(status)) {
      return res
        .status(400)
        .send("สถานะสำเร็จและยกเลิกต้องดำเนินการจากคำขอของลูกค้าเท่านั้น");
    }

    const order = await Order.findById(req.params.id);
    if (!order) return res.sendStatus(404);

    const isLocked =
      ["cancel_requested", "completed", "cancelled"].includes(order.status) ||
      Boolean(order.customerConfirmedAt);

    if (isLocked) {
      const backUrl = req.get("Referrer") || "/admin/orders";
      return res.redirect(backUrl);
    }

    order.status = status;
    order.courier = String(req.body.courier || "").trim();
    order.trackingNumber = String(req.body.trackingNumber || "").trim();
    await order.save();

    const backUrl = req.get("Referrer") || "/admin/orders";
    res.redirect(backUrl);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
