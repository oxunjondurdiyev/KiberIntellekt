# Saytni serverga chiqarish (deploy) qo'llanmasi

Bu hujjat saytni internetga chiqarishga tayyorlash tartibini tushuntiradi.
Hosting hali tanlanmagan, shuning uchun ikkala yo'l ham tayyor: **Vercel** (eng sodda) va **o'z serveringiz** (Docker / VPS / Railway).

> Deploy, domen ulash va DNS o'zgarishlari faqat muallif tasdig'i bilan bajariladi.

## 1. Muhit o'zgaruvchilari

Kalitlar repozitoriyga yozilmaydi, faqat hosting sozlamalariga kiritiladi.

| O'zgaruvchi | Qachon o'qiladi | Izoh |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | build paytida | Saytning haqiqiy manzili (`https://...`). Sitemap, canonical va hreflang havolalari shundan yasaladi. Domen tanlangach to'ldiriladi. |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | build paytida | Aloqa formasi kaliti ([web3forms.com](https://web3forms.com)). Bo'sh bo'lsa forma o'rniga "sozlanmoqda" xabari chiqadi. |
| `NEWS_FEED_URL` | ish vaqtida | Avtopost nashr qiladigan yangiliklar lentasi manzili. Bo'sh bo'lsa `content/news.json` ishlatiladi. |
| `SERVICES_FEED_URL` | ish vaqtida | Xizmatlar ro'yxati manbai — boshqaruv paneli ichki API manzili (5-bo'lim). Bo'sh bo'lsa yoki panel javob bermasa `content/services.json` ishlatiladi. |
| `SERVICES_FEED_KEY` | ish vaqtida | Panel kaliti (`Authorization: Bearer ...`). Sir: faqat server sozlamalarida. |

`NEXT_PUBLIC_` bilan boshlanadigan qiymatlar brauzerga chiqadi, ular sir emas. Ular o'zgarsa, saytni qayta yig'ish (build) kerak.

## 2. Deploydan oldingi tekshiruv ro'yxati

- [ ] `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build` xatosiz o'tadi (GitHub Actions `CI` buni har PR'da o'zi tekshiradi).
- [ ] `pnpm audit --prod` da yuqori darajali zaiflik yo'q.
- [ ] `NEXT_PUBLIC_SITE_URL` haqiqiy domenga qo'yilgan.
- [ ] Saytdagi `TO'LDIRING` va "Namuna" belgilari haqiqiy kontent bilan almashtirilgan (`docs/content-guide.md`).
- [ ] RU/EN tarjimalar ko'rib chiqilgan.
- [ ] Avval preview (sinov) manzilida ko'rib chiqiladi, keyin production va domen.

## 3-A. Vercel

1. Repozitoriyni [Vercel](https://vercel.com)ga ulang (framework: Next.js, o'zi aniqlaydi).
2. `Settings → Environment Variables` ga 1-bo'limdagi o'zgaruvchilarni kiriting.
3. Har bir Pull Request uchun alohida preview manzil yaratiladi.

Eslatma: Vercel'ning bepul (Hobby) tarifi notijorat foydalanish uchun. Pullik kurslar sotilsa, tarif shartlarini tekshiring.

## 3-B. O'z serveringiz (Docker)

Repozitoriydagi `Dockerfile` ixcham (standalone) image yig'adi.

```bash
docker build -t kiberintellekt \
  --build-arg NEXT_PUBLIC_SITE_URL=https://<domen> \
  --build-arg NEXT_PUBLIC_WEB3FORMS_KEY=<kalit> .

docker run -d --name kiberintellekt --restart unless-stopped \
  -p 127.0.0.1:3000:3000 \
  -e NEWS_FEED_URL=https://<avtopost-manzili>/feed.json \
  kiberintellekt
```

- Konteyner root bo'lmagan foydalanuvchi bilan ishlaydi; sog'liq tekshiruvi: `GET /api/health` → `{"status":"ok"}`.
- Konteyner oldiga HTTPS'ni ta'minlaydigan teskari proksi qo'ying (Caddy yoki nginx + Let's Encrypt). Sayt `Strict-Transport-Security` sarlavhasini yuboradi, shuning uchun HTTPS majburiy.
- Railway, Render kabi platformalar `Dockerfile`ni o'zi topib yig'adi; o'zgaruvchilarni platforma sozlamalarida kiriting.
- Docker'siz: `pnpm install --frozen-lockfile && pnpm build`, so'ng `.next/static` ni `.next/standalone/.next/static` ga, `content` ni `.next/standalone/content` ga nusxalab, `node .next/standalone/server.js` (Node.js 22).

### Mavjud Docker Compose va Caddy ichiga qo'shish

Serverda boshqa saytlar bilan umumiy Compose fayli va bitta Caddy ishlayotgan bo'lsa, sayt alohida xizmat sifatida qo'shiladi va o'z portini tashqariga ochmaydi:

```yaml
  kiberintellekt:
    build:
      context: https://github.com/oxunjondurdiyev/KiberIntellekt.git#<branch>
      args:
        NEXT_PUBLIC_SITE_URL: ${KIBER_SITE_URL}
        NEXT_PUBLIC_WEB3FORMS_KEY: ${KIBER_WEB3FORMS_KEY}
    restart: unless-stopped
    environment:
      NEWS_FEED_URL: ${KIBER_NEWS_FEED_URL:-}
      SERVICES_FEED_URL: http://boshqaruv:3000/internal/kiberintellekt/xizmatlar
      SERVICES_FEED_KEY: ${KIBER_SERVICES_KEY:-}
    networks: [frontend]
    read_only: true
    tmpfs:
      - /app/.next/cache:uid=1000,gid=1000
      - /tmp
    cap_drop: [ALL]
    security_opt: ["no-new-privileges:true"]
```

```caddyfile
{$KIBER_DOMAINS} {
	encode zstd gzip
	reverse_proxy kiberintellekt:3000
}
```

- `read_only: true` bilan `/app/.next/cache` uchun `tmpfs` shart: Next.js yangiliklar keshini shu yerga yozadi.
- Build paytida server `fonts.googleapis.com` va `registry.npmjs.org` ga chiqa olishi kerak.

## 4. Yangiliklar manbai (Avtopost bilan bitta manba)

`/news` sahifasi yangiliklarni saytning o'zida saqlamaydi, tashqi lentadan o'qiydi. Shunda Avtopost nashr qilgan post saytda ham o'zi paydo bo'ladi (eng ko'pi bilan 5 daqiqa kechikish bilan).

`NEWS_FEED_URL` quyidagi shakldagi JSON qaytarishi kerak:

```json
{
  "items": [
    {
      "id": "2026-12-17-001",
      "publishedAt": "2026-12-17T09:30:00+05:00",
      "title": "Ixtiyoriy sarlavha",
      "text": "Post matni. Bir necha qatorli bo'lishi mumkin.",
      "url": "https://t.me/<kanal>/<post>",
      "platform": "Telegram"
    }
  ]
}
```

| Maydon | Majburiy | Izoh |
|---|---|---|
| `id` | ha | Takrorlanmas belgi. |
| `publishedAt` | ha | ISO sana yoki sana-vaqt. |
| `text` | ha | Oddiy satr yoki `{"uz": "...", "ru": "...", "en": "..."}` (`uz` majburiy; boshqa til bo'lmasa o'zbekchasi ko'rsatiladi). |
| `title` | yo'q | `text` bilan bir xil shaklda. |
| `url` | yo'q | Asl post havolasi, faqat `https://`. |
| `platform` | yo'q | Masalan `Telegram`, `Instagram`. |

Xavfsizlik va barqarorlik:

- Manzil faqat `https://` (yoki shu serverning o'zidagi `http://127.0.0.1`) bo'lishi mumkin.
- Matn oddiy matn sifatida chiqariladi, HTML bajarilmaydi. Noto'g'ri yozuvlar tashlab yuboriladi, qolganlari ko'rsatiladi.
- Manba 5 soniyada javob bermasa, sahifa buzilmaydi: "yuklanmadi" xabari chiqadi.
- Rasmlar hozircha ko'rsatilmaydi: rasm xosti ma'lum bo'lgach `proxy.ts` dagi CSP ro'yxatiga qo'shiladi.

Avtopost hali lenta bermasa, vaqtincha `content/news.json` ni xuddi shu shaklda qo'lda to'ldirish mumkin.

## 5. Xizmatlar manbai (boshqaruv paneli)

"Xizmatlar" sahifasi va bosh sahifadagi xizmatlar bloki ro'yxatni **Oxunjon Durdiyev boshqaruvi** panelidan oladi. Xizmat panelda qo'shilsa, tahrirlansa yoki yashirilsa, saytda eng ko'pi bilan 5 daqiqada ko'rinadi — kodni o'zgartirish va qayta yig'ish shart emas.

- Manzil: `SERVICES_FEED_URL`, kalit: `SERVICES_FEED_KEY` (so'rovda `Authorization: Bearer <kalit>`).
- Panel shu serverning Docker tarmog'ida bo'lgani uchun manzil `http://boshqaruv:3000/internal/kiberintellekt/xizmatlar`. Bu yo'l tashqaridan yopiq (Caddy 404 qaytaradi).
- `http://` faqat ichki manzillar uchun ruxsat (`localhost`, `127.0.0.1` yoki nuqtasiz Docker xizmati nomi). Tashqi manba faqat `https://`.
- Javob `content/services.json` bilan bir xil shaklda: `slug`, `icon`, `title`/`description`/`highlights` (`uz`, `ru`, `en`), `order`.
- Panel javob bermasa yoki format noto'g'ri bo'lsa, sayt ishlashda davom etadi va `content/services.json` dagi ro'yxatni ko'rsatadi (xato server logiga yoziladi).
