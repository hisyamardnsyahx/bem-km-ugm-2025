FROM node:22-alpine

WORKDIR /app

COPY package.json ./
RUN npm install
RUN npm i -g @nestjs/cli prisma

COPY . .

RUN npm run prisma:generate
RUN npm run build

CMD ["npm", "run", "start"]