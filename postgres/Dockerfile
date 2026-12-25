FROM node:24.15.0-bookworm-slim AS build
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
FROM node:24.15.0-bookworm-slim AS web-build
WORKDIR /srv/exam-platform/frontend
RUN install -d -o node -g node /srv/exam-platform/frontend
COPY --chown=node:node frontend/package*.json ./
USER node
RUN npm ci --no-audit --no-fund
COPY --chown=node:node frontend/ ./
COPY --chown=node:node ui/ ../ui/
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build
# Keep the Prisma CLI/tsx and test dependencies for the existing deployment
# and migration entrypoint. Native compilers are confined to the build stage.
FROM node:24.15.0-bookworm-slim AS runtime
WORKDIR /srv/exam-platform/postgres
RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates && rm -rf /var/lib/apt/lists/*
COPY --from=build --chown=node:node /srv/exam-platform /srv/exam-platform
COPY --from=web-build --chown=node:node /srv/exam-platform/frontend/out /srv/exam-platform/frontend/out
USER node
EXPOSE 3000 3001
