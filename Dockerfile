FROM node:26-slim

WORKDIR /usr/local/app
COPY . ./
RUN npm ci
RUN npm run build
EXPOSE 3000
CMD ["node", "dist/app.js"]
