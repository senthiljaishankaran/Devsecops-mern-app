FROM node:24

WORKDIR /usr/src/mern-backend-app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3002

CMD ["npm", "start"]
