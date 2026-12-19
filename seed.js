require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const Product = require("./models/Product");

(async () => {
  if (
    !process.env.MONGODB_URI ||
    !process.env.ADMIN_EMAIL ||
    !process.env.ADMIN_PASSWORD
  ) {
    throw new Error(
      "ตั้งค่า MONGODB_URI, ADMIN_EMAIL และ ADMIN_PASSWORD ใน .env ก่อน",
    );
  }

  await mongoose.connect(process.env.MONGODB_URI);

  const adminEmail = process.env.ADMIN_EMAIL.toLowerCase().trim();
  const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD, 12);

  await User.updateOne(
    { email: adminEmail },
    { $set: { email: adminEmail, passwordHash, role: "admin" } },
    { upsert: true },
  );

  if ((await Product.countDocuments()) === 0) {
    await Product.insertMany([
      {
        name: "Brownie Brittle (Original)",
        description:
          "บราวนี่กรอบอบบาง โรยอัลมอนด์สไลซ์แน่นๆ หอมดาร์กช็อกโกแลตแท้",
        category: "บราวนี่",
        price: 215,
        stock: 25,
        imageUrl:
          "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500",
      },
      {
        name: "Brownie Brittle (Cacao Nibs)",
        description:
          "บราวนี่กรอบสูตรเข้มข้น ท็อปปิ้งด้วยคาเคานิบส์ กรุบกรอบหวานน้อย",
        category: "บราวนี่",
        price: 185,
        stock: 20,
        imageUrl:
          "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=500",
      },
      {
        name: "Krumby Gift Set 1",
        description:
          "เซ็ตของขวัญบราวนี่กรอบ 2 กระปุก พร้อมกล่องหูหิ้วดีไซน์มินิมอล",
        category: "เซ็ต",
        price: 359,
        stock: 10,
        imageUrl:
          "https://images.unsplash.com/photo-1515037893149-de7f840978e2?w=500",
      },
      {
        name: "S’more Soft Cookie",
        description: "ซอฟต์คุกกี้ช็อกโกแลตชิพสอดไส้มาร์ชเมลโลว์ย่างนุ่มหนึบ",
        category: "คุกกี้",
        price: 95,
        stock: 30,
        imageUrl:
          "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500",
      },
    ]);
  }

  console.log("Seed complete");
  await mongoose.disconnect();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
