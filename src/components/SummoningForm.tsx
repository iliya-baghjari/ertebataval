"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { FloatingField } from "@/components/ui/floating-field";

type Status = "idle" | "sending" | "sent" | "error";

type FormState = {
  managerName: string;
  contactPhone: string;
  nationalId: string;
  counterOfficeCode: string;
  hamrahAgencyCode: string;
  province: string;
  city: string;
  postalCode: string;
  officePhone: string;
  managerMobile: string;
  address: string;
};

const emptyForm: FormState = {
  managerName: "",
  contactPhone: "",
  nationalId: "",
  counterOfficeCode: "",
  hamrahAgencyCode: "",
  province: "",
  city: "",
  postalCode: "",
  officePhone: "",
  managerMobile: "",
  address: "",
};

const requiredFields: (keyof FormState)[] = [
  "managerName",
  "contactPhone",
  "nationalId",
  "counterOfficeCode",
  "province",
  "city",
  "postalCode",
  "officePhone",
  "managerMobile",
  "address",
];

export function SummoningForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState<FormState>(emptyForm);

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    if (status === "error" || status === "sent") {
      setStatus("idle");
    }
  }

  function sendOrder() {
    const missing = requiredFields.some((key) => !form[key].trim());
    if (missing) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    window.setTimeout(() => {
      setStatus("sent");
      setForm(emptyForm);
    }, 700);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.stopPropagation();
    sendOrder();
  }

  return (
    <section className="bg-[#FAFAFB] py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[0.85fr_1.15fr] md:gap-16 md:px-8">
        <div>
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy">
            <span className="size-1.5 rounded-full bg-brand-orange" />
            شرکت در فراخوان
          </span>
          <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#1C1F24] sm:text-4xl">
            اطلاعات دفتر و نمایندگی
          </h1>
          <p className="mt-4 max-w-md text-[15px] leading-8 text-[#555B63]">
            مشخصات مدیر و دفتر پیشخوان را وارد کنید تا درخواست اعتبارسنجی شما
            ثبت شود.
          </p>
          <ul className="mt-8 space-y-3 text-sm leading-7 text-[#2C313A]">
            <li className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-orange" />
              ویژه دفاتر و نمایندگی‌های همراه اول
            </li>
            <li className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-sky" />
              ثبت مشخصات هویتی و آدرس دقیق محل استقرار
            </li>
            <li className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-navy" />
              پیگیری از طریق شماره تماس و همراه مدیر
            </li>
          </ul>
        </div>

        <form
          onSubmit={onSubmit}
          className="space-y-5 rounded-2xl border border-[#EDF0F6] bg-white p-6 md:p-8"
          noValidate
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <FloatingField
              label="نام و نام خانوادگی مدیر دفتر"
              value={form.managerName}
              onValueChange={(value) => updateField("managerName", value)}
              autoComplete="name"
            />
            <FloatingField
              label="شماره تماس"
              type="tel"
              value={form.contactPhone}
              onValueChange={(value) => updateField("contactPhone", value)}
              autoComplete="tel"
              dir="ltr"
            />
            <FloatingField
              label="کد ملی"
              value={form.nationalId}
              onValueChange={(value) => updateField("nationalId", value)}
              inputMode="numeric"
              maxLength={10}
              dir="ltr"
            />
            <FloatingField
              label="کد دفتر پیشخوان"
              value={form.counterOfficeCode}
              onValueChange={(value) => updateField("counterOfficeCode", value)}
              dir="ltr"
            />
            <FloatingField
              label="کد نمایندگی همراه اول (در صورت وجود)"
              value={form.hamrahAgencyCode}
              onValueChange={(value) => updateField("hamrahAgencyCode", value)}
              dir="ltr"
            />
            <FloatingField
              label="استان"
              value={form.province}
              onValueChange={(value) => updateField("province", value)}
            />
            <FloatingField
              label="شهر"
              value={form.city}
              onValueChange={(value) => updateField("city", value)}
            />
            <FloatingField
              label="کد پستی"
              value={form.postalCode}
              onValueChange={(value) => updateField("postalCode", value)}
              inputMode="numeric"
              maxLength={10}
              dir="ltr"
            />
            <FloatingField
              label="تلفن ثابت دفتر"
              type="tel"
              value={form.officePhone}
              onValueChange={(value) => updateField("officePhone", value)}
              autoComplete="tel"
              dir="ltr"
            />
            <FloatingField
              label="شماره تلفن همراه مدیر دفتر"
              type="tel"
              value={form.managerMobile}
              onValueChange={(value) => updateField("managerMobile", value)}
              autoComplete="tel"
              dir="ltr"
            />
          </div>

          <FloatingField
            label="آدرس کامل دفتر"
            multiline
            value={form.address}
            onValueChange={(value) => updateField("address", value)}
          />

          {status === "error" && (
            <p className="text-sm text-destructive" role="alert">
              لطفاً همه فیلدهای الزامی را تکمیل کنید. فقط کد نمایندگی همراه اول
              اختیاری است.
            </p>
          )}
          {status === "sent" && (
            <p className="text-sm font-medium text-brand-navy" role="status">
              درخواست اعتبارسنجی شما ثبت شد؛ به‌زودی با شما تماس می‌گیریم.
            </p>
          )}

          <Button
            type="button"
            size="lg"
            className="h-11 w-full rounded-lg bg-brand-navy px-6 font-bold text-white hover:bg-brand-navy/90 sm:w-auto"
            disabled={status === "sending"}
            onClick={sendOrder}
          >
            {status === "sending" ? "در حال ثبت…" : "ثبت درخواست اعتبارسنجی"}
          </Button>
        </form>
      </div>
    </section>
  );
}
