FROM node:trixie-slim

WORKDIR /usr/src/app

RUN apt-get update -y

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 5173

CMD ["npm","run","dev","--","--host"]