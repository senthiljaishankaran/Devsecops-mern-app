FROM node:24

WORKDIR /usr/src/mern-frontend-app

COPY package.json package-lock.json ./

# Host SSL inspection (common on Windows corp networks) breaks npm's default
# certificate checks inside this image. Disable strict-ssl for the install only.
RUN npm ci --no-audit --no-fund --strict-ssl=false

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
