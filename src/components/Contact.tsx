"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Status = "idle" | "sending" | "sent" | "error";

type FormState = {
  name: string;
  email: string;
  company: string;
  message: string;
};

const emptyForm: FormState = {
  name: "",
  email: "",
  company: "",
  message: "",
};

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState<FormState>(emptyForm);

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    if (status === "error" || status === "sent") {
      setStatus("idle");
    }
  }

  function sendMessage() {
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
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
    sendMessage();
  }

  return (
    <section id="contact" className="bg-white py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:px-8">
        <div>
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy">
            <span className="size-1.5 rounded-full bg-brand-orange" />
            تماس با ما
          </span>
          <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-[#1C1F24] sm:text-3xl">
            بگویید کیوسک باید کجا بایستد
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-8 text-[#555B63]">
            تعداد سایت‌ها، نیازمندی‌های پرداخت و زمان‌بندی را بفرستید تا پیکربندی
            و پیشنهاد قیمت را برایتان آماده کنیم.
          </p>
          <div className="mt-8 space-y-4 text-sm text-[#2C313A]">
            <p>
              <span className="text-[#6B7280]">ایمیل</span>
              <br />
              <a
                className="font-medium hover:text-brand-navy"
                href="mailto:info@ertebataval.com"
                dir="ltr"
              >
                info@ertebataval.com
              </a>
            </p>
            <p>
              <span className="text-[#6B7280]">تلفن</span>
              <br />
              <a
                className="font-medium hover:text-brand-navy"
                href="tel:+982191000000"
                dir="ltr"
              >
                ۰۲۱-۹۱۰۰۰۰۰۰
              </a>
            </p>
            <p>
              <span className="text-[#6B7280]">دفتر</span>
              <br />
              تهران، ایران · شنبه تا چهارشنبه ۸–۱۷
            </p>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="space-y-5 rounded-2xl border border-[#EDF0F6] bg-[#FAFAFB] p-6 md:p-8"
          noValidate
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">نام</Label>
              <Input
                id="name"
                name="name"
                value={form.name}
                onChange={(event) => updateField("name", event.target.value)}
                placeholder="نام و نام خانوادگی"
                className="h-10 rounded-lg bg-white"
                autoComplete="name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">ایمیل</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                placeholder="you@company.com"
                className="h-10 rounded-lg bg-white"
                autoComplete="email"
                dir="ltr"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="company">سازمان</Label>
            <Input
              id="company"
              name="company"
              value={form.company}
              onChange={(event) => updateField("company", event.target.value)}
              placeholder="نام شرکت یا سازمان"
              className="h-10 rounded-lg bg-white"
              autoComplete="organization"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">جزئیات پروژه</Label>
            <Textarea
              id="message"
              name="message"
              value={form.message}
              onChange={(event) => updateField("message", event.target.value)}
              placeholder="تعداد، مکان‌ها، لوازم جانبی و زمان‌بندی…"
              className="min-h-32 rounded-lg bg-white"
            />
          </div>

          {status === "error" && (
            <p className="text-sm text-destructive" role="alert">
              لطفاً نام، ایمیل و پیام را تکمیل کنید.
            </p>
          )}
          {status === "sent" && (
            <p className="text-sm font-medium text-brand-navy" role="status">
              پیام شما دریافت شد؛ به‌زودی پاسخ می‌دهیم.
            </p>
          )}

          <Button
            type="button"
            size="lg"
            className="h-11 w-full rounded-lg bg-brand-navy px-6 font-bold text-white hover:bg-brand-navy/90 sm:w-auto"
            disabled={status === "sending"}
            onClick={sendMessage}
          >
            {status === "sending" ? "در حال ارسال…" : "ارسال پیام"}
          </Button>
        </form>
      </div>
    </section>
  );
}
