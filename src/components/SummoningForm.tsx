"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FloatingField } from "@/components/ui/floating-field";
import {
  EMPTY_SUMMONING_FORM,
  SUMMONING_USER_MESSAGES,
  submitSummoningRequest,
  type SummoningFormValues,
} from "@/lib/summoning/client";
import type { SummoningField } from "@/lib/summoning/schema";

type Status = "idle" | "sending" | "sent" | "validation_error" | "server_error";

export function SummoningForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [successOpen, setSuccessOpen] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<SummoningField, string>>
  >({});
  const [form, setForm] = useState<SummoningFormValues>({
    ...EMPTY_SUMMONING_FORM,
  });

  function updateField<K extends keyof SummoningFormValues>(
    key: K,
    value: SummoningFormValues[K]
  ) {
    setForm((current) => ({ ...current, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((current) => {
        const next = { ...current };
        delete next[key];
        return next;
      });
    }
    if (status !== "idle" && status !== "sending") {
      setStatus("idle");
      setMessage("");
    }
  }

  async function sendOrder() {
    if (status === "sending") return;

    setStatus("sending");
    setMessage("");
    setFieldErrors({});

    const result = await submitSummoningRequest(form);

    if (result.status === "success") {
      setStatus("sent");
      setMessage(SUMMONING_USER_MESSAGES.success);
      setForm({ ...EMPTY_SUMMONING_FORM });
      setSuccessOpen(true);
      return;
    }

    if (result.status === "validation_error") {
      setStatus("validation_error");
      setMessage(result.message);
      setFieldErrors(result.fields ?? {});
      return;
    }

    setStatus("server_error");
    setMessage(result.message);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.stopPropagation();
    void sendOrder();
  }

  function fieldHint(key: SummoningField) {
    const error = fieldErrors[key];
    if (!error) return null;
    return (
      <p className="mt-1.5 text-xs text-destructive" role="alert">
        {error}
      </p>
    );
  }

  return (
    <section className="bg-[#FAFAFB] py-12 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 md:px-8">
        <div>
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy">
            <span className="size-1.5 rounded-full bg-brand-orange" />
            فراخوان سازمانی
          </span>
          <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-[#1C1F24] sm:text-3xl md:text-4xl">
            ثبت اطلاعات دفتر و نمایندگی
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-8 text-[#555B63]">
            برای شرکت در فراخوان، مشخصات دفتر، مدیر و آدرس محل استقرار را تکمیل
            کنید. همه فیلدها الزامی‌اند؛ فقط کد نمایندگی همراه اول اختیاری است.
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="space-y-5 rounded-2xl border border-[#EDF0F6] bg-white p-4 sm:p-6 md:p-8"
          noValidate
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <FloatingField
                label="نام و نام خانوادگی مدیر دفتر"
                value={form.managerName}
                onValueChange={(value) => updateField("managerName", value)}
                autoComplete="name"
                required
              />
              {fieldHint("managerName")}
            </div>
            <div>
              <FloatingField
                label="شماره تلفن همراه مدیر دفتر"
                type="tel"
                value={form.managerMobile}
                onValueChange={(value) => updateField("managerMobile", value)}
                autoComplete="tel"
                inputMode="numeric"
                maxLength={11}
                dir="ltr"
                required
              />
              {fieldHint("managerMobile")}
            </div>
            <div>
              <FloatingField
                label="کد ملی"
                value={form.nationalId}
                onValueChange={(value) => updateField("nationalId", value)}
                inputMode="numeric"
                maxLength={10}
                dir="ltr"
                required
              />
              {fieldHint("nationalId")}
            </div>
            <div>
              <FloatingField
                label="کد دفتر پیشخوان"
                value={form.counterOfficeCode}
                onValueChange={(value) => updateField("counterOfficeCode", value)}
                dir="ltr"
                required
              />
              {fieldHint("counterOfficeCode")}
            </div>
            <div>
              <FloatingField
                label="کد نمایندگی همراه اول (در صورت وجود)"
                value={form.hamrahAgencyCode}
                onValueChange={(value) => updateField("hamrahAgencyCode", value)}
                dir="ltr"
              />
              {fieldHint("hamrahAgencyCode")}
            </div>
            <div>
              <FloatingField
                label="استان"
                value={form.province}
                onValueChange={(value) => updateField("province", value)}
                required
              />
              {fieldHint("province")}
            </div>
            <div>
              <FloatingField
                label="شهر"
                value={form.city}
                onValueChange={(value) => updateField("city", value)}
                required
              />
              {fieldHint("city")}
            </div>
            <div>
              <FloatingField
                label="کد پستی"
                value={form.postalCode}
                onValueChange={(value) => updateField("postalCode", value)}
                inputMode="numeric"
                maxLength={10}
                dir="ltr"
                required
              />
              {fieldHint("postalCode")}
            </div>
            <div>
              <FloatingField
                label="تلفن ثابت دفتر"
                type="tel"
                value={form.officePhone}
                onValueChange={(value) => updateField("officePhone", value)}
                autoComplete="tel"
                inputMode="numeric"
                maxLength={11}
                dir="ltr"
                required
              />
              {fieldHint("officePhone")}
            </div>
            <div>
              <FloatingField
                label="شماره تماس"
                type="tel"
                value={form.contactPhone}
                onValueChange={(value) => updateField("contactPhone", value)}
                autoComplete="tel"
                inputMode="numeric"
                maxLength={11}
                dir="ltr"
                required
              />
              {fieldHint("contactPhone")}
            </div>
          </div>

          <div>
            <FloatingField
              label="آدرس کامل دفتر"
              multiline
              value={form.address}
              onValueChange={(value) => updateField("address", value)}
              required
            />
            {fieldHint("address")}
          </div>

          {(status === "validation_error" || status === "server_error") && (
            <p className="text-sm text-destructive" role="alert">
              {message}
            </p>
          )}

          <Button
            type="submit"
            size="lg"
            className="h-11 w-full rounded-lg bg-brand-navy px-6 font-bold text-white hover:bg-brand-navy/90 sm:w-auto"
            disabled={status === "sending"}
          >
            {status === "sending" ? "در حال ثبت…" : "ثبت درخواست اعتبارسنجی"}
          </Button>
        </form>
      </div>

      <Dialog open={successOpen} onOpenChange={setSuccessOpen}>
        <DialogContent
          showCloseButton
          className="max-w-lg gap-6 p-6 text-center sm:p-8 sm:max-w-lg"
        >
          <DialogHeader className="items-center gap-4 text-center">
            <span className="inline-flex size-16 items-center justify-center rounded-full bg-brand-navy/10 text-brand-navy">
              <CheckCircle2 className="size-9" strokeWidth={2.2} />
            </span>
            <DialogTitle className="font-heading text-xl font-extrabold leading-9 text-[#1C1F24] sm:text-2xl">
              درخواست شما ثبت شد
            </DialogTitle>
            <DialogDescription className="text-base leading-8 text-[#555B63]">
              {message || SUMMONING_USER_MESSAGES.success}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mx-0 mb-0 justify-center border-0 bg-transparent p-0 sm:justify-center">
            <Button
              type="button"
              size="lg"
              className="h-12 w-full rounded-lg bg-brand-navy px-8 font-bold text-white hover:bg-brand-navy/90 sm:w-auto"
              onClick={() => setSuccessOpen(false)}
            >
              متوجه شدم
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
