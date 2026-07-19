FROM node:24

WORKDIR /usr/src/mern-frontend-app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
