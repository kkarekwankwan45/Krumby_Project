const router = require("express").Router();
const mongoose = require("mongoose");
const Product = require("../models/Product");
const Order = require("../models/Order");
const Customer = require("../models/Customer");

// ตรวจสอบและคำนวณส่วนลดคูปองสมาชิก 5% (KRUMBY5 ขั้นต่ำ ฿300)
function calculateMemberCoupon(subtotal, member, couponCode) {
  const cleanSub = Number(subtotal || 0);
  const code = String(couponCode || "")
    .trim()
    .toUpperCase();

  if (!code || code !== "KRUMBY5") {
    return {
      applied: false,
      code: "",
      discount: 0,
      finalTotal: cleanSub,
      error: "",
    };
  }
  if (!member) {
    return {
      applied: false,
      code: "",
      discount: 0,
      finalTotal: cleanSub,
      error: "กรุณาเข้าสู่ระบบสมาชิกก่อนใช้คูปอง",
    };
  }

  const now = new Date();
  const expiry = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
  if (now > expiry) {
    return {
      applied: false,
      code: "",
      discount: 0,
      finalTotal: cleanSub,
      error: "คูปองประจำเดือนหมดอายุแล้ว",
    };
  }
  if (cleanSub < 300) {
    return {
      applied: false,
      code: "",
      discount: 0,
      finalTotal: cleanSub,
      error: "คูปอง KRUMBY5 ใช้ได้เมื่อยอดสั่งซื้อขั้นต่ำ ฿300",
    };
  }

  const discount = Math.round(cleanSub * 0.05);
  return {
    applied: true,
    code: "KRUMBY5",
    discount,
    finalTotal: Math.max(0, cleanSub - discount),
    error: "",
  };
}

// คำนวณแต้มสะสมคงเหลือของสมาชิก (ทุก ฿100 = 1 แต้ม หักแต้มที่เคยใช้ ไม่นับออเดอร์ cancelled)
async function getMemberPointsBalance(member) {
  if (!member?._id) return 0;

  const conditions = [{ customer: member._id }];
  if (member.savedPhone) {
    conditions.push({ phone: member.savedPhone });
  }

  const memberOrders = await Order.find({
    $or: conditions,
    status: { $ne: "cancelled" },
  })
    .select("total pointsRedeemed")
    .lean();

  const totalSpent = memberOrders.reduce(
    (sum, o) => sum + Number(o.total || 0),
    0,
  );
  const earnedPoints = Math.floor(totalSpent / 100);
  const usedPoints = memberOrders.reduce(
    (sum, o) => sum + Number(o.pointsRedeemed || 0),
    0,
  );

  return Math.max(0, earnedPoints - usedPoints);
}

// คำนวณส่วนลดจากแต้มสมาชิก (1 แต้ม = 1 บาท)
function calculatePointsRedemption(
  afterCouponTotal,
  member,
  availablePoints,
  requestedPoints,
) {
  const baseTotal = Math.max(0, Number(afterCouponTotal || 0));
  if (!member) {
    return {
      redeemed: 0,
      discount: 0,
      maxUsable: 0,
      finalTotal: baseTotal,
    };
  }

  const safeAvailable = Math.max(0, Math.floor(Number(availablePoints || 0)));
  const maxUsable = Math.min(safeAvailable, Math.floor(baseTotal));
  const cleanRequest = Math.max(0, Math.floor(Number(requestedPoints || 0)));
  const redeemed = Math.min(cleanRequest, maxUsable);
  const discount = redeemed; // 1 แต้ม = 1 บาท

  return {
    redeemed,
    discount,
    maxUsable,
    finalTotal: Math.max(0, baseTotal - discount),
  };
}

// ป้องกัน Open Redirect ให้เด้งกลับได้เฉพาะ path ภายในเว็บ
function safeRedirectPath(rawPath, fallback = "/profile") {
  const path = String(rawPath || "").trim();
  if (path.startsWith("/") && !path.startsWith("//")) {
    return path;
  }
  return fallback;
}

// ตรวจสอบสิทธิ์เจ้าของคำสั่งซื้อ
async function canCustomerManageOrder(req, order) {
  const memberId =
    req.session.customer?.id &&
    mongoose.isValidObjectId(req.session.customer.id)
      ? String(req.session.customer.id)
      : "";

  if (memberId) {
    if (order.customer && String(order.customer) === memberId) return true;
    const member = await Customer.findById(memberId).lean();
    if (
      member?.savedPhone &&
      order.phone &&
      String(member.savedPhone).trim() === String(order.phone).trim()
    ) {
      return true;
    }
  }

  const sessionIds = Array.isArray(req.session.orderIds)
    ? req.session.orderIds.map(String)
    : [];
  if (sessionIds.includes(String(order._id))) return true;

  const submittedPhone = String(req.body?.phone || "").trim();
  if (
    submittedPhone &&
    order.phone &&
    submittedPhone === String(order.phone).trim()
  ) {
    return true;
  }

  return false;
}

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

// ปรับเพิ่ม-ลดจำนวนสินค้าในหน้าตะกร้า (+ / -)
router.post("/cart/update/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.redirect("/cart");
    }

    const action = String(req.body?.action || "").trim();
    const product = await Product.findById(req.params.id).lean();
    const cart = req.session.cart || {};
    const pid = String(req.params.id);
    const currentQty = Number(cart[pid] || 0);

    if (!product || product.stock < 1) {
      delete cart[pid];
    } else if (action === "inc") {
      cart[pid] = Math.min(currentQty + 1, product.stock);
    } else if (action === "dec") {
      const nextQty = currentQty - 1;
      if (nextQty <= 0) {
        delete cart[pid];
      } else {
        cart[pid] = Math.min(nextQty, product.stock);
      }
    }

    req.session.cart = cart;
    req.session.save((err) => {
      if (err) return next(err);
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
    const {
      items,
      total: subtotal,
      syncedCart,
    } = await cartDetails(req.session.cart || {});
    req.session.cart = syncedCart;
    const { member, orderHistory, lookupPhone } = await getMemberAndOrders(req);

    const couponState = calculateMemberCoupon(
      subtotal,
      member,
      req.session.couponCode,
    );
    const availablePoints = await getMemberPointsBalance(member);
    const pointsState = calculatePointsRedemption(
      couponState.finalTotal,
      member,
      availablePoints,
      req.session.redeemPoints,
    );
    req.session.redeemPoints = pointsState.redeemed;

    const couponMessage = req.session.couponMessage || "";
    const pointsMessage = req.session.pointsMessage || "";
    const pointsError = req.session.pointsError || "";
    const orderNotice = req.session.orderNotice || "";
    const hasCouponAttempt = Boolean(req.session.couponCode);

    req.session.couponMessage = "";
    req.session.pointsMessage = "";
    req.session.pointsError = "";
    req.session.orderNotice = "";

    req.session.save((err) => {
      if (err) return next(err);
      res.render("shop/cart", {
        items,
        subtotal,
        discount: couponState.discount,
        afterCouponTotal: couponState.finalTotal,
        availablePoints,
        maxRedeemablePoints: pointsState.maxUsable,
        pointsRedeemed: pointsState.redeemed,
        pointsDiscount: pointsState.discount,
        total: pointsState.finalTotal,
        couponCode: couponState.applied ? couponState.code : "",
        couponError:
          hasCouponAttempt && !couponState.applied ? couponState.error : "",
        couponMessage,
        pointsMessage,
        pointsError,
        orderNotice,
        error: null,
        member,
        orderHistory,
        lookupPhone,
      });
    });
  } catch (err) {
    next(err);
  }
});

// กดใช้คูปองสมาชิก (จากหน้าโปรไฟล์หรือหน้าตะกร้า)
router.post("/cart/coupon/apply", (req, res, next) => {
  const isMember = Boolean(
    req.session.customer?.id &&
    mongoose.isValidObjectId(req.session.customer.id),
  );
  if (!isMember) {
    return res.redirect("/login");
  }

  const code = String(req.body?.code || "KRUMBY5")
    .trim()
    .toUpperCase();
  req.session.couponCode = code;
  req.session.couponMessage = "เลือกใช้คูปองส่วนลด 5% (KRUMBY5) แล้ว";
  req.session.save((err) => {
    if (err) return next(err);
    res.redirect("/cart");
  });
});

// ยกเลิกการใช้คูปองในตะกร้า
router.post("/cart/coupon/remove", (req, res, next) => {
  req.session.couponCode = "";
  req.session.couponMessage = "ยกเลิกการใช้คูปองแล้ว";
  req.session.save((err) => {
    if (err) return next(err);
    res.redirect("/cart");
  });
});

// กดใช้แต้มสมาชิกเป็นส่วนลดในตะกร้า (1 แต้ม = 1 บาท)
router.post("/cart/points/apply", async (req, res, next) => {
  try {
    const isMember = Boolean(
      req.session.customer?.id &&
      mongoose.isValidObjectId(req.session.customer.id),
    );
    if (!isMember) {
      return res.redirect("/login");
    }

    const member = await Customer.findById(req.session.customer.id).lean();
    const { total: subtotal } = await cartDetails(req.session.cart || {});
    const couponState = calculateMemberCoupon(
      subtotal,
      member,
      req.session.couponCode,
    );
    const availablePoints = await getMemberPointsBalance(member);

    const rawInput = Number(req.body?.points || 0);
    const requested =
      Number.isFinite(rawInput) && rawInput > 0 ? Math.floor(rawInput) : 0;

    const pointsState = calculatePointsRedemption(
      couponState.finalTotal,
      member,
      availablePoints,
      requested,
    );

    req.session.redeemPoints = pointsState.redeemed;

    if (requested === 0) {
      req.session.pointsMessage = "ยกเลิกการใช้แต้มแล้ว";
      req.session.pointsError = "";
    } else if (availablePoints <= 0) {
      req.session.pointsError = "ยังไม่มีแต้มสะสมสำหรับใช้เป็นส่วนลด";
      req.session.pointsMessage = "";
    } else if (pointsState.redeemed < requested) {
      req.session.pointsMessage = `ปรับเป็นใช้สูงสุด ${pointsState.redeemed.toLocaleString("th-TH")} แต้ม (ลด ฿${pointsState.discount.toLocaleString("th-TH")})`;
      req.session.pointsError = "";
    } else {
      req.session.pointsMessage = `ใช้ ${pointsState.redeemed.toLocaleString("th-TH")} แต้ม ลด ฿${pointsState.discount.toLocaleString("th-TH")} แล้ว`;
      req.session.pointsError = "";
    }

    req.session.save((err) => {
      if (err) return next(err);
      res.redirect("/cart");
    });
  } catch (err) {
    next(err);
  }
});

// ยกเลิกการใช้แต้มในตะกร้า
router.post("/cart/points/remove", (req, res, next) => {
  req.session.redeemPoints = 0;
  req.session.pointsMessage = "ยกเลิกการใช้แต้มแล้ว";
  req.session.pointsError = "";
  req.session.save((err) => {
    if (err) return next(err);
    res.redirect("/cart");
  });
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

    const {
      items,
      total: subtotal,
      syncedCart,
    } = await cartDetails(req.session.cart || {});
    req.session.cart = syncedCart;

    const { member, orderHistory, lookupPhone } = await getMemberAndOrders(req);
    const couponState = calculateMemberCoupon(
      subtotal,
      member,
      req.session.couponCode,
    );
    const availablePoints = await getMemberPointsBalance(member);
    const pointsState = calculatePointsRedemption(
      couponState.finalTotal,
      member,
      availablePoints,
      req.session.redeemPoints,
    );

    if (
      !customerName ||
      !phone ||
      !address ||
      !/^\d{5}$/.test(postalCode) ||
      items.length === 0
    ) {
      return res.status(400).render("shop/cart", {
        items,
        subtotal,
        discount: couponState.discount,
        afterCouponTotal: couponState.finalTotal,
        availablePoints,
        maxRedeemablePoints: pointsState.maxUsable,
        pointsRedeemed: pointsState.redeemed,
        pointsDiscount: pointsState.discount,
        total: pointsState.finalTotal,
        couponCode: couponState.applied ? couponState.code : "",
        couponError:
          req.session.couponCode && !couponState.applied
            ? couponState.error
            : "",
        couponMessage: "",
        pointsMessage: "",
        pointsError: "",
        orderNotice: "",
        error:
          "กรุณากรอกชื่อ เบอร์โทร ที่อยู่ รหัสไปรษณีย์ 5 หลัก และเลือกสินค้าให้ครบถ้วน",
        member,
        orderHistory,
        lookupPhone,
      });
    }

    const deductedItems = [];
    for (const item of items) {
      const result = await Product.updateOne(
        { _id: item.product._id, stock: { $gte: item.quantity } },
        { $inc: { stock: -item.quantity } },
      );
      if (!result.modifiedCount) {
        for (const doneItem of deductedItems) {
          await Product.updateOne(
            { _id: doneItem.product._id },
            { $inc: { stock: doneItem.quantity } },
          );
        }
        return res.status(409).send("สต็อกเปลี่ยน กรุณากลับไปตรวจตะกร้า");
      }
      deductedItems.push(item);
    }

    const memberId = member ? member._id : null;

    const order = await Order.create({
      customer: memberId,
      customerName,
      phone,
      address,
      postalCode,
      subtotal,
      discount: couponState.discount,
      couponCode: couponState.applied ? couponState.code : "",
      pointsRedeemed: pointsState.redeemed,
      pointsDiscount: pointsState.discount,
      total: pointsState.finalTotal,
      items: items.map((i) => ({
        product: i.product._id,
        name: i.product.name,
        quantity: i.quantity,
        unitPrice: i.product.price,
      })),
    });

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
    req.session.couponCode = "";
    req.session.redeemPoints = 0;
    req.session.save((err) => {
      if (err) return next(err);
      res.render("shop/success", { order });
    });
  } catch (err) {
    next(err);
  }
});

// ลูกค้าส่งคำขอยกเลิกออเดอร์ (รอแอดมินยืนยันหลังร้าน)
router.post("/orders/:id/cancel-request", async (req, res, next) => {
  try {
    const backUrl = safeRedirectPath(req.body?.redirectTo, "/profile");
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.redirect(backUrl);
    }

    const order = await Order.findById(req.params.id);
    if (!order || !(await canCustomerManageOrder(req, order))) {
      return res.redirect(backUrl);
    }

    if (["pending", "preparing"].includes(order.status)) {
      order.previousStatus = order.status;
      order.status = "cancel_requested";
      order.cancelReason = String(req.body?.reason || "")
        .trim()
        .slice(0, 250);
      order.cancelRequestedAt = new Date();
      await order.save();

      req.session.orderNotice = `ส่งคำขอยกเลิกออเดอร์ #${String(order._id).slice(-6).toUpperCase()} แล้ว กำลังรอแอดมินยืนยัน`;
      return req.session.save((err) => {
        if (err) return next(err);
        res.redirect(backUrl);
      });
    }

    res.redirect(backUrl);
  } catch (err) {
    next(err);
  }
});

// ลูกค้ากดยืนยันว่าได้รับสินค้าเรียบร้อยแล้ว
router.post("/orders/:id/confirm-received", async (req, res, next) => {
  try {
    const backUrl = safeRedirectPath(req.body?.redirectTo, "/profile");
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.redirect(backUrl);
    }

    const order = await Order.findById(req.params.id);
    if (!order || !(await canCustomerManageOrder(req, order))) {
      return res.redirect(backUrl);
    }

    if (order.status === "shipped") {
      order.status = "completed";
      order.customerConfirmedAt = new Date();
      await order.save();

      req.session.orderNotice = `ยืนยันรับสินค้าออเดอร์ #${String(order._id).slice(-6).toUpperCase()} เรียบร้อยแล้ว ขอบคุณที่อุดหนุน Krumby ค่ะ`;
      return req.session.save((err) => {
        if (err) return next(err);
        res.redirect(backUrl);
      });
    }

    res.redirect(backUrl);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
