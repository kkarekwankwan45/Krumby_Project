(function () {
  var dict = {
    hero_badge: {
      th: "KRUMBY · บราวนี่โฮมเมด · EST. 2026",
      en: "KRUMBY · HANDCRAFTED BROWNIES · EST. 2026",
    },
    hero_sub: {
      th: "บราวนี่และคุกกี้อบใหม่ทุกวัน ส่งตรงจากเตาถึงมือคุณ",
      en: "Freshly baked brownies & cookies daily, straight from our oven to you.",
    },
    hero_cta_menu: { th: "สั่งเลย →", en: "Order Now →" },
    hero_cta_story: { th: "เรื่องราวของเรา", en: "Our Story" },
    about_tag: {
      th: "OUR CRAFT · ความพิถีพิถัน",
      en: "OUR CRAFT · HANDMADE DAILY",
    },
    about_title: {
      th: "“ความสุขเล็กๆ ในทุกคำที่อบสดใหม่”",
      en: "“Little moments of joy in every freshly baked bite.”",
    },
    about_desc: {
      th: "ที่ Krumby เราคัดสรรดาร์กช็อกโกแลตแท้ เนยสดคุณภาพดี และวัตถุดิบธรรมชาติ อบสดใหม่ตามออเดอร์ทุกวัน เพื่อให้บราวนี่และคุกกี้ทุกกล่องหอมกรุ่น หนึบละมุน และหวานกำลังดี",
      en: "At Krumby, we select authentic dark chocolate, premium butter, and natural ingredients—freshly baked to order every day for rich, fudgy, and perfectly balanced sweetness.",
    },
    about_btn: { th: "เลือกชมเมนูขนม →", en: "Explore Menu →" },
    cat_all: { th: "ทั้งหมด", en: "All" },
    cat_brownie: { th: "บราวนี่", en: "Brownie" },
    cat_set: { th: "เซ็ต", en: "Gift Set" },
    cat_cookie: { th: "คุกกี้", en: "Cookie" },
    cat_drink: { th: "เครื่องดื่ม", en: "Drinks" },
    faq_title: { th: "คำถามที่พบบ่อย", en: "Frequently Asked Questions" },
    faq_q1: {
      th: "01 · มีบริการจัดส่งแบบไหนบ้าง?",
      en: "01 · What delivery options are available?",
    },
    faq_a1: {
      th: "ส่งด่วนด้วยไรเดอร์ในกรุงเทพฯ และปริมณฑล หรือส่งพัสดุทั่วประเทศ เลือกได้ตอนสั่งซื้อ",
      en: "Express rider delivery in Bangkok & vicinity, or nationwide parcel shipping selectable at checkout.",
    },
    faq_q2: {
      th: "02 · เก็บรักษาขนมได้นานกี่วัน?",
      en: "02 · How long do the brownies stay fresh?",
    },
    faq_a2: {
      th: "บราวนี่และคุกกี้สามารถเก็บที่อุณหภูมิห้องได้ 5–7 วัน หรือแช่ตู้เย็นเก็บได้นาน 14 วัน แนะนำให้อุ่นไมโครเวฟ 10–15 วินาทีก่อนทานเพื่อความหอมนุ่ม",
      en: "Store at room temperature for 5–7 days or refrigerate up to 14 days. Warm in the microwave for 10–15 seconds before enjoying.",
    },
    modal_qty: { th: "จำนวน", en: "Quantity" },
    modal_add: { th: "ใส่ตะกร้า", en: "Add to Cart" },
    modal_buy: { th: "ซื้อเลย", en: "Buy Now" },
    footer_sub: {
      th: "บราวนี่และเบเกอรี่โฮมเมด อบสดใหม่ทุกวัน",
      en: "Homemade brownies & bakery, freshly baked daily",
    },
    login_title: {
      th: "เข้าสู่ระบบเพื่อดูบัญชีของคุณ",
      en: "Sign in to view your account",
    },
    login_desc: {
      th: "เชื่อมต่อด้วย LINE หรือ Google เพื่อสะสมแต้ม บันทึกที่อยู่ และติดตามสถานะจัดส่งขนมของคุณ",
      en: "Connect with LINE or Google to earn points, save your address, and track your deliveries.",
    },
    login_line: { th: "เข้าสู่ระบบด้วย LINE", en: "Sign in with LINE" },
    login_or: { th: "หรือ", en: "or" },
    login_google: { th: "ดำเนินการต่อด้วย Google", en: "Continue with Google" },
  };

  var globalPairs = [
    [
      "ยังไม่มีประวัติการสั่งซื้อในรอบนี้ (หากเคยสั่งซื้อไว้ สามารถกรอกเบอร์โทรด้านบนเพื่อค้นหาได้)",
      "No order history found yet (if you ordered before, enter your phone number above to search)",
    ],
    [
      "ล็อกการแก้ไขสถานะ — ลูกค้าส่งคำขอยกเลิกเข้ามาเอง แอดมินไม่สามารถแก้ไขสถานะเองได้ กรุณากดยืนยันหรือปฏิเสธคำขอด้านบน",
      "Status Locked — Customer requested cancellation. Admin cannot edit manually; please approve or reject above.",
    ],
    [
      "ปิดรายการสมบูรณ์ — ลูกค้ากดยืนยันได้รับสินค้าเรียบร้อยแล้ว ไม่สามารถแก้ไขสถานะย้อนหลังได้",
      "Order Closed — Customer has confirmed receipt. Status cannot be changed.",
    ],
    [
      "ลูกค้ากดยืนยันได้รับสินค้าเรียบร้อยแล้ว",
      "Customer has confirmed receipt",
    ],
    [
      "รายการนี้ถูกยกเลิกแล้ว ไม่สามารถแก้ไขสถานะได้",
      "This order is cancelled. Status cannot be changed.",
    ],
    [
      "คำขอยกเลิกจากลูกค้าจะถูกล็อกไม่ให้แก้สถานะเอง กรุณากดยืนยันหรือปฏิเสธคำขอ",
      "Customer cancel requests are locked from manual editing. Please approve or reject.",
    ],
    [
      "เลือกซื้อขนมครบ ฿300 เพื่อรับส่วนลด 5% อัตโนมัติ",
      "Shop ฿300+ to automatically get 5% off",
    ],
    [
      "แชร์ลิงก์ร้านให้เพื่อนสั่งขนมโฮมเมดอบสดใหม่ไปด้วยกัน",
      "Share our shop link with friends to enjoy freshly baked brownies together",
    ],
    [
      "คูปอง KRUMBY5 ใช้ได้เมื่อยอดสั่งซื้อขั้นต่ำ ฿300",
      "KRUMBY5 requires a minimum order of ฿300",
    ],
    [
      "เข้าสู่ระบบเพื่อจัดการเมนูบราวนี่และคำสั่งซื้อ",
      "Sign in to manage brownies and orders",
    ],
    [
      "เชื่อมต่อด้วย LINE หรือ Google เพื่อสะสมแต้ม",
      "Connect with LINE or Google to earn points",
    ],
    [
      "บันทึกที่อยู่ และติดตามสถานะจัดส่งขนมของคุณ",
      "save your address, and track your deliveries",
    ],
    ["กำลังรอแอดมินตรวจสอบและยืนยันหลังร้าน", "Waiting for admin confirmation"],
    [
      "แก้ไขข้อมูลสมาชิกและที่อยู่จัดส่งเริ่มต้น",
      "Edit Member Info & Default Shipping Address",
    ],
    [
      "บราวนี่และเบเกอรี่โฮมเมด อบสดใหม่ทุกวัน",
      "Homemade brownies & bakery, freshly baked daily",
    ],
    [
      "เลือกใช้คูปองส่วนลด 5% (KRUMBY5) แล้ว",
      "Applied 5% member coupon (KRUMBY5)",
    ],
    [
      "กรุณาเข้าสู่ระบบสมาชิกก่อนใช้คูปอง",
      "Please sign in to use member coupons",
    ],
    [
      "เหตุผลที่ต้องการยกเลิก (ไม่บังคับ)",
      "Reason for cancellation (optional)",
    ],
    [
      "ยังไม่มีประวัติคำสั่งซื้อในบัญชีนี้",
      "No order history on this account yet",
    ],
    ["สมาชิกรับส่วนลด 5% (ขั้นต่ำ ฿300)", "Members get 5% off (min. ฿300)"],
    ["ชวนเพื่อนมาอร่อยกับบราวนี่ Krumby", "Invite Friends to Enjoy Krumby"],
    ["มีคำขอยกเลิกรายการจากลูกค้า", "Pending customer cancel requests:"],
    ["รายการ รอแอดมินยืนยัน", "request(s) awaiting confirmation"],
    ["ลูกค้าส่งคำขอยกเลิกรายการนี้", "Customer requested to cancel this order"],
    ["ยืนยันยกเลิกรายการ (คืนสต็อก)", "Approve Cancellation (Restock)"],
    ["เพื่อใช้คูปอง (ขั้นต่ำ ฿300)", "more to apply coupon (min. ฿300)"],
    ["ไม่สามารถแก้ไขสถานะได้", "Status cannot be changed"],
    ["ออเดอร์เสร็จสมบูรณ์แล้ว", "Order completed"],
    ["ปิดรายการสมบูรณ์ —", "Order Closed —"],
    ["ลูกค้ายืนยันได้รับสินค้าแล้ว", "Customer Confirmed Receipt"],
    ["ยอดสั่งซื้อครบสิทธิ์ส่งฟรีแล้ว!", "Qualified for free shipping!"],
    ["เข้าสู่ระบบเพื่อดูบัญชีของคุณ", "Sign in to view your account"],
    ["จัดการคำสั่งซื้อและสถานะขนส่ง", "Orders & Shipping Management"],
    ["รอยกเลิก (รอแอดมินยืนยัน)", "Cancel Requested (Pending Admin)"],
    ["สิทธิ์สมาชิก ลด 5% ประจำเดือน", "Monthly Member 5% Discount"],
    ["ยอดขายรวม (ไม่รวมยกเลิก)", "Total Revenue (Excl. Cancelled)"],
    ["โค้ด KRUMBY5 · ใช้ได้ทันที!", "Code KRUMBY5 · Ready to use!"],
    ["คูปองประจำเดือนหมดอายุแล้ว", "Monthly coupon has expired"],
    ["ไม่พบคำสั่งซื้อในสถานะนี้", "No orders found in this status"],
    ["ลูกค้ายืนยันรับสินค้าแล้ว", "Customer Confirmed Receipt"],
    ["ดำเนินการต่อด้วย Google", "Continue with Google"],
    ["ส่งคำขอยกเลิกให้แอดมิน", "Submit Cancel Request"],
    ["ลูกค้าไม่ได้ระบุเหตุผล", "No reason provided"],
    ["ประวัติการสั่งซื้อของคุณ", "Your Order History"],
    ["เลือกซื้อขนมสะสมแต้ม →", "Shop & Earn Points →"],
    ["ทุกยอดซื้อ ฿100 = 1 แต้ม", "Every ฿100 spent = 1 point"],
    ["ยืนยันได้รับสินค้าแล้ว", "Confirm Order Received"],
    ["ส่งฟรีเมื่อซื้อครบ ฿2,000", "Free shipping over ฿2,000"],
    ["จัดการร้านค้า (Admin)", "Store Management (Admin)"],
    ["← เลือกดูเมนูขนมเพิ่ม", "← Continue Shopping"],
    ["← ดูคำสั่งซื้อทั้งหมด", "← View All Orders"],
    ["URL รูปภาพ (ไม่บังคับ)", "Image URL (Optional)"],
    ["ยังไม่มีขนมในตะกร้า", "Your cart is currently empty"],
    ["เข้าสู่ระบบด้วย LINE", "Sign in with LINE"],
    ["ยกเลิกการใช้คูปองแล้ว", "Coupon removed"],
    ["ยืนยันรับสินค้าแล้ว", "Receipt Confirmed"],
    ["คำขอยกเลิกรายการ", "Cancel Request"],
    ["ตัวอย่างรูปภาพสินค้า", "Product Image Preview"],
    ["บริษัทขนส่ง / ไรเดอร์", "Courier / Rider"],
    ["เลขพัสดุ (Tracking No.)", "Tracking No."],
    ["จำนวนคงเหลือ (ชิ้น)", "Stock (pcs)"],
    ["เบอร์โทรศัพท์จัดส่ง", "Delivery Phone Number"],
    ["เข้าสู่ระบบเพื่อสะสม", "Sign in to earn"],
    ["ไปเลือกขนม Krumby", "Explore Krumby Menu"],
    ["← กลับหน้าจัดการเมนู", "← Back to Menu"],
    ["กลับหน้าจัดการเมนู", "Back to Menu"],
    ["ส่งคำขอยกเลิกแล้ว", "Cancellation Requested"],
    ["คูปองสมาชิก ลด 5%", "Member 5% Off Coupon"],
    ["ปฏิเสธคำขอยกเลิก", "Reject Cancellation"],
    ["ที่อยู่จัดส่งประจำ", "Default Shipping Address"],
    ["ประวัติการสั่งซื้อ", "Order History"],
    ["ขอยกเลิกออเดอร์", "Request Cancel"],
    ["สถานะการจัดส่ง", "Delivery Status"],
    ["จัดส่งเรียบร้อย", "Delivered"],
    ["แต้มสะสมของคุณ", "Your Points"],
    ["รายการเมนูในร้าน", "Menu Items"],
    ["คำสั่งซื้อทั้งหมด", "Total Orders"],
    ["+ เพิ่มเมนูใหม่", "+ Add New Item"],
    ["-- เลือกขนส่ง --", "-- Select Courier --"],
    ["เลือกดูเมนูขนม", "Browse Menu"],
    ["กำลังเตรียมขนม", "Preparing"],
    ["กำลังแพ็กขนม", "Preparing"],
    ["ยอดรวมทั้งหมด", "Subtotal"],
    ["ยอดรวมสุทธิ:", "Net Total:"],
    ["ยอดรวมสุทธิ", "Net Total"],
    ["ยอดชำระสุทธิ", "Net Payable"],
    ["ยอดรวมสินค้า", "Items Subtotal"],
    ["คัดลอกเลขพัสดุ", "Copy Tracking"],
    ["เหตุผลลูกค้า:", "Customer reason:"],
    ["ยกเลิกรายการ", "Cancel Req"],
    ["รายการสั่งซื้อ", "Orders"],
    ["ตะกร้าสินค้า", "Shopping Cart"],
    ["ยืนยันสั่งซื้อ", "Confirm Order"],
    ["เพิ่มสินค้าใหม่", "Add New Product"],
    ["คูปองของฉัน", "My Coupons"],
    ["รหัสไปรษณีย์", "Postal Code"],
    ["ข้อมูลพัสดุ:", "Tracking:"],
    ["บันทึกข้อมูล", "Save Changes"],
    ["บันทึกสถานะ", "Save Status"],
    ["ส่วนลดคูปอง", "Coupon Discount"],
    ["ยกเลิกคูปอง", "Remove Coupon"],
    ["กดใช้คูปอง →", "Use Coupon →"],
    ["กดใช้คูปอง", "Apply Coupon"],
    ["แก้ไขสินค้า", "Edit Product"],
    ["เพิ่มสินค้า", "Add Product"],
    ["ราคา (บาท)", "Price (THB)"],
    ["รอดำเนินการ", "Pending"],
    ["ออกจากระบบ", "Sign Out"],
    ["เข้าสู่ระบบ →", "Sign In →"],
    ["เมนูทั้งหมด", "Total Menu Items"],
    ["ดูโปรไฟล์ →", "View Profile →"],
    ["ที่อยู่จัดส่ง:", "Address:"],
    ["คัดลอกลิงก์", "Copy Link"],
    ["ส่งคำขอเมื่อ", "Requested at"],
    ["ซื้อเพิ่มอีก", "Add"],
    ["โค้ด KRUMBY5", "Code KRUMBY5"],
    ["ใช้คูปอง", "Coupon"],
    ["ประหยัดไป", "Saved"],
    ["(ลด 5%)", "(5% off)"],
    ["รายละเอียด", "Description"],
    ["ชื่อที่แสดง", "Display Name"],
    ["ชื่อผู้ซื้อ", "Customer Name"],
    ["ยกเลิกแล้ว", "Cancelled"],
    ["ยอดสุทธิ", "Net Total"],
    ["คำสั่งซื้อ", "Order"],
    ["จัดส่งแล้ว", "Delivered"],
    ["ชวนเพื่อน", "Invite Friends"],
    ["พร้อมใช้", "Available"],
    ["สั่งเมื่อ:", "Ordered:"],
    ["ผู้รับ:", "Recipient:"],
    ["ลูกค้า:", "Customer:"],
    ["เหตุผล:", "Reason:"],
    ["โทร:", "Tel:"],
    ["ออเดอร์", "Order"],
    ["ทั้งหมด", "All"],
    ["รายการ", "Items"],
    ["หน้าร้าน", "Shop"],
    ["ประเภท", "Category"],
    ["หมวดหมู่", "Category"],
    ["ส่วนลด", "Discount"],
    ["คูปอง", "Coupon"],
    ["ขั้นต่ำ", "Min. spend"],
    ["ใช้ได้ถึง", "Valid until"],
    ["หมดอายุ", "Expired"],
    ["ใช้ได้", "Active"],
    ["ได้รับ", "Earned"],
    ["ชื่อเล่น:", "Nickname:"],
    ["ชื่อเล่น", "Nickname"],
    ["ชิ้นละ", "Each"],
    ["จำนวน", "Qty"],
    ["สต็อก", "Stock"],
    ["ราคา", "Price"],
    ["ค้นหา", "Search"],
    ["ยกเลิก", "Cancelled"],
    ["สำเร็จ", "Completed"],
    ["บันทึก", "Save"],
    ["แก้ไข", "Edit"],
    ["← กลับ", "← Back"],
    ["บัญชี", "Account"],
    ["แต้ม", "pts"],
    ["ชิ้น", "pcs"],
    ["ชื่อ", "Name"],
    ["อีก", "only"],
    ["รวม", "Total"],
    ["แล้ว", ""],
    ["ลบ", "Delete"],
  ];

  var placeholderPairs = [
    [
      "เช่น ต้องการเปลี่ยนรายการขนม หรือเปลี่ยนที่อยู่จัดส่ง",
      "e.g. Change items or delivery address",
    ],
    [
      "ระบุเหตุผลที่ต้องการยกเลิก (ไม่บังคับ)...",
      "Reason for cancellation (optional)...",
    ],
    ["ค้นหาด้วยเบอร์โทรที่สั่งซื้อ...", "Search by order phone number..."],
    [
      "บ้านเลขที่ ถนน ตำบล อำเภอ จังหวัด",
      "House no., Street, District, Province",
    ],
    ["คำอธิบายรสชาติหรือส่วนผสมของขนม", "Describe the flavor or ingredients"],
    ["เช่น Brownie Brittle (Original)", "e.g. Brownie Brittle (Original)"],
    ["ชื่อ-นามสกุลผู้รับ", "Recipient full name"],
    ["เช่น TH0123456789", "e.g. TH0123456789"],
    ["เช่น Kwan", "e.g. Kwan"],
  ];

  var originalTextMap = typeof WeakMap !== "undefined" ? new WeakMap() : null;

  function getSavedLang() {
    try {
      var fromStorage = localStorage.getItem("krumby_lang");
      if (fromStorage === "en" || fromStorage === "th") return fromStorage;
    } catch (_) {}
    try {
      var match = document.cookie.match(/(?:^|;\s*)krumby_lang=(th|en)/);
      if (match) return match[1];
    } catch (_) {}
    return "th";
  }

  function saveLang(lang) {
    try {
      localStorage.setItem("krumby_lang", lang);
    } catch (_) {}
    try {
      document.cookie =
        "krumby_lang=" + lang + "; path=/; max-age=31536000; SameSite=Lax";
    } catch (_) {}
  }

  function translateText(text, lang) {
    if (lang === "th") return text;
    var updated = text;
    for (var i = 0; i < globalPairs.length; i++) {
      var th = globalPairs[i][0];
      var en = globalPairs[i][1];
      if (updated.indexOf(th) !== -1) {
        updated = updated.split(th).join(en);
      }
    }
    return updated;
  }

  function ensureFavicon() {
    try {
      if (!document.querySelector('link[rel*="icon"]')) {
        var link = document.createElement("link");
        link.rel = "icon";
        link.type = "image/jpeg";
        link.href = "/krumby-icon.jpeg?v=12";
        document.head.appendChild(link);
      }
    } catch (_) {}
  }

  function prepareAdminMobileUI() {
    try {
      if (window.location.pathname.indexOf("/admin") === 0) {
        document.body.classList.add("is-admin-page");
      }

      document.querySelectorAll("table").forEach(function (table) {
        var theadTh = table.querySelectorAll("thead th");
        var thNodes = theadTh.length
          ? theadTh
          : table.querySelectorAll("tr:first-child th");
        var headers = Array.prototype.slice.call(thNodes).map(function (th) {
          return th.textContent.trim();
        });

        var firstTdHasImg = Boolean(
          table.querySelector("tbody td:first-child img"),
        );
        if (
          firstTdHasImg ||
          (headers[0] &&
            (headers[0].indexOf("รูป") !== -1 ||
              headers[0].toLowerCase().indexOf("image") !== -1))
        ) {
          table.classList.add("is-product-table");
        }

        if (!headers.length) return;
        table.querySelectorAll("tbody tr").forEach(function (row) {
          row.querySelectorAll("td").forEach(function (td, idx) {
            var label = headers[idx] || "";
            if (!td.hasAttribute("data-label-th")) {
              td.setAttribute("data-label-th", label);
            }
            td.setAttribute("data-label", label);
          });
        });
      });
    } catch (_) {}
  }

  function applyLanguage(rawLang) {
    var lang = rawLang === "en" ? "en" : "th";
    saveLang(lang);
    try {
      document.documentElement.lang = lang;
    } catch (_) {}

    // 1) สลับไฮไลต์ปุ่ม TH / EN ทันที
    try {
      document.querySelectorAll(".lang-btn").forEach(function (btn) {
        var btnLang = btn.getAttribute("data-lang");
        btn.classList.toggle("active", btnLang === lang);
      });
    } catch (_) {}

    // 2) แปลคำที่มี data-i18n
    try {
      document.querySelectorAll("[data-i18n]").forEach(function (el) {
        var key = el.getAttribute("data-i18n");
        if (dict[key] && dict[key][lang]) {
          el.textContent = dict[key][lang];
        }
      });
    } catch (_) {}

    // 3) แปลป้ายหัวตารางบนมือถือ
    try {
      document.querySelectorAll("td[data-label-th]").forEach(function (td) {
        var baseLabel = td.getAttribute("data-label-th") || "";
        td.setAttribute("data-label", translateText(baseLabel, lang));
      });
    } catch (_) {}

    // 4) แปลข้อความภาษาไทยทั้งหมดในหน้าเว็บ
    try {
      if (document.body) {
        var walker = document.createTreeWalker(
          document.body,
          NodeFilter.SHOW_TEXT,
          null,
        );
        var node;
        while ((node = walker.nextNode())) {
          var parent = node.parentElement;
          if (
            !parent ||
            parent.tagName === "SCRIPT" ||
            parent.tagName === "STYLE" ||
            parent.hasAttribute("data-i18n")
          ) {
            continue;
          }
          if (originalTextMap && !originalTextMap.has(node)) {
            originalTextMap.set(node, node.nodeValue);
          }
          var baseText = originalTextMap
            ? originalTextMap.get(node)
            : node.nodeValue;
          if (!baseText || !baseText.trim()) continue;
          node.nodeValue = translateText(baseText, lang);
        }
      }
    } catch (_) {}

    // 5) แปลข้อความ Placeholder ในช่องกรอก
    try {
      document
        .querySelectorAll("input[placeholder], textarea[placeholder]")
        .forEach(function (el) {
          var ph = el.getAttribute("placeholder") || "";
          for (var i = 0; i < placeholderPairs.length; i++) {
            var th = placeholderPairs[i][0];
            var en = placeholderPairs[i][1];
            if (lang === "en" && ph === th) el.setAttribute("placeholder", en);
            else if (lang === "th" && ph === en)
              el.setAttribute("placeholder", th);
          }
        });
    } catch (_) {}
  }

  window.setKrumbyLang = applyLanguage;

  function bindLangButtons() {
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      if (btn.getAttribute("data-lang-bound") === "1") return;
      btn.setAttribute("data-lang-bound", "1");
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        var nextLang = btn.getAttribute("data-lang");
        if (nextLang) applyLanguage(nextLang);
      });
    });
  }

  function injectAdminSwitcherIfNeeded() {
    try {
      var adminHeader = document.querySelector(
        "header:not(.krumby-navbar):not(.krumby-admin-navbar):not(.profile-top-bar):not(.login-top-bar)",
      );
      if (!adminHeader || adminHeader.querySelector(".lang-switcher")) return;

      var switcher = document.createElement("div");
      switcher.className = "lang-switcher";
      switcher.innerHTML =
        '<button type="button" class="lang-btn" data-lang="th">TH</button>' +
        '<button type="button" class="lang-btn" data-lang="en">EN</button>';
      adminHeader.appendChild(switcher);
    } catch (_) {}
  }

  function initNavbarScroll() {
    try {
      var hero = document.querySelector(".hero-fullscreen");
      var navbar = document.querySelector("header.krumby-navbar");
      if (!hero || !navbar) return;

      document.body.classList.add("has-hero");

      var onScroll = function () {
        navbar.classList.toggle("is-scrolled", window.scrollY > 30);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    } catch (_) {}
  }

  function initScrollReveal() {
    try {
      var targets = document.querySelectorAll(".reveal");
      if (!targets.length || typeof IntersectionObserver === "undefined")
        return;

      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14, rootMargin: "0px 0px -40px 0px" },
      );

      targets.forEach(function (el) {
        observer.observe(el);
      });
    } catch (_) {}
  }

  document.addEventListener(
    "click",
    function (e) {
      var target = e.target;
      var btn =
        target && typeof target.closest === "function"
          ? target.closest(".lang-btn")
          : null;
      if (!btn) return;
      e.preventDefault();
      var nextLang = btn.getAttribute("data-lang");
      if (nextLang) applyLanguage(nextLang);
    },
    true,
  );

  function initAll() {
    ensureFavicon();
    prepareAdminMobileUI();
    injectAdminSwitcherIfNeeded();
    bindLangButtons();
    initNavbarScroll();
    applyLanguage(getSavedLang());
    initScrollReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }
})();
