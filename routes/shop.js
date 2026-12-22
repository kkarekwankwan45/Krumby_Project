const router = require("express").Router();
const mongoose = require("mongoose");
const Product = require("../models/Product");
const Order = require("../models/Order");
const Customer = require("../models/Customer");

router.get(["/", "/menu"], async (req, res, next) => {
  try {
    const q = String(req.query.q || "").slice(0, 80);
    const category = String(req.query.category || "ทั้งหมด").trim();
    const filter = {};

    if (q) {
      const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.name = { $regex: escaped, $options: "i" };
    }
    if (category && category !== "ทั้งหมด") {
      filter.category = category;
    }

    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.render("shop/index", { products, q, activeCategory: category });
  } catch (err) {
    next(err);
  }
});

// เพิ่มสินค้าลงตะกร้า (รองรับทั้งกดจากปุ่ม + แบบ AJAX ไม่เด้งหน้า และแบบกดฟอร์มปกติ)
router.post("/cart/add/:id", async (req, res, next) => {
  try {
    const wantsJson = req.get("Accept")?.includes("application/json");
    if (!mongoose.isValidObjectId(req.params.id)) {
      return wantsJson
        ? res.status(404).json({ ok: false, message: "ไม่พบสินค้า" })
        : res.sendStatus(404);
    }

    const product = await Product.findById(req.params.id);
    if (!product || product.stock < 1) {
      return wantsJson
        ? res
            .status(400)
            .json({ ok: false, message: "สินค้าหมดหรือไม่พบสินค้า" })
        : res.status(400).send("สินค้าหมดหรือไม่พบสินค้า");
    }

    const addQty = Math.max(
      1,
      Math.min(parseInt(req.body?.qty, 10) || 1, product.stock),
    );
    const pid = String(product._id);
    const cart = req.session.cart || {};
    cart[pid] = Math.min((Number(cart[pid]) || 0) + addQty, product.stock);
    req.session.cart = cart;

    const totalCartCount = Object.values(cart).reduce(
      (sum, n) => sum + Number(n || 0),
      0,
    );

    req.session.save((err) => {
      if (err) return next(err);
      if (wantsJson) {
        return res.json({
          ok: true,
          productName: product.name,
          cartCount: totalCartCount,
        });
      }
      res.redirect("/cart");
    });
  } catch (err) {
    next(err);
  }
});

async function cartDetails(cart) {
  const ids = Object.keys(cart).filter((id) => mongoose.isValidObjectId(id));
  const products = await Product.find({ _id: { $in: ids } });
  const syncedCart = {};
  const items = products
    .map((p) => {
      const pid = String(p._id);
      const qty = Math.min(Number(cart[pid] || 0), p.stock);
      if (qty > 0) syncedCart[pid] = qty;
      return { product: p, quantity: qty };
    })
    .filter((i) => i.quantity > 0);

  return {
    items,
    total: items.reduce((sum, i) => sum + i.quantity * i.product.price, 0),
    syncedCart,
  };
}

async function getMemberAndOrders(req) {
  const sessionIds = Array.isArray(req.session.orderIds)
    ? req.session.orderIds.filter((id) => mongoose.isValidObjectId(id))
    : [];
  const lookupPhone = String(req.query.phone || "").trim();

  let member = null;
  if (
    req.session.customer?.id &&
    mongoose.isValidObjectId(req.session.customer.id)
  ) {
    member = await Customer.findById(req.session.customer.id).lean();
  }

  const conditions = [];
  if (member) {
    conditions.push({ customer: member._id });
    if (member.savedPhone) {
      conditions.push({ phone: member.savedPhone });
    }
  }
  if (sessionIds.length > 0) {
    conditions.push({ _id: { $in: sessionIds } });
  }
  if (lookupPhone) {
    conditions.push({ phone: lookupPhone });
  }

  const orderHistory =
    conditions.length > 0
      ? await Order.find({ $or: conditions }).sort({ createdAt: -1 }).lean()
      : [];

  return { member, orderHistory, lookupPhone };
}

router.get("/cart", async (req, res, next) => {
  try {
    const { items, total, syncedCart } = await cartDetails(
      req.session.cart || {},
    );
    req.session.cart = syncedCart;
    const { member, orderHistory, lookupPhone } = await getMemberAndOrders(req);

    res.render("shop/cart", {
      items,
      total,
      error: null,
      member,
      orderHistory,
      lookupPhone,
    });
  } catch (err) {
    next(err);
  }
});

router.post("/cart/remove/:id", (req, res, next) => {
  if (req.session.cart) delete req.session.cart[req.params.id];
  req.session.save((err) => {
    if (err) return next(err);
    res.redirect("/cart");
  });
});

router.post("/checkout", async (req, res, next) => {
  try {
    const customerName = String(req.body?.customerName || "").trim();
    const phone = String(req.body?.phone || "").trim();
    const address = String(req.body?.address || "").trim();
    const postalCode = String(req.body?.postalCode || "").trim();

    const { items, total, syncedCart } = await cartDetails(
      req.session.cart || {},
    );
    req.session.cart = syncedCart;

    if (
      !customerName ||
      !phone ||
      !address ||
      !/^\d{5}$/.test(postalCode) ||
      items.length === 0
    ) {
      const { member, orderHistory, lookupPhone } =
        await getMemberAndOrders(req);
      return res.status(400).render("shop/cart", {
        items,
        total,
        error:
          "กรุณากรอกชื่อ เบอร์โทร ที่อยู่ รหัสไปรษณีย์ 5 หลัก และเลือกสินค้าให้ครบถ้วน",
        member,
        orderHistory,
        lookupPhone,
      });
    }

    for (const item of items) {
      const result = await Product.updateOne(
        { _id: item.product._id, stock: { $gte: item.quantity } },
        { $inc: { stock: -item.quantity } },
      );
      if (!result.modifiedCount) {
        return res.status(409).send("สต็อกเปลี่ยน กรุณากลับไปตรวจตะกร้า");
      }
    }

    const memberId =
      req.session.customer?.id &&
      mongoose.isValidObjectId(req.session.customer.id)
        ? req.session.customer.id
        : null;

    const order = await Order.create({
      customer: memberId,
      customerName,
      phone,
      address,
      postalCode,
      total,
      items: items.map((i) => ({
        product: i.product._id,
        name: i.product.name,
        quantity: i.quantity,
        unitPrice: i.product.price,
      })),
    });

    // บันทึกเบอร์โทรและที่อยู่ล่าสุดลงในโปรไฟล์สมาชิกให้อัตโนมัติ
    if (memberId) {
      await Customer.findByIdAndUpdate(memberId, {
        $set: {
          savedPhone: phone,
          savedAddress: address,
          savedPostalCode: postalCode,
        },
      });
    }

    if (!Array.isArray(req.session.orderIds)) {
      req.session.orderIds = [];
    }
    req.session.orderIds.unshift(String(order._id));

    req.session.cart = {};
    req.session.save((err) => {
      if (err) return next(err);
      res.render("shop/success", { order });
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
