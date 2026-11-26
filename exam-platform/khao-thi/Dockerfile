FROM node:24-alpine
WORKDIR /srv
COPY --chown=node:node ui/ ./ui/
COPY --chown=node:node shared/ ./shared/
COPY --chown=node:node khao-thi/*.mjs ./khao-thi/
COPY --chown=node:node khao-thi/public/ ./khao-thi/public/
USER node
EXPOSE 3000
CMD ["node", "khao-thi/server.mjs"]
