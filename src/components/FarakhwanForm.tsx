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
    <section className="section-atmosphere border-t border-border/60 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[0.9fr_1.15fr] md:gap-16 md:px-8">
        <div>
          <p className="text-sm font-semibold tracking-[0.18em] text-brand-orange">
            شرکت در فراخوان
          </p>
          <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
            فرم سفارش کیوسک برای سازمان‌ها
          </h1>
          <p className="mt-4 max-w-md text-base leading-8 text-muted-foreground">
            مشخصات شرکت، تعداد و مدل کیوسک را وارد کنید تا درخواست شما در
            فراخوان ثبت شود و تیم فروش برای هماهنگی استقرار تماس بگیرد.
          </p>
          <ul className="mt-8 space-y-3 text-sm leading-7 text-brand-navy/80">
            <li className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 bg-brand-orange" />
              مناسب اپراتورها، بانک‌ها، فروشگاه‌ها و مراکز خدماتی
            </li>
            <li className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 bg-brand-sky" />
              امکان سفارش مدل‌های ایستاده، خدماتی و پرداخت
            </li>
            <li className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 bg-brand-navy" />
              پشتیبانی پیکربندی، ارسال و استقرار در سایت
            </li>
          </ul>
        </div>

        <form
          onSubmit={onSubmit}
          className="space-y-5 rounded-md border border-brand-sky/30 bg-white/90 p-6 shadow-[0_24px_60px_-40px_rgba(41,92,173,0.45)] md:p-8"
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
              className="h-10 bg-white"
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
                className="h-10 bg-white"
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
                className="h-10 bg-white"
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
                className="h-10 bg-white"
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
                className="h-10 bg-white"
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
                className="h-10 w-full rounded-md border border-input bg-white px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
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
                className="h-10 bg-white"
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
              className="min-h-32 bg-white"
            />
          </div>

          {status === "error" && (
            <p className="text-sm text-destructive" role="alert">
              لطفاً نام شرکت، نام رابط، تلفن، ایمیل و تعداد را تکمیل کنید.
            </p>
          )}
          {status === "sent" && (
            <p className="text-sm font-medium text-brand-orange" role="status">
              درخواست شما در فراخوان ثبت شد؛ به‌زودی با شما تماس می‌گیریم.
            </p>
          )}

          <Button
            type="button"
            size="lg"
            className="h-11 w-full rounded-md bg-brand-navy px-6 text-white hover:bg-brand-navy/90 sm:w-auto"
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
