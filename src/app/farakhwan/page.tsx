import type { Metadata } from "next";
import { FarakhwanForm } from "@/components/FarakhwanForm";

export const metadata: Metadata = {
  title: "شرکت در فراخوان | ارتباط اول",
  description:
    "فرم سفارش کیوسک برای سازمان‌ها — ثبت درخواست شرکت در فراخوان ارتباط اول.",
};

export default function FarakhwanPage() {
  return (
    <div className="bg-white pt-4">
      <FarakhwanForm />
    </div>
  );
}
