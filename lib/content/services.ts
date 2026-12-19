import fs from "node:fs";
import path from "node:path";
import { servicesFileSchema, type Service } from "./schemas";

const SERVICES_FILE = path.join(process.cwd(), "content", "services.json");

// Panel manbai shu muddat (soniya) keshlanadi: paneldagi o'zgarish saytda eng
// ko'pi bilan shuncha vaqtdan keyin ko'rinadi.
const SERVICES_REVALIDATE_SECONDS = 300;
const FETCH_TIMEOUT_MS = 5000;

let fileCache: Service[] | null = null;

function sortServices(list: Service[]): Service[] {
  return [...list].sort((a, b) => a.order - b.order);
}

function readFile(): Service[] {
  if (fileCache) return fileCache;

  const raw = fs.readFileSync(SERVICES_FILE, "utf-8");
  const result = servicesFileSchema.safeParse(JSON.parse(raw));

  if (!result.success) {
    throw new Error(
      `content/services.json noto'g'ri formatda: ${result.error.message}`
    );
  }

  fileCache = sortServices(result.data);
  return fileCache;
}

function feedUrl(): string | null {
  const value = process.env.SERVICES_FEED_URL?.trim();
  if (!value) return null;
  try {
    const url = new URL(value);
    // http faqat shu serverning ichki manzillari uchun: localhost yoki Docker
    // xizmati nomi (nuqtasiz, masalan `boshqaruv`). Tashqi manba — faqat https.
    const isInternal =
      ["localhost", "127.0.0.1"].includes(url.hostname) ||
      /^[a-z0-9-]+$/i.test(url.hostname);
    const allowed =
      url.protocol === "https:" || (url.protocol === "http:" && isInternal);
    return allowed ? url.toString() : null;
  } catch {
    return null;
  }
}

/**
 * Xizmatlar manbai: `SERVICES_FEED_URL` berilgan bo'lsa — boshqaruv paneli
 * (Bearer `SERVICES_FEED_KEY`); u javob bermasa yoki formati noto'g'ri bo'lsa
 * `content/services.json` zaxira sifatida ishlatiladi. Format: docs/deploy.md.
 */
export async function getAllServices(): Promise<Service[]> {
  const url = feedUrl();
  if (!url) return readFile();

  try {
    const headers: Record<string, string> = { Accept: "application/json" };
    const key = process.env.SERVICES_FEED_KEY?.trim();
    if (key) headers.Authorization = `Bearer ${key}`;

    const response = await fetch(url, {
      headers,
      next: { revalidate: SERVICES_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return sortServices(servicesFileSchema.parse(await response.json()));
  } catch (error) {
    console.error(
      "[services] SERVICES_FEED_URL o'qilmadi, content/services.json ishlatiladi:",
      error
    );
    return readFile();
  }
}
