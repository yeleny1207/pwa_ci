FROM nginx:alpine

# Copiamos toda la salida de la compilación
COPY dist/laboratorio-pwa /usr/share/nginx/html

# Copiamos la configuración personalizada de Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Exponemos el puerto 8081
EXPOSE 8081