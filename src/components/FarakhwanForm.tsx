"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Status = "idle" | "sending" | "sent" | "error";

type FormState = {
  company: string;
  contactName: string;
  phone: string;
  email: string;
  quantity: string;
  model: string;
  cities: string;
  message: string;
};

const emptyForm: FormState = {
  company: "",
  contactName: "",
  phone: "",
  email: "",
  quantity: "",
  model: "",
  cities: "",
  message: "",
};

const models = [
  "کیوسک ایستاده ارتباط اول",
  "ایستگاه خدماتی ارتباط اول",
  "ترمینال پرداخت ارتباط اول",
  "ترکیبی / سفارشی",
];

export function FarakhwanForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState<FormState>(emptyForm);

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    if (status === "error" || status === "sent") {
      setStatus("idle");
    }
  }

  function sendOrder() {
    const company = form.company.trim();
    const contactName = form.contactName.trim();
    const phone = form.phone.trim();
    const email = form.email.trim();
    const quantity = form.quantity.trim();

    if (!company || !contactName || !phone || !email || !quantity) {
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
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[0.9fr_1.15fr] md:gap-16 md:px-8">
        <div>
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy">
            <span className="size-1.5 rounded-full bg-brand-orange" />
            شرکت در فراخوان
          </span>
          <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#1C1F24] sm:text-4xl">
            فرم سفارش کیوسک برای سازمان‌ها
          </h1>
          <p className="mt-4 max-w-md text-[15px] leading-8 text-[#555B63]">
            مشخصات شرکت، تعداد و مدل کیوسک را وارد کنید تا درخواست شما در
            فراخوان ثبت شود و تیم فروش برای هماهنگی استقرار تماس بگیرد.
          </p>
          <ul className="mt-8 space-y-3 text-sm leading-7 text-[#2C313A]">
            <li className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-orange" />
              مناسب اپراتورها، بانک‌ها، فروشگاه‌ها و مراکز خدماتی
            </li>
            <li className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-sky" />
              امکان سفارش مدل‌های ایستاده، خدماتی و پرداخت
            </li>
            <li className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-navy" />
              پشتیبانی پیکربندی، ارسال و استقرار در سایت
            </li>
          </ul>
        </div>

        <form
          onSubmit={onSubmit}
          className="space-y-5 rounded-2xl border border-[#EDF0F6] bg-white p-6 md:p-8"
          noValidate
        >
          <div className="space-y-2">
            <Label htmlFor="company">نام شرکت / سازمان</Label>
            <Input
              id="company"
              name="company"
              value={form.company}
              onChange={(event) => updateField("company", event.target.value)}
              placeholder="نام حقوقی شرکت"
                className="h-10 rounded-lg bg-[#FAFAFB]"
              autoComplete="organization"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="contactName">نام رابط</Label>
              <Input
                id="contactName"
                name="contactName"
                value={form.contactName}
                onChange={(event) =>
                  updateField("contactName", event.target.value)
                }
                placeholder="نام و نام خانوادگی"
                className="h-10 rounded-lg bg-[#FAFAFB]"
                autoComplete="name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">تلفن همراه</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={(event) => updateField("phone", event.target.value)}
                placeholder="09xxxxxxxxx"
                className="h-10 rounded-lg bg-[#FAFAFB]"
                autoComplete="tel"
                dir="ltr"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="email">ایمیل سازمانی</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                placeholder="orders@company.com"
                className="h-10 rounded-lg bg-[#FAFAFB]"
                autoComplete="email"
                dir="ltr"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quantity">تعداد کیوسک</Label>
              <Input
                id="quantity"
                name="quantity"
                type="number"
                min={1}
                value={form.quantity}
                onChange={(event) => updateField("quantity", event.target.value)}
                placeholder="مثلاً ۱۰"
                className="h-10 rounded-lg bg-[#FAFAFB]"
                dir="ltr"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="model">مدل کیوسک</Label>
              <select
                id="model"
                name="model"
                value={form.model}
                onChange={(event) => updateField("model", event.target.value)}
                className="h-10 w-full rounded-lg border border-input bg-[#FAFAFB] px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <option value="">انتخاب کنید</option>
                {models.map((model) => (
                  <option key={model} value={model}>
                    {model}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="cities">شهر / محل استقرار</Label>
              <Input
                id="cities"
                name="cities"
                value={form.cities}
                onChange={(event) => updateField("cities", event.target.value)}
                placeholder="تهران، اصفهان، …"
                className="h-10 rounded-lg bg-[#FAFAFB]"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">توضیحات سفارش</Label>
            <Textarea
              id="message"
              name="message"
              value={form.message}
              onChange={(event) => updateField("message", event.target.value)}
              placeholder="نیازمندی‌های پرداخت، زمان‌بندی تحویل، شرایط استقرار…"
              className="min-h-32 rounded-lg bg-[#FAFAFB]"
            />
          </div>

          {status === "error" && (
            <p className="text-sm text-destructive" role="alert">
              لطفاً نام شرکت، نام رابط، تلفن، ایمیل و تعداد را تکمیل کنید.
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
            {status === "sending" ? "در حال ثبت…" : "ثبت درخواست سفارش"}
          </Button>
        </form>
      </div>
    </section>
  );
}
