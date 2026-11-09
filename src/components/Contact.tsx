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
          <p className="text-sm font-medium tracking-[0.18em] text-brand uppercase">
            Contact
          </p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Tell us where the kiosk needs to stand.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
            Share your site count, payment requirements, and timeline. We&apos;ll
            come back with a configuration and quote.
          </p>
          <div className="mt-8 space-y-3 text-sm text-ink/80">
            <p>
              <span className="text-muted-foreground">Email</span>
              <br />
              <a className="font-medium hover:text-brand" href="mailto:hello@ariaterminal.com">
                hello@ariaterminal.com
              </a>
            </p>
            <p>
              <span className="text-muted-foreground">Phone</span>
              <br />
              <a className="font-medium hover:text-brand" href="tel:+982191000000">
                +98 21 9100 0000
              </a>
            </p>
            <p>
              <span className="text-muted-foreground">Studio</span>
              <br />
              Tehran, Iran
            </p>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="space-y-5 rounded-sm border border-border/80 bg-white/70 p-6 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.45)] backdrop-blur-sm md:p-8"
          noValidate
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                value={form.name}
                onChange={(event) => updateField("name", event.target.value)}
                placeholder="Your name"
                className="h-10 bg-white"
                autoComplete="name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                placeholder="you@company.com"
                className="h-10 bg-white"
                autoComplete="email"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="company">Company</Label>
            <Input
              id="company"
              name="company"
              value={form.company}
              onChange={(event) => updateField("company", event.target.value)}
              placeholder="Organization"
              className="h-10 bg-white"
              autoComplete="organization"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Project details</Label>
            <Textarea
              id="message"
              name="message"
              value={form.message}
              onChange={(event) => updateField("message", event.target.value)}
              placeholder="Locations, quantity, peripherals, timeline…"
              className="min-h-32 bg-white"
            />
          </div>

          {status === "error" && (
            <p className="text-sm text-destructive" role="alert">
              Please fill in name, email, and message.
            </p>
          )}
          {status === "sent" && (
            <p className="text-sm text-brand" role="status">
              Thanks — we received your message and will reply soon.
            </p>
          )}

          <Button
            type="button"
            size="lg"
            className="h-11 w-full rounded-md sm:w-auto sm:px-6"
            disabled={status === "sending"}
            onClick={sendMessage}
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </Button>
        </form>
      </div>
    </section>
  );
}
