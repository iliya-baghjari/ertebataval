import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import { Footer } from "@/components/Footer";
import { SiteChrome } from "@/components/SiteChrome";
import "./globals.css";

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
  // Fewer weights = less render-blocking font CSS/download on mobile.
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  preload: true,
  adjustFontFallback: true,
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
        <SiteChrome />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
