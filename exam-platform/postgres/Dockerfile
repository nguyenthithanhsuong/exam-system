FROM node:24.15.0-bookworm-slim
WORKDIR /srv/exam-platform/postgres
RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates python3 make g++ && rm -rf /var/lib/apt/lists/*
COPY postgres/package*.json ./
# A lockfile must be generated/verified on the first real install; thereafter use npm ci.
RUN if [ -f package-lock.json ]; then npm ci --no-audit --no-fund; else npm install --no-audit --no-fund; fi
COPY --chown=node:node postgres/ ./
COPY --chown=node:node khao-thi/ ../khao-thi/
COPY --chown=node:node thi/ ../thi/
COPY --chown=node:node ui/ ../ui/
COPY --chown=node:node shared/ ../shared/
RUN KHAO_THI_DATABASE_URL=postgresql://build:build@localhost:5432/build THI_DATABASE_URL=postgresql://build:build@localhost:5432/build npm run db:generate && chown -R node:node /srv/exam-platform
USER node
EXPOSE 3000 3001
