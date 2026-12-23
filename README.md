# Krumby — Homemade Brownie & Bakery E-Commerce

เว็บแอปพลิเคชันร้านค้าออนไลน์สำหรับสั่งซื้อบราวนี่ คุกกี้ และเครื่องดื่มโฮมเมด **Krumby** พัฒนาด้วย Node.js, Express, MongoDB และ Bootstrap รองรับการใช้งานทั้งบนคอมพิวเตอร์และมือถือ พร้อมระบบจัดการหลังร้าน (Admin Backoffice) และ REST API ครบทั้ง CRUD

- **Live Demo (Render):** https://krumby-project.onrender.com

---

## เทคโนโลยีที่ใช้ (Tech Stack)

- **Frontend:** HTML5, CSS3, Bootstrap 5, EJS Templates, JavaScript (DOM Manipulation & AJAX Fetch)
- **Backend:** Node.js, Express.js, Express Session, Multer (อัปโหลดรูปภาพ), bcryptjs
- **Database:** MongoDB & Mongoose ODM
- **Deployment & Version Control:** Render, Git & GitHub

---

## ฟีเจอร์หลักของระบบ (Features)

- **หน้าร้าน (Shopfront):** แสดงเมนูสินค้าแยกตามหมวดหมู่ (บราวนี่, เซ็ต, คุกกี้, เครื่องดื่ม) พร้อมป๊อปอัปดูรายละเอียดสินค้า และเพิ่มลงตะกร้าแบบไม่ต้องรีเฟรชหน้า
- **ระบบตะกร้าและการสั่งซื้อ:** ปรับเพิ่ม-ลดจำนวนสินค้า ใช้คูปองส่วนลด (`KRUMBY5`) และใช้แต้มสะสมเป็นส่วนลดได้
- **ระบบสมาชิก (Member Profile):** เข้าสู่ระบบด้วย Google / LINE OAuth ดูประวัติการสั่งซื้อ สถานะพัสดุ แต้มสะสม และส่งคำขอยกเลิก/ยืนยันรับสินค้า
- **ระบบหลังร้าน (Admin Backoffice):** จัดการเมนูสินค้า (เพิ่ม/แก้ไข/ลบ พร้อมอัปโหลดรูปภาพ) ดูสรุปยอดขาย และอัปเดตสถานะคำสั่งซื้อ
- **REST API:** รองรับการทำงาน CRUD (`GET`, `POST`, `PUT`, `DELETE`) เชื่อมต่อฐานข้อมูล MongoDB จริง

---

## วิธีติดตั้งและรันโปรเจกต์ (Installation & Setup)

### 1. โคลนโปรเจกต์จาก GitHub
```bash
git clone <URL_REPOSITORY_ของคุณ>
cd <ชื่อโฟลเดอร์โปรเจกต์>
