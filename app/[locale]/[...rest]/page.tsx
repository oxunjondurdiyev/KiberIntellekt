import { notFound } from "next/navigation";

// Mavjud bo'lmagan har qanday /[locale]/... manzilni tildagi 404 sahifasiga
// (app/[locale]/not-found.tsx) yo'naltiradi. Busiz Next.js statik global 404
// ni qaytaradi: u tarjimasiz va CSP nonce'siz bo'lgani uchun skriptlari bloklanadi.
export default function CatchAllPage() {
  notFound();
}
