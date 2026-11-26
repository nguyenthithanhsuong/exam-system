FROM node:24-alpine
WORKDIR /srv
COPY --chown=node:node ui/ ./ui/
COPY --chown=node:node shared/ ./shared/
COPY --chown=node:node thi/*.mjs ./thi/
COPY --chown=node:node thi/public/ ./thi/public/
USER node
EXPOSE 3001
CMD ["node", "thi/server.mjs"]
