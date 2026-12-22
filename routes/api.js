const router = require("express").Router();
const mongoose = require("mongoose");
const Product = require("../models/Product");

// GET: ดึงรายการสินค้าทั้งหมด
router.get("/products", async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json({ ok: true, count: products.length, data: products });
  } catch (err) {
    next(err);
  }
});

// GET: ดึงข้อมูลสินค้าตาม ID (Path Parameter)
router.get("/products/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res
        .status(400)
        .json({ ok: false, message: "รหัสสินค้าไม่ถูกต้อง" });
    }
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res
        .status(404)
        .json({ ok: false, message: "ไม่พบสินค้าที่ต้องการ" });
    }
    res.json({ ok: true, data: product });
  } catch (err) {
    next(err);
  }
});

// POST: เพิ่มสินค้าใหม่ลง MongoDB (รับ JSON หรือ Form ผ่าน req.body)
router.post("/products", async (req, res, next) => {
  try {
    const { name, price, stock, category, description, imageUrl } = req.body;
    if (!name || price === undefined) {
      return res
        .status(400)
        .json({
          ok: false,
          message: "กรุณาระบุชื่อสินค้า (name) และราคา (price)",
        });
    }

    const product = await Product.create({
      name: String(name).trim(),
      price: Number(price),
      stock: Number(stock ?? 0),
      category: String(category || "บราวนี่").trim(),
      description: String(description || "").trim(),
      imageUrl: String(imageUrl || "").trim(),
    });

    res.status(201).json({ ok: true, data: product });
  } catch (err) {
    res.status(400).json({ ok: false, message: err.message });
  }
});

// PUT: แก้ไขข้อมูลสินค้าตาม ID (Path Parameter)
router.put("/products/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res
        .status(400)
        .json({ ok: false, message: "รหัสสินค้าไม่ถูกต้อง" });
    }

    const updates = {};
    if (req.body.name !== undefined)
      updates.name = String(req.body.name).trim();
    if (req.body.price !== undefined) updates.price = Number(req.body.price);
    if (req.body.stock !== undefined) updates.stock = Number(req.body.stock);
    if (req.body.category !== undefined)
      updates.category = String(req.body.category).trim();
    if (req.body.description !== undefined)
      updates.description = String(req.body.description).trim();
    if (req.body.imageUrl !== undefined)
      updates.imageUrl = String(req.body.imageUrl).trim();

    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true },
    );

    if (!updated) {
      return res
        .status(404)
        .json({ ok: false, message: "ไม่พบสินค้าที่ต้องการแก้ไข" });
    }
    res.json({ ok: true, data: updated });
  } catch (err) {
    res.status(400).json({ ok: false, message: err.message });
  }
});

// DELETE: ลบสินค้าตาม ID (Path Parameter)
router.delete("/products/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res
        .status(400)
        .json({ ok: false, message: "รหัสสินค้าไม่ถูกต้อง" });
    }

    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res
        .status(404)
        .json({ ok: false, message: "ไม่พบสินค้าที่ต้องการลบ" });
    }
    res.json({ ok: true, message: "ลบสินค้าเรียบร้อยแล้ว", id: deleted._id });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
