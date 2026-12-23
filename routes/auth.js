const router = require("express").Router();
const crypto = require("crypto");
const Customer = require("../models/Customer");
const Order = require("../models/Order");

function getBaseUrl(req) {
  if (process.env.BASE_URL) return process.env.BASE_URL.replace(/\/$/, "");
  const proto = req.headers["x-forwarded-proto"] || req.protocol;
  return `${proto}://${req.get("host")}`;
}

// ดึงจำนวนแต้มที่ใช้ในออเดอร์ (รองรับทั้งฟิลด์ใน DB และคำนวณสำรองจากส่วนต่างราคาสินค้า)
function getEffectivePointsUsed(order) {
  const savedPts = Number(
    order.pointsRedeemed || order.pointsDiscount || order.pointsUsed || 0,
  );
  if (savedPts > 0) return savedPts;

  const itemsSubtotal = (order.items || []).reduce(
    (sum, it) => sum + Number(it.unitPrice || 0) * Number(it.quantity || 0),
    0,
  );
  const baseSubtotal =
    Number(order.subtotal || 0) > 0 ? Number(order.subtotal) : itemsSubtotal;
  const couponDisc = Number(order.discount || 0);
  const netTotal = Number(order.total || 0);
  return Math.max(0, Math.round(baseSubtotal - couponDisc - netTotal));
}

// หน้าเลือกเข้าสู่ระบบ / สมัครสมาชิกสำหรับลูกค้า
router.get("/login", (req, res) => {
  if (req.session.customer) return res.redirect("/profile");
  res.render("shop/login", { error: req.query.error || null });
});

// ================= GOOGLE (GMAIL) OAUTH =================
router.get("/auth/google", (req, res) => {
  if (!process.env.GOOGLE_CLIENT_ID) {
    return res.redirect(
      "/login?error=" +
        encodeURIComponent("ยังไม่ได้ตั้งค่า GOOGLE_CLIENT_ID ในระบบ"),
    );
  }
  const state = crypto.randomBytes(16).toString("hex");
  req.session.oauthState = state;

  const params = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID,
    redirect_uri: `${getBaseUrl(req)}/auth/google/callback`,
    response_type: "code",
    scope: "openid email profile",
    state,
    prompt: "select_account",
  });

  res.redirect(
    `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`,
  );
});

router.get("/auth/google/callback", async (req, res, next) => {
  try {
    const { code, state } = req.query;
    if (!code || !state || state !== req.session.oauthState) {
      return res.redirect(
        "/login?error=" +
          encodeURIComponent("การยืนยันตัวตน Google ไม่ถูกต้อง กรุณาลองใหม่"),
      );
    }
    delete req.session.oauthState;

    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code: String(code),
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret: process.env.GOOGLE_CLIENT_SECRET,
        redirect_uri: `${getBaseUrl(req)}/auth/google/callback`,
        grant_type: "authorization_code",
      }),
    });
    const tokenData = await tokenRes.json();
    if (!tokenData.access_token) {
      return res.redirect(
        "/login?error=" +
          encodeURIComponent("ไม่สามารถเชื่อมต่อบัญชี Google ได้"),
      );
    }

    const profileRes = await fetch(
      "https://www.googleapis.com/oauth2/v3/userinfo",
      {
        headers: { Authorization: `Bearer ${tokenData.access_token}` },
      },
    );
    const profile = await profileRes.json();

    const customer = await Customer.findOneAndUpdate(
      { provider: "google", providerId: String(profile.sub) },
      {
        $set: {
          displayName: profile.name || profile.email || "สมาชิก Krumby",
          email: profile.email || "",
          avatarUrl: profile.picture || "",
        },
      },
      { upsert: true, new: true },
    );

    req.session.customer = {
      id: customer.id,
      provider: "google",
      displayName: customer.displayName,
      email: customer.email,
      avatarUrl: customer.avatarUrl,
    };

    res.redirect("/profile");
  } catch (err) {
    next(err);
  }
});

// ================= LINE LOGIN OAUTH =================
router.get("/auth/line", (req, res) => {
  if (!process.env.LINE_CHANNEL_ID) {
    return res.redirect(
      "/login?error=" +
        encodeURIComponent("ยังไม่ได้ตั้งค่า LINE_CHANNEL_ID ในระบบ"),
    );
  }
  const state = crypto.randomBytes(16).toString("hex");
  req.session.oauthState = state;

  const params = new URLSearchParams({
    response_type: "code",
    client_id: process.env.LINE_CHANNEL_ID,
    redirect_uri: `${getBaseUrl(req)}/auth/line/callback`,
    state,
    scope: "profile openid email",
  });

  res.redirect(
    `https://access.line.me/oauth2/v2.1/authorize?${params.toString()}`,
  );
});

router.get("/auth/line/callback", async (req, res, next) => {
  try {
    const { code, state } = req.query;
    if (!code || !state || state !== req.session.oauthState) {
      return res.redirect(
        "/login?error=" +
          encodeURIComponent("การยืนยันตัวตน LINE ไม่ถูกต้อง กรุณาลองใหม่"),
      );
    }
    delete req.session.oauthState;

    const tokenRes = await fetch("https://api.line.me/oauth2/v2.1/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code: String(code),
        redirect_uri: `${getBaseUrl(req)}/auth/line/callback`,
        client_id: process.env.LINE_CHANNEL_ID,
        client_secret: process.env.LINE_CHANNEL_SECRET,
      }),
    });
    const tokenData = await tokenRes.json();
    if (!tokenData.access_token) {
      return res.redirect(
        "/login?error=" +
          encodeURIComponent("ไม่สามารถเชื่อมต่อบัญชี LINE ได้"),
      );
    }

    const profileRes = await fetch("https://api.line.me/v2/profile", {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    const profile = await profileRes.json();

    let lineEmail = "";
    if (tokenData.id_token) {
      try {
        const payload = JSON.parse(
          Buffer.from(tokenData.id_token.split(".")[1], "base64url").toString(
            "utf8",
          ),
        );
        lineEmail = payload.email || "";
      } catch (_) {}
    }

    const customer = await Customer.findOneAndUpdate(
      { provider: "line", providerId: String(profile.userId) },
      {
        $set: {
          displayName: profile.displayName || "สมาชิก LINE",
          email: lineEmail,
          avatarUrl: profile.pictureUrl || "",
        },
      },
      { upsert: true, new: true },
    );

    req.session.customer = {
      id: customer.id,
      provider: "line",
      displayName: customer.displayName,
      email: customer.email,
      avatarUrl: customer.avatarUrl,
    };

    res.redirect("/profile");
  } catch (err) {
    next(err);
  }
});

// ออกจากระบบสมาชิก (ล้างสิทธิ์คูปองและแต้มที่ใช้ค้างไว้ใน Session ด้วย)
router.post("/logout", (req, res, next) => {
  delete req.session.customer;
  delete req.session.couponCode;
  delete req.session.redeemPoints;
  req.session.save((err) => {
    if (err) return next(err);
    res.redirect("/");
  });
});

// ================= หน้าโปรไฟล์สมาชิก =================
router.get("/profile", async (req, res, next) => {
  try {
    if (!req.session.customer?.id) return res.redirect("/login");

    const member = await Customer.findById(req.session.customer.id).lean();
    if (!member) {
      delete req.session.customer;
      return res.redirect("/login");
    }

    const conditions = [{ customer: member._id }];
    if (member.savedPhone) {
      conditions.push({ phone: member.savedPhone });
    }

    const rawOrders = await Order.find({ $or: conditions })
      .sort({ createdAt: -1 })
      .lean();

    // เติมค่า pointsRedeemed / pointsDiscount ให้ครบทุกออเดอร์ก่อนส่งไปหน้าโปรไฟล์
    const orders = rawOrders.map((o) => {
      const effectivePts = getEffectivePointsUsed(o);
      return {
        ...o,
        pointsRedeemed: effectivePts,
        pointsDiscount: effectivePts,
      };
    });

    // แต้มคงเหลือ = แต้มที่สะสมได้ (ทุก ฿100 = 1 แต้ม) ลบ แต้มที่ใช้ไปแล้ว (ไม่นับออเดอร์ cancelled)
    const activeOrders = orders.filter((o) => o.status !== "cancelled");
    const totalSpent = activeOrders.reduce(
      (sum, o) => sum + Number(o.total || 0),
      0,
    );
    const earnedPoints = Math.floor(totalSpent / 100);
    const usedPoints = activeOrders.reduce(
      (sum, o) => sum + Number(o.pointsRedeemed || 0),
      0,
    );
    const points = Math.max(0, earnedPoints - usedPoints);

    const orderNotice = req.session.orderNotice || "";
    if (orderNotice) {
      delete req.session.orderNotice;
    }

    const savedMessage =
      orderNotice ||
      (req.query.saved ? "บันทึกข้อมูลโปรไฟล์เรียบร้อยแล้ว" : null);

    const renderProfile = () =>
      res.render("shop/profile", {
        member,
        orders,
        points,
        savedMessage,
      });

    if (orderNotice) {
      return req.session.save((err) => {
        if (err) return next(err);
        renderProfile();
      });
    }

    renderProfile();
  } catch (err) {
    next(err);
  }
});

// อัปเดตข้อมูลโปรไฟล์ (ชื่อเล่น / ที่อยู่จัดส่ง)
router.post("/profile/update", async (req, res, next) => {
  try {
    if (!req.session.customer?.id) return res.redirect("/login");

    const updated = await Customer.findByIdAndUpdate(
      req.session.customer.id,
      {
        $set: {
          displayName:
            String(req.body.displayName || "").trim() ||
            req.session.customer.displayName,
          nickname: String(req.body.nickname || "").trim(),
          savedPhone: String(req.body.savedPhone || "").trim(),
          savedPostalCode: String(req.body.savedPostalCode || "").trim(),
          savedAddress: String(req.body.savedAddress || "").trim(),
        },
      },
      { new: true },
    );

    if (updated) {
      req.session.customer.displayName = updated.displayName;
    }

    res.redirect("/profile?saved=1");
  } catch (err) {
    next(err);
  }
});

module.exports = router;
