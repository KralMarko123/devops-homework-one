# BUILD STAGE

FROM node:24-alpine3.24 AS builder
WORKDIR /usr/src/app

COPY package.json ./
COPY package-lock.json ./

RUN npm ci --omit=dev
COPY . .

# RUN STAGE

FROM alpine:3.24 AS runner
RUN apk add --no-cache nodejs && addgroup -S node && adduser -S -G node node
WORKDIR /usr/src/app

COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/app.mjs ./

USER node 
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "./app.mjs"]