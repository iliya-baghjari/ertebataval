import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SaleCountdown } from "@/components/SaleCountdown";
import "./globals.css";

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "ارتباط اول | کیوسک‌های دیجیتال همراه اول",
  description:
    "ارتباط اول؛ کیوسک‌های دیجیتال همراه اول گامی در مسیر توسعه خدمات هوشمند و غیرحضوری.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <SaleCountdown compact />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
