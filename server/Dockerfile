FROM node:24-alpine AS build
WORKDIR /app

# package*.json primero para que la capa del npm ci se cachee.
COPY package*.json ./
RUN npm ci

COPY tsconfig.json ./
COPY src ./src
# Valida el contenido (referencias de habilidades a pasos) y compila.
RUN npm run check && npm run build

FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production

COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY --from=build /app/dist ./dist

USER node
EXPOSE 4000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:4000/api/health || exit 1

CMD ["node", "dist/index.js"]
