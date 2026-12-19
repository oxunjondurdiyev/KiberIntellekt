// Rasm importlari (png, jpg, ...) uchun turlar. `next-env.d.ts` ham shuni ulaydi,
// lekin u repozitoriyda yo'q va faqat `next build`/`next dev` paytida yaratiladi;
// CI esa `tsc` ni build'dan oldin ishga tushiradi.
/// <reference types="next/image-types/global" />
