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
    <section id="contact" className="section-atmosphere border-t border-border/60 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:px-8">
        <div>
          <p className="text-sm font-semibold tracking-[0.18em] text-brand-orange">
            تماس با ما
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
            بگویید کیوسک باید کجا بایستد.
          </h2>
          <p className="mt-4 max-w-md text-base leading-8 text-muted-foreground">
            تعداد سایت‌ها، نیازمندی‌های پرداخت و زمان‌بندی را بفرستید تا پیکربندی
            و پیشنهاد قیمت را برایتان آماده کنیم.
          </p>
          <div className="mt-8 space-y-3 text-sm text-brand-navy/80">
            <p>
              <span className="text-muted-foreground">ایمیل</span>
              <br />
              <a
                className="font-medium hover:text-brand-orange"
                href="mailto:info@ertebataval.com"
                dir="ltr"
              >
                info@ertebataval.com
              </a>
            </p>
            <p>
              <span className="text-muted-foreground">تلفن</span>
              <br />
              <a
                className="font-medium hover:text-brand-orange"
                href="tel:+982191000000"
                dir="ltr"
              >
                ۰۲۱-۹۱۰۰۰۰۰۰
              </a>
            </p>
            <p>
              <span className="text-muted-foreground">دفتر</span>
              <br />
              تهران، ایران
            </p>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="space-y-5 rounded-2xl border border-brand-sky/30 bg-white/80 p-6 shadow-[0_24px_60px_-40px_rgba(11,45,92,0.45)] backdrop-blur-sm md:p-8"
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
                className="h-10 bg-white"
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
                className="h-10 bg-white"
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
              className="h-10 bg-white"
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
              className="min-h-32 bg-white"
            />
          </div>

          {status === "error" && (
            <p className="text-sm text-destructive" role="alert">
              لطفاً نام، ایمیل و پیام را تکمیل کنید.
            </p>
          )}
          {status === "sent" && (
            <p className="text-sm font-medium text-brand-orange" role="status">
              پیام شما دریافت شد؛ به‌زودی پاسخ می‌دهیم.
            </p>
          )}

          <Button
            type="button"
            size="lg"
            className="h-11 w-full rounded-xl bg-brand-navy px-6 text-white hover:bg-brand-navy/90 sm:w-auto"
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
