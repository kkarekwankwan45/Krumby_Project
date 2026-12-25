# Krumby — ร้านบราวนี่และเครื่องดื่มโฮมเมด

ระบบร้านเบเกอรีและเครื่องดื่มโฮมเมดออนไลน์สำหรับแสดงรายการเมนู ค้นหาและกรองตามหมวดหมู่ เพิ่มเมนูลงตะกร้า ยืนยันคำสั่งซื้อ สะสมแต้มสมาชิก และจัดการข้อมูลผ่านระบบผู้ดูแล พัฒนาด้วย Node.js, Express, EJS และ MongoDB

## รายละเอียดโครงงาน

**รายวิชา:** Full Stack Development

**ชื่อโครงงาน:** Krumby MongoDB Full Stack

**ชื่อระบบ:** Krumby — ร้านบราวนี่และเครื่องดื่มโฮมเมด

**เว็บไซต์ใช้งานจริง (Live Demo):** https://krumby-project.onrender.com

## สมาชิกกลุ่ม

| รหัสนักศึกษา | ชื่อ - นามสกุล |
| :--- | :--- |
| 6840009831 | นางสาวเจริญขวัญ อินสุวรรณ (`@kkarekwankwan45`) UI/UX, Backend, ระบบ Admin, Database (MongoDB & Sharp) & Deploy บน Render |
| 68400xxxxx | Nichaphon Niamchan (`@Nichaphon1607`) Frontend & Responsive UI, เมนูสินค้า, ทดสอบ REST API & เอกสาร / GitHub |

## ฟังก์ชันหลักของระบบ

### ฝั่งลูกค้า

* แสดงรายการเมนูบราวนี่ กิฟต์เซ็ต ซอฟต์คุกกี้ และเครื่องดื่มโฮมเมดจาก MongoDB
* ค้นหาและกรองเมนูตามหมวดหมู่ (ทั้งหมด, บราวนี่, เซ็ต, คุกกี้, เครื่องดื่ม) พร้อมสลับภาษา TH / EN
* ดูรายละเอียดเมนู ราคา คำอธิบาย สต็อก และรูปภาพผ่านป๊อปอัป
* เพิ่มหรือปรับจำนวนเมนูในตะกร้าแบบ Real-time (AJAX) โดยไม่ต้องรีเฟรชหน้า
* ใช้คูปองส่วนลด (`KRUMBY5`) และใช้แต้มสะสมเป็นส่วนลดก่อนยืนยันคำสั่งซื้อ
* ตรวจสอบสต็อกก่อนยืนยันคำสั่งซื้อ บันทึกคำสั่งซื้อ และตัดสต็อกอัตโนมัติ
* เข้าสู่ระบบสมาชิกผ่าน Google / LINE เพื่อดูประวัติคำสั่งซื้อ ติดตามเลขพัสดุ ยืนยันรับสินค้า และส่งคำขอยกเลิกออเดอร์

### ฝั่งผู้ดูแลระบบ

* เข้าสู่ระบบและออกจากระบบด้วยบัญชี Admin (เข้ารหัสรหัสผ่านด้วย bcryptjs)
* ดูแดชบอร์ดสรุปจำนวนเมนู คำสั่งซื้อทั้งหมด และยอดขายรวม (ไม่นับรวมรายการที่ยกเลิก)
* เพิ่ม แก้ไข ค้นหา และลบข้อมูลเมนู พร้อมแสดงตัวอย่างรูปภาพก่อนบันทึก
* ย่อขนาดและบีบอัดรูปภาพอัตโนมัติด้วย Sharp เป็น `.webp` (ไม่เกิน 800px) แล้วแปลงเป็น Base64 บันทึกลง MongoDB ถาวร
* ดูรายการคำสั่งซื้อทั้งหมด กรองตามสถานะ และอัปเดตสถานะจัดส่งพร้อมหมายเลขพัสดุ
* อนุมัติหรือปฏิเสธคำขอยกเลิกคำสั่งซื้อ และคืนสต็อกเมนูอัตโนมัติเมื่ออนุมัติ
* เข้าถึง REST API สำหรับจัดการเมนู

## เทคโนโลยีที่ใช้

| ส่วนของระบบ | เทคโนโลยี |
| :--- | :--- |
| Runtime | Node.js |
| Web Framework | Express.js |
| Template Engine | EJS |
| Database | MongoDB / MongoDB Atlas |
| ODM | Mongoose |
| Frontend | HTML, CSS, JavaScript (DOM & AJAX), Bootstrap 5 |
| Image Processing | Multer และ Sharp (WebP & Base64) |
| Authentication | express-session และ bcryptjs |
| Environment Config | dotenv |

## โครงสร้างฐานข้อมูล

ระบบใช้ฐานข้อมูล MongoDB และมี Collections หลักดังนี้

### `products`

เก็บข้อมูลเมนูและสต็อกสินค้า

| Field | ประเภท | รายละเอียด |
| :--- | :--- | :--- |
| `name` | String | ชื่อเมนู |
| `category` | String | หมวดหมู่เมนู (บราวนี่, เซ็ต, คุกกี้, เครื่องดื่ม) |
| `price` | Number | ราคาต่อชิ้น |
| `stock` | Number | จำนวนคงเหลือ |
| `description` | String | รายละเอียดเมนู |
| `imageUrl` | String | URL รูปภาพ หรือรหัส Base64 WebP |

### `orders`

เก็บข้อมูลคำสั่งซื้อ ลูกค้า และรายการเมนูที่สั่ง

| Field | ประเภท | รายละเอียด |
| :--- | :--- | :--- |
| `customerName` | String | ชื่อลูกค้า |
| `phone` | String | เบอร์โทรศัพท์ |
| `address` | String | ที่อยู่จัดส่ง |
| `items` | Array | รายการเมนู รายละเอียดและจำนวน |
| `total` | Number | ยอดรวม |
| `status` | String | สถานะคำสั่งซื้อ |
| `courier` | String | ชื่อบริษัทขนส่ง |
| `trackingNumber` | String | หมายเลขพัสดุ |

### `users`

เก็บบัญชีผู้ดูแลระบบและสมาชิก

| Field | ประเภท | รายละเอียด |
| :--- | :--- | :--- |
| `name` | String | ชื่อผู้ใช้งาน |
| `email` | String | อีเมลสำหรับเข้าสู่ระบบ |
| `passwordHash` | String | รหัสผ่านที่เข้ารหัสด้วย bcryptjs |
| `role` | String | สิทธิ์ผู้ใช้งาน (`admin` หรือ `customer`) |
| `points` | Number | แต้มสะสมของสมาชิก |

## โครงสร้างโฟลเดอร์

```text
Krumby_Project/
├── app.js                  # จุดเริ่มต้นและตั้งค่า Express Server
├── seed.js                 # สร้างบัญชี Admin และข้อมูลเมนูเริ่มต้น
├── routes/
│   ├── shop.js             # หน้าร้าน ระบบตะกร้า และโปรไฟล์สมาชิก
│   ├── admin.js            # ระบบจัดการสินค้า รูปภาพ และคำสั่งซื้อ
│   └── apiProducts.js      # REST API สำหรับเมนู
├── models/
│   ├── Product.js
│   ├── Order.js
│   └── User.js
├── public/
│   ├── css/
│   ├── js/
│   └── images/
└── views/
    ├── shop/
    ├── admin/
    └── partials/
```

## ความต้องการของระบบ

* Node.js เวอร์ชัน 18 หรือใหม่กว่า (แนะนำเวอร์ชัน 20+)
* npm
* MongoDB ที่เปิดใช้งานในเครื่อง หรือ MongoDB Atlas

## การติดตั้งและใช้งาน

### 1. ติดตั้ง Dependencies

```bash
npm install
```

### 2. กำหนดค่าตัวแปรสภาพแวดล้อม

สร้างไฟล์ `.env` ที่โฟลเดอร์หลักของโปรเจกต์ แล้วกำหนดค่าต่อไปนี้

```env
MONGODB_URI=mongodb://127.0.0.1:27017/krumby
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=change-this-password
SESSION_SECRET=replace-with-a-long-random-secret
PORT=3000
BASE_URL=http://localhost:3000
```

สำหรับ MongoDB Atlas ให้ใส่ Connection String ที่ได้รับจาก MongoDB Atlas ใน `MONGODB_URI`

> ไม่ควรส่งไฟล์ `.env` และข้อมูลรหัสผ่านขึ้น GitHub

### 3. สร้างบัญชีผู้ดูแลระบบ

```bash
npm run seed
```

คำสั่งนี้จะสร้างหรืออัปเดตบัญชี Admin จากค่า `ADMIN_EMAIL` และ `ADMIN_PASSWORD`

### 4. เปิดใช้งานเซิร์ฟเวอร์

```bash
npm start
```

เปิดใช้งานได้ที่:

* หน้าร้าน: `http://localhost:3000`
* หน้าเข้าสู่ระบบผู้ดูแล: `http://localhost:3000/admin/login`
* จัดการสินค้า: `http://localhost:3000/admin`
* เว็บไซต์ออนไลน์ (Render): `https://krumby-project.onrender.com`

## REST API จัดการสินค้า

API สำหรับแก้ไขข้อมูลต้องเข้าสู่ระบบผู้ดูแลระบบผ่าน session เดียวกับหน้าเว็บ (เส้นทาง `GET` เปิดให้เรียกดูข้อมูลเมนูได้ทั่วไป)

| Method | Endpoint | รายละเอียด |
| :--- | :--- | :--- |
| `GET` | `/api/products` | อ่านเมนูทั้งหมด รองรับ `?q=คำค้น` และกรองหมวดหมู่ |
| `GET` | `/api/products/:id` | อ่านเมนูตาม MongoDB ID |
| `POST` | `/api/products` | เพิ่มเมนู |
| `PUT` | `/api/products/:id` | แก้ไขเมนู |
| `DELETE` | `/api/products/:id` | ลบเมนู |

เมนูในคำขอ `POST` และ `PUT` ใช้รูปแบบ JSON ดังนี้

```json
{
  "name": "Brownie Brittle (Cacao Nibs)",
  "category": "บราวนี่",
  "price": 185,
  "stock": 20,
  "description": "บราวนี่กรอบสูตรเข้มข้น ท็อปปิ้งด้วยคาเคานิบส์ กรุบกรอบหวานน้อย",
  "imageUrl": "[https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=500](https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=500)"
}
```

* `name`, `price`, และ `stock` เป็นข้อมูลที่จำเป็น
* `category` หากไม่ได้ระบุจะใช้ค่า `ทั่วไป`
* `description` หากไม่ได้ระบุจะใช้ข้อความว่าง
* `imageUrl` หากไม่ได้ระบุจะใช้รูปตัวอย่างเริ่มต้น หรือรองรับรหัส Base64 Data URL
* `POST` สำเร็จจะตอบสถานะ `201`
* ข้อมูลไม่ถูกต้องจะตอบสถานะ `400`
* ไม่พบเมนูหรือ MongoDB ID ไม่ถูกต้องจะตอบสถานะ `404`
* ไม่ได้เข้าสู่ระบบ Admin จะตอบสถานะ `401`
