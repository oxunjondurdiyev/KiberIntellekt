# syntax=docker/dockerfile:1
# KiberIntellekt sayti uchun ko'p bosqichli image (Next.js standalone chiqishi).
# Yig'ish:  docker build -t kiberintellekt --build-arg NEXT_PUBLIC_SITE_URL=https://<domen> .
# Ishga tushirish: docker run -p 3000:3000 -e NEWS_FEED_URL=... kiberintellekt

FROM node:22-alpine AS base
RUN corepack enable

FROM base AS deps
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# NEXT_PUBLIC_* qiymatlari build paytida JavaScript'ga yoziladi (sir emas,
# brauzerda ko'rinadi), shuning uchun ular build argumenti sifatida beriladi.
ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_WEB3FORMS_KEY
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_WEB3FORMS_KEY=$NEXT_PUBLIC_WEB3FORMS_KEY \
    NEXT_TELEMETRY_DISABLED=1
RUN pnpm build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0
# Root bo'lmagan foydalanuvchi
USER node
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
# JSON kontent ish vaqtida fayldan o'qiladi
COPY --from=builder --chown=node:node /app/content ./content
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/api/health || exit 1
CMD ["node", "server.js"]
