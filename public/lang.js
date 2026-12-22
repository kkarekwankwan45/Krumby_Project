(function () {
  const dict = {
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

  const globalPairs = [
    [
      "ยังไม่มีประวัติการสั่งซื้อในรอบนี้ (หากเคยสั่งซื้อไว้ สามารถกรอกเบอร์โทรด้านบนเพื่อค้นหาได้)",
      "No order history found yet (if you ordered before, enter your phone number above to search)",
    ],
    [
      "เชื่อมต่อด้วย LINE หรือ Google เพื่อสะสมแต้ม",
      "Connect with LINE or Google to earn points",
    ],
    [
      "บันทึกที่อยู่ และติดตามสถานะจัดส่งขนมของคุณ",
      "save your address, and track your deliveries",
    ],
    [
      "เข้าสู่ระบบเพื่อจัดการเมนูบราวนี่และคำสั่งซื้อ",
      "Sign in to manage brownies and orders",
    ],
    [
      "แก้ไขข้อมูลสมาชิกและที่อยู่จัดส่งเริ่มต้น",
      "Edit Member Info & Default Shipping Address",
    ],
    [
      "แชร์ลิงก์ร้านให้เพื่อนสั่งขนมโฮมเมดอบสดใหม่ไปด้วยกัน",
      "Share our shop link with friends to enjoy freshly baked brownies together",
    ],
    ["ชวนเพื่อนมาอร่อยกับบราวนี่ Krumby", "Invite Friends to Enjoy Krumby"],
    [
      "บราวนี่และเบเกอรี่โฮมเมด อบสดใหม่ทุกวัน",
      "Homemade brownies & bakery, freshly baked daily",
    ],
    ["ยอดสั่งซื้อครบสิทธิ์ส่งฟรีแล้ว!", "Qualified for free shipping!"],
    ["เข้าสู่ระบบเพื่อดูบัญชีของคุณ", "Sign in to view your account"],
    ["จัดการคำสั่งซื้อและสถานะขนส่ง", "Orders & Shipping Management"],
    ["ยอดขายรวม (ไม่รวมยกเลิก)", "Total Revenue (Excl. Cancelled)"],
    [
      "ยังไม่มีประวัติคำสั่งซื้อในบัญชีนี้",
      "No order history on this account yet",
    ],
    ["สิทธิ์สมาชิก ลด 5% ประจำเดือน", "Monthly Member 5% Discount"],
    ["ดำเนินการต่อด้วย Google", "Continue with Google"],
    ["เข้าสู่ระบบด้วย LINE", "Sign in with LINE"],
    ["เลือกซื้อขนมสะสมแต้ม →", "Shop & Earn Points →"],
    ["ทุกยอดซื้อ ฿100 = 1 แต้ม", "Every ฿100 spent = 1 point"],
    ["จัดการร้านค้า (Admin)", "Store Management (Admin)"],
    ["ประวัติการสั่งซื้อของคุณ", "Your Order History"],
    ["ยังไม่มีขนมในตะกร้า", "Your cart is currently empty"],
    ["ส่งฟรีเมื่อซื้อครบ ฿2,000", "Free shipping over ฿2,000"],
    ["← เลือกดูเมนูขนมเพิ่ม", "← Continue Shopping"],
    ["URL รูปภาพ (ไม่บังคับ)", "Image URL (Optional)"],
    ["จำนวนคงเหลือ (ชิ้น)", "Stock (pcs)"],
    ["ตัวอย่างรูปภาพสินค้า", "Product Image Preview"],
    ["บริษัทขนส่ง / ไรเดอร์", "Courier / Rider"],
    ["เลขพัสดุ (Tracking No.)", "Tracking No."],
    ["เข้าสู่ระบบเพื่อสะสม", "Sign in to earn"],
    ["ไปเลือกขนม Krumby", "Explore Krumby Menu"],
    ["เบอร์โทรศัพท์จัดส่ง", "Delivery Phone Number"],
    ["← กลับหน้าจัดการเมนู", "← Back to Menu"],
    ["กลับหน้าจัดการเมนู", "Back to Menu"],
    ["ประวัติการสั่งซื้อ", "Order History"],
    ["ที่อยู่จัดส่งประจำ", "Default Shipping Address"],
    ["สถานะการจัดส่ง", "Delivery Status"],
    ["แต้มสะสมของคุณ", "Your Points"],
    ["เลือกดูเมนูขนม", "Browse Menu"],
    ["รายการเมนูในร้าน", "Menu Items"],
    ["คำสั่งซื้อทั้งหมด", "Total Orders"],
    ["+ เพิ่มเมนูใหม่", "+ Add New Item"],
    ["-- เลือกขนส่ง --", "-- Select Courier --"],
    ["กำลังเตรียมขนม", "Preparing"],
    ["กำลังแพ็กขนม", "Preparing"],
    ["ยอดรวมทั้งหมด", "Subtotal"],
    ["ยอดรวมสุทธิ:", "Net Total:"],
    ["ยอดรวมสุทธิ", "Net Total"],
    ["คัดลอกเลขพัสดุ", "Copy Tracking"],
    ["รายการสั่งซื้อ", "Orders"],
    ["ตะกร้าสินค้า", "Shopping Cart"],
    ["ยืนยันสั่งซื้อ", "Confirm Order"],
    ["คูปองของฉัน", "My Coupons"],
    ["รหัสไปรษณีย์", "Postal Code"],
    ["ข้อมูลพัสดุ:", "Tracking:"],
    ["บันทึกข้อมูล", "Save Changes"],
    ["บันทึกสถานะ", "Save Status"],
    ["แก้ไขสินค้า", "Edit Product"],
    ["เพิ่มสินค้าใหม่", "Add New Product"],
    ["เพิ่มสินค้า", "Add Product"],
    ["ราคา (บาท)", "Price (THB)"],
    ["รอดำเนินการ", "Pending"],
    ["ออกจากระบบ", "Sign Out"],
    ["เข้าสู่ระบบ →", "Sign In →"],
    ["เมนูทั้งหมด", "Total Menu Items"],
    ["ดูโปรไฟล์ →", "View Profile →"],
    ["ที่อยู่จัดส่ง:", "Address:"],
    ["คัดลอกลิงก์", "Copy Link"],
    ["รายละเอียด", "Description"],
    ["ชื่อที่แสดง", "Display Name"],
    ["ชื่อผู้ซื้อ", "Customer Name"],
    ["ยอดสุทธิ", "Net Total"],
    ["คำสั่งซื้อ", "Order"],
    ["จัดส่งแล้ว", "Shipped"],
    ["ชวนเพื่อน", "Invite Friends"],
    ["พร้อมใช้", "Available"],
    ["สั่งเมื่อ:", "Ordered:"],
    ["ผู้รับ:", "Recipient:"],
    ["ลูกค้า:", "Customer:"],
    ["โทร:", "Tel:"],
    ["ออเดอร์", "Order"],
    ["ทั้งหมด", "All"],
    ["รายการ", "Items"],
    ["หน้าร้าน", "Shop"],
    ["ประเภท", "Category"],
    ["หมวดหมู่", "Category"],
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
    ["ลบ", "Delete"],
  ];

  const placeholderPairs = [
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

  const originalTextMap = new WeakMap();

  function translateText(text, lang) {
    if (lang === "th") return text;
    let updated = text;
    for (const [th, en] of globalPairs) {
      if (updated.includes(th)) {
        updated = updated.replaceAll(th, en);
      }
    }
    return updated;
  }

  function prepareAdminMobileUI() {
    if (window.location.pathname.startsWith("/admin")) {
      document.body.classList.add("is-admin-page");
    }

    document.querySelectorAll("table").forEach((table) => {
      const thNodes = table.querySelectorAll("thead th").length
        ? table.querySelectorAll("thead th")
        : table.querySelectorAll("tr:first-child th");
      const headers = Array.from(thNodes).map((th) => th.textContent.trim());

      const firstTdHasImg = Boolean(
        table.querySelector("tbody td:first-child img"),
      );
      if (
        firstTdHasImg ||
        (headers[0] &&
          (headers[0].includes("รูป") ||
            headers[0].toLowerCase().includes("image")))
      ) {
        table.classList.add("is-product-table");
      }

      if (!headers.length) return;
      table.querySelectorAll("tbody tr").forEach((row) => {
        row.querySelectorAll("td").forEach((td, idx) => {
          const label = headers[idx] || "";
          if (!td.hasAttribute("data-label-th")) {
            td.setAttribute("data-label-th", label);
          }
          td.setAttribute("data-label", label);
        });
      });
    });
  }

  function applyLanguage(lang) {
    localStorage.setItem("krumby_lang", lang);
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] && dict[key][lang]) {
        el.textContent = dict[key][lang];
      }
    });

    document.querySelectorAll("td[data-label-th]").forEach((td) => {
      const baseLabel = td.getAttribute("data-label-th") || "";
      td.setAttribute("data-label", translateText(baseLabel, lang));
    });

    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
    );
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (
        !parent ||
        parent.tagName === "SCRIPT" ||
        parent.tagName === "STYLE" ||
        parent.hasAttribute("data-i18n")
      ) {
        continue;
      }
      if (!originalTextMap.has(node)) {
        originalTextMap.set(node, node.nodeValue);
      }
      const baseText = originalTextMap.get(node);
      if (!baseText || !baseText.trim()) continue;
      node.nodeValue = translateText(baseText, lang);
    }

    document
      .querySelectorAll("input[placeholder], textarea[placeholder]")
      .forEach((el) => {
        const ph = el.getAttribute("placeholder") || "";
        for (const [th, en] of placeholderPairs) {
          if (lang === "en" && ph === th) el.setAttribute("placeholder", en);
          else if (lang === "th" && ph === en)
            el.setAttribute("placeholder", th);
        }
      });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });
  }

  function injectAdminSwitcherIfNeeded() {
    const adminHeader = document.querySelector(
      "header:not(.krumby-navbar):not(.krumby-admin-navbar):not(.profile-top-bar):not(.login-top-bar)",
    );
    if (!adminHeader || adminHeader.querySelector(".lang-switcher")) return;

    const switcher = document.createElement("div");
    switcher.className = "lang-switcher";
    switcher.innerHTML = `
      <button type="button" class="lang-btn" data-lang="th">TH</button>
      <button type="button" class="lang-btn" data-lang="en">EN</button>
    `;
    adminHeader.appendChild(switcher);
  }

  function initNavbarScroll() {
    const hero = document.querySelector(".hero-fullscreen");
    const navbar = document.querySelector("header.krumby-navbar");
    if (!hero || !navbar) return;

    document.body.classList.add("has-hero");

    const onScroll = () => {
      navbar.classList.toggle("is-scrolled", window.scrollY > 30);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initScrollReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" },
    );

    targets.forEach((el) => observer.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    prepareAdminMobileUI();
    injectAdminSwitcherIfNeeded();
    initNavbarScroll();
    const saved = localStorage.getItem("krumby_lang") || "th";
    applyLanguage(saved);

    document.body.addEventListener("click", (e) => {
      const btn = e.target.closest(".lang-btn");
      if (!btn) return;
      applyLanguage(btn.dataset.lang);
    });

    initScrollReveal();
  });
})();
