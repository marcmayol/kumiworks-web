FROM node:22-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY server.mjs contact.mjs ./
USER node
ENV PORT=3000 SITE_DIR=/site
EXPOSE 3000
CMD ["node", "server.mjs"]
