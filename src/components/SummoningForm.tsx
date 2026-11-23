"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Status = "idle" | "sending" | "sent" | "error";

type FormState = {
  officeCode: string;
  officeName: string;
  managerName: string;
  managerNationalId: string;
  hamrahAgencyCode: string;
  province: string;
  city: string;
  address: string;
  postalCode: string;
  officePhone: string;
  managerMobile: string;
};

const emptyForm: FormState = {
  officeCode: "",
  officeName: "",
  managerName: "",
  managerNationalId: "",
  hamrahAgencyCode: "",
  province: "",
  city: "",
  address: "",
  postalCode: "",
  officePhone: "",
  managerMobile: "",
};

const requiredFields: (keyof FormState)[] = [
  "officeCode",
  "officeName",
  "managerName",
  "managerNationalId",
  "province",
  "city",
  "address",
  "postalCode",
  "officePhone",
  "managerMobile",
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
            مشخصات دفتر و مدیر دفتر را وارد کنید تا درخواست شما در فراخوان ثبت
            شود و برای هماهنگی استقرار کیوسک با شما تماس گرفته شود.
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
              پیگیری از طریق تلفن دفتر و همراه مدیر
            </li>
          </ul>
        </div>

        <form
          onSubmit={onSubmit}
          className="space-y-5 rounded-2xl border border-[#EDF0F6] bg-white p-6 md:p-8"
          noValidate
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="officeCode">کد دفتر</Label>
              <Input
                id="officeCode"
                name="officeCode"
                value={form.officeCode}
                onChange={(event) => updateField("officeCode", event.target.value)}
                placeholder="کد دفتر"
                className="h-10 rounded-lg bg-[#FAFAFB]"
                dir="ltr"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="officeName">نام دفتر</Label>
              <Input
                id="officeName"
                name="officeName"
                value={form.officeName}
                onChange={(event) => updateField("officeName", event.target.value)}
                placeholder="نام دفتر"
                className="h-10 rounded-lg bg-[#FAFAFB]"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="managerName">نام و نام خانوادگی مدیر دفتر</Label>
              <Input
                id="managerName"
                name="managerName"
                value={form.managerName}
                onChange={(event) => updateField("managerName", event.target.value)}
                placeholder="نام و نام خانوادگی"
                className="h-10 rounded-lg bg-[#FAFAFB]"
                autoComplete="name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="managerNationalId">کد ملی مدیر دفتر</Label>
              <Input
                id="managerNationalId"
                name="managerNationalId"
                value={form.managerNationalId}
                onChange={(event) =>
                  updateField("managerNationalId", event.target.value)
                }
                placeholder="۱۰ رقم"
                className="h-10 rounded-lg bg-[#FAFAFB]"
                inputMode="numeric"
                maxLength={10}
                dir="ltr"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="hamrahAgencyCode">
              کد نمایندگی همراه اول{" "}
              <span className="font-normal text-muted-foreground">(در صورت وجود)</span>
            </Label>
            <Input
              id="hamrahAgencyCode"
              name="hamrahAgencyCode"
              value={form.hamrahAgencyCode}
              onChange={(event) =>
                updateField("hamrahAgencyCode", event.target.value)
              }
              placeholder="اختیاری"
              className="h-10 rounded-lg bg-[#FAFAFB]"
              dir="ltr"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="province">استان</Label>
              <Input
                id="province"
                name="province"
                value={form.province}
                onChange={(event) => updateField("province", event.target.value)}
                placeholder="استان"
                className="h-10 rounded-lg bg-[#FAFAFB]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="city">شهر</Label>
              <Input
                id="city"
                name="city"
                value={form.city}
                onChange={(event) => updateField("city", event.target.value)}
                placeholder="شهر"
                className="h-10 rounded-lg bg-[#FAFAFB]"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">آدرس کامل دفتر</Label>
            <Textarea
              id="address"
              name="address"
              value={form.address}
              onChange={(event) => updateField("address", event.target.value)}
              placeholder="خیابان، کوچه، پلاک، واحد…"
              className="min-h-24 rounded-lg bg-[#FAFAFB]"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="postalCode">کد پستی</Label>
              <Input
                id="postalCode"
                name="postalCode"
                value={form.postalCode}
                onChange={(event) => updateField("postalCode", event.target.value)}
                placeholder="۱۰ رقم"
                className="h-10 rounded-lg bg-[#FAFAFB]"
                inputMode="numeric"
                maxLength={10}
                dir="ltr"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="officePhone">تلفن ثابت دفتر</Label>
              <Input
                id="officePhone"
                name="officePhone"
                type="tel"
                value={form.officePhone}
                onChange={(event) => updateField("officePhone", event.target.value)}
                placeholder="۰۲۱xxxxxxx"
                className="h-10 rounded-lg bg-[#FAFAFB]"
                autoComplete="tel"
                dir="ltr"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="managerMobile">شماره تلفن همراه مدیر دفتر</Label>
            <Input
              id="managerMobile"
              name="managerMobile"
              type="tel"
              value={form.managerMobile}
              onChange={(event) => updateField("managerMobile", event.target.value)}
              placeholder="09xxxxxxxxx"
              className="h-10 rounded-lg bg-[#FAFAFB]"
              autoComplete="tel"
              dir="ltr"
            />
          </div>

          {status === "error" && (
            <p className="text-sm text-destructive" role="alert">
              لطفاً همه فیلدهای الزامی را تکمیل کنید. فقط کد نمایندگی همراه اول
              اختیاری است.
            </p>
          )}
          {status === "sent" && (
            <p className="text-sm font-medium text-brand-navy" role="status">
              درخواست شما در فراخوان ثبت شد؛ به‌زودی با شما تماس می‌گیریم.
            </p>
          )}

          <Button
            type="button"
            size="lg"
            className="h-11 w-full rounded-lg bg-brand-navy px-6 font-bold text-white hover:bg-brand-navy/90 sm:w-auto"
            disabled={status === "sending"}
            onClick={sendOrder}
          >
            {status === "sending" ? "در حال ثبت…" : "ثبت درخواست فراخوان"}
          </Button>
        </form>
      </div>
    </section>
  );
}
