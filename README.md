# BMI Calculator

เว็บคำนวณดัชนีมวลกาย (BMI) สำหรับคนไทย — ออกแบบสไตล์ Quiet Luxury (navy + cream + gold), mobile-first, สร้างด้วย Next.js + Tailwind + TypeScript

## เริ่มใช้งาน

```bash
npm install
npm run dev
```

เปิด [http://localhost:3000](http://localhost:3000)

## เกณฑ์ BMI ที่ใช้

อ้างอิงเกณฑ์เอเชียแปซิฟิก (Asia-Pacific):

| BMI | แปลผล |
| --- | --- |
| < 18.5 | ผอม |
| 18.5 – 22.9 | ปกติ |
| 23.0 – 24.9 | น้ำหนักเกิน |
| ≥ 25.0 | อ้วน |

## Deploy บน Vercel

1. push โค้ดขึ้น GitHub
2. import โปรเจกต์ที่ [vercel.com/new](https://vercel.com/new)
3. Vercel จะ auto-detect Next.js — กด **Deploy** ได้เลย ไม่ต้องตั้งค่าเพิ่ม

หรือใช้ Vercel CLI:

```bash
npx vercel
```

## Tech

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS 3
- Cormorant Garamond (serif accent) + Sarabun (Thai sans)
