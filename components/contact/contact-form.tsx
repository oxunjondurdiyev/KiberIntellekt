"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslations } from "next-intl";
import { CheckCircle2, LoaderCircle, Send, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type Status =
  | "idle"
  | "submitting"
  | "success"
  | "error"
  | "too-fast"
  | "rate-limited";

// Spam himoyasi (backend yo'qligi sababli mijoz tomonida, Web3Forms'ning
// o'z `botcheck` tekshiruvi bilan birga):
// 1) honeypot — odamga ko'rinmaydigan maydon, botlar to'ldiradi;
// 2) vaqt tekshiruvi — forma ochilgach 3 soniyadan tez yuborilsa rad etiladi;
// 3) chastota cheklovi — bitta brauzerdan daqiqasiga 1 ta xabar.
const MIN_FILL_TIME_MS = 3000;
const RATE_LIMIT_MS = 60_000;
const RATE_LIMIT_KEY = "ki-contact-last-sent";
// Takliflar tugmalari /contact?topic=... bilan keladi: mavzu oldindan to'ldiriladi
const TOPICS = ["avtopost", "agents", "education"] as const;
const INPUT_CLASS =
  "mt-1.5 w-full rounded-xl border border-input bg-secondary px-3.5 py-3 text-base text-foreground outline-none transition-colors focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/40";

export function ContactForm() {
  const t = useTranslations("contact");
  const [status, setStatus] = useState<Status>("idle");
  const mountedAtRef = useRef(0);

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  const schema = z.object({
    name: z.string().trim().min(1, t("validation.nameRequired")).max(100),
    email: z.email(t("validation.emailInvalid")).max(200),
    subject: z.string().trim().max(150).optional(),
    botcheck: z.boolean().optional(),
    message: z.string().trim().min(10, t("validation.messageMin")).max(4000),
  });

  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  useEffect(() => {
    const topic = new URLSearchParams(window.location.search).get("topic");
    const known = TOPICS.find((item) => item === topic);
    if (known) setValue("subject", t(`topics.${known}`));
  }, [setValue, t]);

  if (!WEB3FORMS_ACCESS_KEY) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-secondary/40 p-6 text-[15px] text-muted-foreground">
        {t("notConfiguredMessage")}
      </div>
    );
  }

  const onSubmit = async (values: FormValues) => {
    // Honeypot to'ldirilgan bo'lsa — bot: hech narsa yubormay, muvaffaqiyat ko'rsatamiz
    if (values.botcheck) {
      setStatus("success");
      reset();
      return;
    }
    if (Date.now() - mountedAtRef.current < MIN_FILL_TIME_MS) {
      setStatus("too-fast");
      return;
    }
    try {
      const lastSent = Number(window.localStorage.getItem(RATE_LIMIT_KEY));
      if (lastSent && Date.now() - lastSent < RATE_LIMIT_MS) {
        setStatus("rate-limited");
        return;
      }
    } catch {
      // localStorage yopiq bo'lsa cheklovsiz davom etamiz
    }

    setStatus("submitting");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: values.name,
          email: values.email,
          subject: values.subject || `KiberIntellekt — ${values.name}`,
          message: values.message,
          from_name: "KiberIntellekt sayti",
          botcheck: false,
        }),
      });
      const result = await response.json();
      if (result.success) {
        setStatus("success");
        reset();
        try {
          window.localStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
        } catch {
          // e'tiborsiz
        }
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={(event) => void handleSubmit(onSubmit)(event)}
      className="space-y-5"
      noValidate
    >
      {/* Honeypot: ekrandan va yordamchi texnologiyalardan yashirilgan */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
      >
        <label htmlFor="botcheck">{t("honeypotLabel")}</label>
        <input
          id="botcheck"
          type="checkbox"
          tabIndex={-1}
          autoComplete="off"
          {...register("botcheck")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-foreground">
            {t("nameLabel")}
          </label>
          <input
            id="name"
            autoComplete="name"
            maxLength={100}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
            className={INPUT_CLASS}
          />
          {errors.name && (
            <p id="name-error" className="mt-1.5 text-sm text-destructive">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="text-sm font-medium text-foreground"
          >
            {t("emailLabel")}
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            maxLength={200}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
            className={INPUT_CLASS}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-sm text-destructive">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="subject"
          className="text-sm font-medium text-foreground"
        >
          {t("subjectLabel")}
        </label>
        <input
          id="subject"
          maxLength={150}
          {...register("subject")}
          className={INPUT_CLASS}
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="text-sm font-medium text-foreground"
        >
          {t("messageLabel")}
        </label>
        <textarea
          id="message"
          rows={5}
          maxLength={4000}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
          className={`${INPUT_CLASS} resize-y`}
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 text-sm text-destructive">
            {errors.message.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        disabled={status === "submitting"}
        className="w-full sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <LoaderCircle size={16} className="animate-spin" />
            {t("sending")}
          </>
        ) : (
          <>
            {t("sendButton")}
            <Send size={16} />
          </>
        )}
      </Button>

      <div aria-live="polite">
        {status === "success" && (
          <p className="flex items-center gap-2 text-sm text-primary">
            <CheckCircle2 size={16} aria-hidden="true" />
            {t("successMessage")}
          </p>
        )}
        {(status === "error" ||
          status === "too-fast" ||
          status === "rate-limited") && (
          <p className="flex items-center gap-2 text-sm text-destructive">
            <TriangleAlert size={16} aria-hidden="true" />
            {status === "error"
              ? t("errorMessage")
              : status === "too-fast"
                ? t("tooFast")
                : t("rateLimited")}
          </p>
        )}
      </div>
    </form>
  );
}
