import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Sarabun } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Sarabun({
  subsets: ["latin", "thai"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "คำนวณดัชนีมวลกาย — BMI Calculator",
  description:
    "คำนวณค่าดัชนีมวลกาย (BMI) ของคุณ พร้อมแปลผลเป็นภาษาไทย ออกแบบเรียบหรูในสไตล์ Quiet Luxury",
};

export const viewport: Viewport = {
  themeColor: "#F5EFE6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className={`${serif.variable} ${sans.variable}`}>
      <body className="min-h-screen bg-cream font-sans text-navy antialiased">
        {children}
      </body>
    </html>
  );
}
