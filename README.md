# Project แต่ง — ระบบจัดการร้านอาหาร

เว็บแอปพลิเคชันจัดการร้านอาหาร (Light Mode) แบ่งเป็น 2 ส่วน:

- **หน้าบ้าน (ลูกค้า)** — `/` ดูเมนู เพิ่มลงตะกร้า สั่งอาหารออนไลน์ และติดตามสถานะออเดอร์ที่ `/order/[id]`
- **หลังบ้าน (พนักงาน)** — `/staff/login` เข้าสู่ระบบ แล้วจัดการออเดอร์ที่ `/staff/dashboard` (เปลี่ยนสถานะ, ออกใบเสร็จ) และจัดการเมนู/ราคาที่ `/staff/menu`

สร้างด้วย **Next.js (App Router) + Tailwind CSS + Prisma**.

## โครงสร้างหลัก

```
app/
  page.js                  หน้าเมนูลูกค้า
  order/[id]/page.js       ติดตามสถานะออเดอร์ (poll ทุก 5 วิ)
  staff/login/page.js      หน้าเข้าสู่ระบบพนักงาน
  staff/dashboard/page.js  จัดการออเดอร์ + ใบเสร็จ
  staff/menu/page.js       จัดการเมนู/ราคา (CRUD)
  api/menu/...             REST API เมนูอาหาร
  api/orders/...           REST API ออเดอร์
  api/auth/...             login / logout (JWT ใน httpOnly cookie)
prisma/schema.prisma       โครงสร้างฐานข้อมูล (Staff, MenuItem, Order, OrderItem)
middleware.js              กันหน้า /staff/* ต้อง login ก่อน
```

## เริ่มต้นใช้งาน (local)

ต้องมี Node.js 18+ ติดตั้งไว้แล้ว

```bash
npm install
cp .env.example .env          # ใช้ SQLite ในเครื่องได้เลย ไม่ต้องตั้งค่าเพิ่ม
npx prisma migrate dev --name init
npm run seed                  # สร้างบัญชีพนักงานทดสอบ + เมนูตัวอย่าง
npm run dev
```

เปิด http://localhost:3000

**บัญชีพนักงานทดสอบ:** username `admin` / password `admin1234`
(แก้ไข/เพิ่มบัญชีพนักงานเพิ่มเติมได้ผ่าน Prisma Studio: `npx prisma studio`)

## เก็บโค้ดขึ้น GitHub

```bash
git init
git add .
git commit -m "Initial commit: Project แต่ง"
git branch -M main
git remote add origin <URL ของ repo บน GitHub>
git push -u origin main
```

## Deploy ขึ้น Vercel

SQLite เป็นไฟล์เดี่ยวในเครื่อง ใช้ได้เฉพาะตอน dev เท่านั้น — บน Vercel (serverless)
ไฟล์จะไม่ถูกเก็บถาวร จึงต้องเปลี่ยนไปใช้ฐานข้อมูลจริง เช่น **Vercel Postgres** หรือ **Neon**:

1. สร้างฐานข้อมูล Postgres (เช่นผ่าน Vercel Storage หรือ neon.tech) แล้วคัดลอก connection string
2. แก้ `prisma/schema.prisma` ส่วน `datasource db` ให้เป็น:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
3. Import โปรเจกต์เข้า Vercel จาก GitHub repo
4. ตั้งค่า Environment Variables บน Vercel:
   - `DATABASE_URL` = connection string ของ Postgres
   - `JWT_SECRET` = สุ่มข้อความยาว ๆ ที่ปลอดภัย
5. Deploy แล้วรัน migration + seed ครั้งแรกผ่าน `npx prisma migrate deploy` และ `npm run seed`
   (สามารถรันจากเครื่อง local โดยชี้ `DATABASE_URL` ไปที่ฐานข้อมูล production ชั่วคราว)

หลังจากนั้นทุกครั้งที่ push โค้ดขึ้น `main` บน GitHub, Vercel จะ build และอัปเดตเว็บไซต์ให้อัตโนมัติ

## สถานะออเดอร์

`PENDING` (รอดำเนินการ) → `COOKING` (กำลังทำ) → `SERVED` (เสิร์ฟแล้ว) → `PAID` (ชำระเงิน/ออกใบเสร็จ)

พนักงานกดปุ่มในหน้า `/staff/dashboard` เพื่อเลื่อนสถานะไปทีละขั้น และเมื่อกด "ชำระเงิน / ออกใบเสร็จ"
ระบบจะสรุปยอดรวมและแสดงใบเสร็จให้กดพิมพ์ได้ทันที

## หมายเหตุด้านความปลอดภัย

- รหัสผ่านพนักงานถูกเข้ารหัสด้วย bcrypt ก่อนเก็บลงฐานข้อมูล ไม่มีการเก็บ plain text
- การเข้าสู่ระบบใช้ JWT เก็บใน httpOnly cookie ป้องกันการอ่านค่าผ่าน JavaScript ฝั่ง client
- ก่อนใช้งานจริง ให้เปลี่ยน `JWT_SECRET` และรหัสผ่านบัญชี `admin` ทันที
