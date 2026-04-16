# ---------- Build stage ----------
FROM node:20-alpine AS builder

WORKDIR /app

# copiar package
COPY package*.json ./

# instalar dependencias
RUN npm install

# copiar codigo
COPY . .

# compilar proyecto
RUN npm run build


# ---------- Runtime stage ----------
FROM nginx:alpine

# borrar config default
RUN rm -rf /usr/share/nginx/html/*

# copiar build generado por vite
COPY --from=builder /app/dist /usr/share/nginx/html

# copiar config nginx
COPY config/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]