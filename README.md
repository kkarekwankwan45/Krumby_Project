# Krumby — Homemade Brownie & Bakery E-Commerce

เว็บแอปพลิเคชันร้านค้าออนไลน์สำหรับสั่งซื้อบราวนี่ คุกกี้ และเครื่องดื่มโฮมเมด **Krumby** พัฒนาด้วย Node.js, Express, MongoDB และ Bootstrap รองรับการใช้งานทั้งบนคอมพิวเตอร์และมือถือ พร้อมระบบจัดการหลังร้าน (Admin Backoffice) ระบบบีบอัดและจัดเก็บรูปภาพลงฐานข้อมูลถาวร และ REST API ครบทั้ง CRUD

- **Live Demo (Render):** https://krumby-project.onrender.com

---

## เทคโนโลยีที่ใช้ (Tech Stack)

- **Frontend:** HTML5, CSS3, Bootstrap 5, EJS Templates, JavaScript (DOM Manipulation & AJAX Fetch)
- **Backend:** Node.js (`>= 20.0.0`), Express.js, Express Session, Multer, Sharp (บีบอัดและปรับขนาดรูปภาพเป็น WebP อัตโนมัติ), bcryptjs
- **Database:** MongoDB & Mongoose ODM (จัดเก็บข้อมูลสินค้า ออเดอร์ สมาชิก และรูปภาพสินค้าแบบ Base64 ถาวร)
- **Deployment & Version Control:** Render, Git & GitHub

---

## ฟีเจอร์หลักของระบบ (Features)

- **หน้าร้าน (Shopfront):** แสดงเมนูสินค้าแยกตามหมวดหมู่ (บราวนี่, เซ็ต, คุกกี้, เครื่องดื่ม) พร้อมป๊อปอัปดูรายละเอียดสินค้า และเพิ่มลงตะกร้าแบบไม่ต้องรีเฟรชหน้า
- **ระบบตะกร้าและการสั่งซื้อ:** ปรับเพิ่ม-ลดจำนวนสินค้า ใช้คูปองส่วนลด (`KRUMBY5`) และใช้แต้มสะสมเป็นส่วนลดได้
- **ระบบสมาชิก (Member Profile):** เข้าสู่ระบบด้วย Google / LINE OAuth ดูประวัติการสั่งซื้อ สถานะพัสดุ แต้มสะสม และส่งคำขอยกเลิก/ยืนยันรับสินค้า
- **ระบบหลังร้าน (Admin Backoffice):** จัดการเมนูสินค้า (เพิ่ม/แก้ไข/ลบ) ดูสรุปยอดขาย และอัปเดตสถานะคำสั่งซื้อ
- **การจัดการรูปภาพถาวร (Image Optimization & Storage):** ย่อขนาดและบีบอัดรูปภาพอัตโนมัติด้วย `sharp` เป็นไฟล์ `.webp` ก่อนแปลงเป็น Base64 บันทึกลง MongoDB โดยตรง ทำให้โหลดหน้าเว็บเร็วและรูปภาพไม่สูญหายเมื่อเซิร์ฟเวอร์ Render รีสตาร์ต
- **REST API:** รองรับการทำงาน CRUD (`GET`, `POST`, `PUT`, `DELETE`) เชื่อมต่อฐานข้อมูล MongoDB จริง

---

## วิธีติดตั้งและรันโปรเจกต์ (Installation & Setup)

### 1. โคลนโปรเจกต์จาก GitHub
```bash
git clone [https://github.com/kkarekwankwan45/Krumby_Project.git](https://github.com/kkarekwankwan45/Krumby_Project.git)
cd Krumby_Project
