import type { Metadata } from "next";
import { SummoningForm } from "@/components/SummoningForm";

export const metadata: Metadata = {
  title: "فراخوان بهره برداری از کیوسک دیجیتال همراه اول | ارتباط اول",
  description:
    "متقاضیان محترم می‌توانند با تکمیل فرم ثبت‌نام و ارائه اطلاعات موردنیاز، درخواست خود را در مهلت مقرر ثبت کنند.",
};

export default function SummoningPage() {
  return (
    <div className="bg-[#FAFAFB]">
    
      <SummoningForm />
    </div>
  );
}
