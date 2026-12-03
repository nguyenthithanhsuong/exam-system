FROM node:24.15.0-bookworm-slim
WORKDIR /srv/exam-platform/postgres
RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates python3 make g++ && rm -rf /var/lib/apt/lists/* \
    && install -d -o node -g node /srv/exam-platform/postgres
# Install and generate as the runtime user. Never recursively chown node_modules.
COPY --chown=node:node postgres/package*.json ./
USER node
RUN npm ci --no-audit --no-fund
COPY --chown=node:node postgres/ ./
COPY --chown=node:node khao-thi/ ../khao-thi/
COPY --chown=node:node thi/ ../thi/
COPY --chown=node:node ui/ ../ui/
COPY --chown=node:node shared/ ../shared/
RUN KHAO_THI_DATABASE_URL=postgresql://build:build@localhost:5432/build THI_DATABASE_URL=postgresql://build:build@localhost:5432/build npm run db:generate
EXPOSE 3000 3001
