FROM node:24

WORKDIR /usr/src/cloud-scaffold-backend

COPY package.json package-lock.json ./

# Default keeps TLS verification on. Corp networks with SSL inspection can build with:
# docker compose build --build-arg NPM_STRICT_SSL=false
ARG NPM_STRICT_SSL=true
RUN npm ci --no-audit --no-fund --strict-ssl=${NPM_STRICT_SSL}

COPY . .
RUN chown -R node:node /usr/src/cloud-scaffold-backend
USER node

EXPOSE 3002

CMD ["npm", "start"]
