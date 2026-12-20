import {
  CalendarClock,
  Check,
  FileText,
  ImageIcon,
  Send,
  Sparkles,
  Video,
} from "lucide-react";
import { cn } from "@/lib/utils";

const panel =
  "relative overflow-hidden rounded-3xl border border-border bg-card p-5 backdrop-blur-[10px] sm:p-7";

function SampleNote({ children }: { children: string }) {
  return (
    <p className="mt-5 text-center text-xs text-muted-foreground">{children}</p>
  );
}

/** Uzuq chiziqli ulagich: keng ekranda gorizontal, tor ekranda vertikal. */
function Connector() {
  return (
    <span
      aria-hidden="true"
      className="flow-line mx-auto h-7 w-px shrink-0 sm:mx-0 sm:h-px sm:w-auto sm:min-w-6 sm:flex-1"
    />
  );
}

/**
 * Avtopost sxemasi: kontent → Avtopost → nashr navbati.
 * Faqat tushuntiruvchi chizma: aniq tarmoqlar yoki vaqtlar ko'rsatilmaydi.
 */
export function AvtopostVisual({
  label,
  inputTitle,
  inputs,
  core,
  queueTitle,
  queue,
  note,
}: {
  label: string;
  inputTitle: string;
  inputs: string[];
  core: string;
  queueTitle: string;
  queue: string[];
  note: string;
}) {
  const inputIcons = [FileText, ImageIcon, Video];

  return (
    <figure className={panel} role="img" aria-label={label}>
      <div aria-hidden="true" className="bg-dot-grid absolute inset-0 opacity-40" />
      <div className="relative flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-3">
        <div className="flex flex-col gap-2 sm:w-[27%]">
          <span className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            {inputTitle}
          </span>
          {inputs.map((input, index) => {
            const Icon = inputIcons[index % inputIcons.length];
            return (
              <span
                key={input}
                className="flex items-center gap-2 rounded-xl border border-border bg-secondary px-3 py-2.5 text-sm font-medium"
              >
                <Icon size={16} aria-hidden="true" className="text-primary" />
                {input}
              </span>
            );
          })}
        </div>

        <Connector />

        <div className="mx-auto flex h-28 w-28 shrink-0 flex-col items-center justify-center gap-1.5 rounded-full border border-primary bg-background text-center shadow-[0_0_44px_var(--glow)]">
          <Send size={24} aria-hidden="true" className="text-primary" />
          <span className="font-display text-sm font-bold">{core}</span>
        </div>

        <Connector />

        <div className="flex flex-col gap-2 sm:w-[38%]">
          <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            <CalendarClock size={14} aria-hidden="true" />
            {queueTitle}
          </span>
          {queue.map((status, index) => {
            const done = index === queue.length - 1;
            return (
              <span
                key={status}
                className="flex items-center gap-2.5 rounded-xl border border-border bg-secondary px-3 py-2.5 text-sm"
              >
                <span
                  className={cn(
                    "h-2 w-2 shrink-0 rounded-full",
                    done ? "bg-primary" : "border border-primary",
                  )}
                />
                <span className="flex flex-1 flex-col gap-1.5">
                  <span className="h-1.5 w-full rounded-full bg-foreground/15" />
                  <span className="h-1.5 w-2/3 rounded-full bg-foreground/15" />
                </span>
                <span
                  className={cn(
                    "shrink-0 text-xs font-semibold",
                    done ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  {status}
                </span>
              </span>
            );
          })}
        </div>
      </div>
      <SampleNote>{note}</SampleNote>
    </figure>
  );
}

/**
 * AI agent sxemasi: agent bajaradigan qadamlar ketma-ketligi.
 * Matn o'rnida kulrang chiziqlar turadi, to'qima misol yozilmaydi.
 */
export function AgentVisual({
  label,
  title,
  status,
  steps,
  note,
}: {
  label: string;
  title: string;
  status: string;
  steps: string[];
  note: string;
}) {
  return (
    <figure className={panel} role="img" aria-label={label}>
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-50" />
      <div className="relative flex flex-col gap-5">
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2.5 font-display text-base font-bold">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-glow text-primary">
              <Sparkles size={20} aria-hidden="true" />
            </span>
            {title}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold text-muted-foreground">
            <span className="pulse-dot h-2 w-2 rounded-full bg-primary" />
            {status}
          </span>
        </div>

        {/* Kiruvchi so'rov (matn o'rnida chiziqlar) */}
        <div className="ml-auto flex w-[70%] flex-col gap-2 rounded-2xl rounded-br-md border border-border bg-secondary p-4">
          <span className="h-2 w-full rounded-full bg-foreground/15" />
          <span className="h-2 w-3/5 rounded-full bg-foreground/15" />
        </div>

        <ol className="flex flex-col">
          {steps.map((step, index) => (
            <li key={step} className="flex gap-3.5">
              <span className="flex flex-col items-center">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary bg-background text-primary">
                  <Check size={14} strokeWidth={2.4} aria-hidden="true" />
                </span>
                {index < steps.length - 1 && (
                  <span className="flow-line-v w-px flex-1" />
                )}
              </span>
              <span className="pb-4 pt-0.5 text-[15px] font-medium">
                {step}
              </span>
            </li>
          ))}
        </ol>
      </div>
      <SampleNote>{note}</SampleNote>
    </figure>
  );
}
