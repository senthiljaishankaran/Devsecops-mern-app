FROM node:24

WORKDIR /usr/src/mern-frontend-app

COPY package.json package-lock.json ./

# Default keeps TLS verification on. Corp networks with SSL inspection can build with:
# docker compose build --build-arg NPM_STRICT_SSL=false
ARG NPM_STRICT_SSL=true
RUN npm ci --no-audit --no-fund --strict-ssl=${NPM_STRICT_SSL}

COPY . .
RUN chown -R node:node /usr/src/mern-frontend-app
USER node

EXPOSE 3000

CMD ["npm", "start"]
