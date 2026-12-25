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
| 6840009831| นางสาวเจริญขวัญ อินทร์สุวรรณ (`@kkarekwankwan45`) UI/UX, Backend, ระบบ Admin, Database (MongoDB & Sharp) & Deploy บน Render |
| 6840060594 | นางสาวณิชาพร   เนียมจันทร์ (`@Nichaphon1607`) Frontend Shopfront, จัดเตรียมข้อมูลเมนูสินค้า, ทดสอบ REST API & เอกสาร / GitHub |

## ฟังก์ชันหลักของระบบ

### ฝั่งลูกค้า

* แสดงรายการเมนูบราวนี่ กิฟต์เซ็ต ซอฟต์คุกกี้ และเครื่องดื่มโฮมเมดจาก MongoDB
* กรองเมนูตามหมวดหมู่ (ทั้งหมด, บราวนี่, เซ็ต, คุกกี้, เครื่องดื่ม) และสลับภาษา TH / EN
* ดูรายละเอียดเมนู ราคา คำอธิบาย จำนวนสต็อก และรูปภาพสินค้าผ่านป๊อปอัป
* เพิ่มหรือปรับจำนวนเมนูในตะกร้าแบบ Real-time (AJAX) โดยไม่ต้องรีเฟรชหน้า
* ใช้คูปองส่วนลด (`KRUMBY5`) และใช้แต้มสะสมเป็นส่วนลดก่อนยืนยันคำสั่งซื้อ
* ตรวจสอบสต็อกก่อนยืนยันคำสั่งซื้อ ตัดสต็อกอัตโนมัติ และคำนวณแต้มสะสมสมาชิก
* เข้าสู่ระบบสมาชิกผ่าน Google / LINE เพื่อดูประวัติคำสั่งซื้อ ติดตามเลขพัสดุ ยืนยันรับสินค้า และส่งคำขอยกเลิกออเดอร์

### ฝั่งผู้ดูแลระบบ

* เข้าสู่ระบบและออกจากระบบด้วยบัญชี Admin (เข้ารหัสรหัสผ่านด้วย bcryptjs)
* ดูแดชบอร์ดสรุปจำนวนเมนูทั้งหมด จำนวนคำสั่งซื้อ และยอดขายรวม (ไม่นับรวมออเดอร์ยกเลิก)
* เพิ่ม แก้ไข และลบข้อมูลเมนูสินค้า พร้อมแสดงตัวอย่างรูปภาพก่อนบันทึกทันที
* ย่อขนาดและบีบอัดรูปภาพอัตโนมัติด้วย `sharp` เป็น `.webp` (ไม่เกิน 800px) แล้วแปลงเป็น Base64 บันทึกลง MongoDB ถาวร (รูปไม่หายเมื่อเซิร์ฟเวอร์ Render รีสตาร์ต)
* ดูรายการคำสั่งซื้อทั้งหมด กรองตามสถานะ และอัปเดตสถานะจัดส่งพร้อมเลขพัสดุ
* อนุมัติหรือปฏิเสธคำขอยกเลิกคำสั่งซื้อ พร้อมคืนสต็อกสินค้ากลับเข้าคลังอัตโนมัติเมื่ออนุมัติ
* เข้าถึง REST API สำหรับจัดการข้อมูลเมนูสินค้า

## เทคโนโลยีที่ใช้

| ส่วนของระบบ | เทคโนโลยี |
| :--- | :--- |
| Runtime | Node.js (`>= 20.0.0`) |
| Web Framework | Express.js |
| Template Engine | EJS |
| Database | MongoDB / MongoDB Atlas |
| ODM | Mongoose |
| Frontend | HTML5, CSS3, JavaScript (DOM & AJAX Fetch), Bootstrap 5 |
| Image Processing | Multer (`memoryStorage`) และ Sharp (WebP & Base64) |
| Authentication | `express-session` และ `bcryptjs` |
| Environment Config | `dotenv` |
| Deployment | Render และ GitHub |

## โครงสร้างฐานข้อมูล

ระบบใช้ฐานข้อมูล MongoDB และมี Collections หลักดังนี้

### `products`

เก็บข้อมูลเมนูและสต็อกสินค้า

| Field | ประเภท | รายละเอียด |
| :--- | :--- | :--- |
| `name` | String | ชื่อเมนูสินค้า |
| `category` | String | หมวดหมู่เมนู (บราวนี่, เซ็ต, คุกกี้, เครื่องดื่ม, ทั่วไป) |
| `price` | Number | ราคาต่อชิ้น (บาท) |
| `stock` | Number | จำนวนคงเหลือในคลัง |
| `description` | String | รายละเอียดรสชาติและคำแนะนำสินค้า |
| `imageUrl` | String | URL รูปภาพ หรือรหัส Base64 WebP ที่บีบอัดแล้ว |

### `orders`

เก็บข้อมูลคำสั่งซื้อ ข้อมูลลูกค้า และรายการเมนูที่สั่ง

| Field | ประเภท | รายละเอียด |
| :--- | :--- | :--- |
| `customerName` | String | ชื่อลูกค้าผู้สั่งซื้อ |
| `phone` | String | เบอร์โทรศัพท์ติดต่อ |
| `address` | String | ที่อยู่จัดส่งสินค้า |
| `items` | Array | รายการเมนู ราคา และจำนวนที่สั่งซื้อ |
| `total` | Number | ยอดรวมสุทธิ (บาท) |
| `status` | String | สถานะคำสั่งซื้อ (`pending`, `preparing`, `shipped`, `cancel_requested`, `completed`, `cancelled`) |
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

## ความต้องการของระบบ
**Node.js** เวอร์ชัน 18 หรือใหม่กว่า (แนะนำเวอร์ชัน 20+)
**npm**
**MongoDB** ที่เปิดใช้งานในเครื่อง หรือ MongoDB Atlas

## การติดตั้งและใช้งาน

## โครงสร้างโฟลเดอร์
**1. ติดตั้ง Dependencies**
   npm install
**2. กำหนดค่าตัวแปรสภาพแวดล้อม**
Code snippet
MONGODB_URI=mongodb://127.0.0.1:27017/krumby
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=change-this-password
SESSION_SECRET=replace-with-a-long-random-secret
PORT=3000
BASE_URL=http://localhost:3000
สำหรับ MongoDB Atlas ให้ใส่ Connection String ที่ได้รับจาก MongoDB Atlas ใน MONGODB_URI
ไม่ควรส่งไฟล์ .env และข้อมูลรหัสผ่านขึ้น GitHub
**3. สร้างบัญชีผู้ดูแลระบบ**
npm run seed
คำสั่งนี้จะสร้างหรืออัปเดตบัญชี Admin จากค่า ADMIN_EMAIL และ ADMIN_PASSWORD
**4. เปิดใช้งานเซิร์ฟเวอร์**
npm start
เปิดใช้งานได้ที่:

หน้าร้าน: http://localhost:3000

หน้าเข้าสู่ระบบผู้ดูแล: http://localhost:3000/admin/login

จัดการสินค้า: http://localhost:3000/admin

## REST API จัดการสินค้า 
API สำหรับแก้ไขข้อมูลต้องเข้าสู่ระบบผู้ดูแลระบบผ่าน session เดียวกับหน้าเว็บ (เส้นทาง GET เปิดให้เรียกดูข้อมูลเมนูได้ทั่วไป)

| Method | Endpoint | รายละเอียด |
| :--- | :--- | :--- |
| GET/ | api/ | products | อ่านเมนูทั้งหมด รองรับ ?q=คำค้น และกรองหมวดหมู่ |
| GET/ | api/ | products/:id | อ่านเมนูตาม MongoDB ID |
| POST/ | api/ | products | เพิ่มเมนู |
| PUT/ | api/ | products/:id | แก้ไขเมนู |
| DELETE/ | api/ | products/:id,|ลบเมนู |

เมนูในคำขอ POST และ PUT ใช้รูปแบบ JSON ดังนี้

{
  "name": "Brownie Brittle (Cacao Nibs)",
  "category": "บราวนี่",
  "price": 185,
  "stock": 20,
  "description": "บราวนี่กรอบสูตรเข้มข้น ท็อปปิ้งด้วยคาเคานิบส์ กรุบกรอบหวานน้อย",
  "imageUrl": "[https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=500](https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=500)"
}

name, price, และ stock เป็นข้อมูลที่จำเป็น

category หากไม่ได้ระบุจะใช้ค่า ทั่วไป

description หากไม่ได้ระบุจะใช้ข้อความว่าง

imageUrl หากไม่ได้ระบุจะใช้รูปตัวอย่างเริ่มต้น หรือรองรับรหัส Base64 Data URL

POST สำเร็จจะตอบสถานะ 201

ข้อมูลไม่ถูกต้องจะตอบสถานะ 400

ไม่พบเมนูหรือ MongoDB ID ไม่ถูกต้องจะตอบสถานะ 404

ไม่ได้เข้าสู่ระบบ Admin จะตอบสถานะ 401


เว็บไซต์ออนไลน์ (Render): https://krumby-project.onrender.com
```text
Krumby_Project/
├── app.js                  # จุดเริ่มต้นและตั้งค่า Express Server
├── seed.js                 # สร้างบัญชี Admin และข้อมูลเมนูเริ่มต้น
├── package.json            # รายการ Dependencies และ Scripts
├── routes/
│   ├── shop.js             # หน้าร้าน ระบบตะกร้า และโปรไฟล์สมาชิก
│   ├── admin.js            # ระบบจัดการสินค้า รูปภาพ และคำสั่งซื้อ
│   └── apiProducts.js      # REST API สำหรับจัดการเมนูสินค้า
├── models/
│   ├── Product.js          # Schema และ Model ของสินค้า
│   ├── Order.js            # Schema และ Model ของคำสั่งซื้อ
│   └── User.js             # Schema และ Model ของผู้ใช้งานและแอดมิน
├── public/
│   ├── css/                # ไฟล์สไตล์ชีตตกแต่งหน้าร้านและหลังร้าน
│   ├── js/                 # สคริปต์จัดการตะกร้า AJAX และพรีวิวฟอร์ม
│   └── images/             # รูปภาพประกอบเว็บไซต์
└── views/
    ├── shop/               # หน้าแสดงผลฝั่งลูกค้า (หน้าแรก, ตะกร้า, โปรไฟล์)
    ├── admin/              # หน้าแสดงผลฝั่งผู้ดูแลระบบ (แดชบอร์ด, ฟอร์ม, ออเดอร์)
    └── partials/           # ส่วนประกอบร่วม (Header, Footer, Navbar)
