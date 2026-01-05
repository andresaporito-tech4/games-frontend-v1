# ---- STAGE 1: Build Angular ----
FROM node:20 AS build
WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build --prod

# ---- STAGE 2: NGINX ----
FROM nginx:alpine

# Copia build final do Angular
COPY --from=build /usr/src/app/dist/games-frontend/browser /usr/share/nginx/html

# Copia arquivo de configuração do NGINX
COPY docker/default.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
