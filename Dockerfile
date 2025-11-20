FROM node:18

WORKDIR /app

# Copiamos package.json Y package-lock.json (si existe)
COPY package*.json ./

# Instalamos dependencias
RUN npm install

# Creamos carpeta node_modules para evitar conflictos con volúmenes
RUN mkdir -p /app/node_modules

# Copiamos el proyecto
COPY . .

EXPOSE 8080

CMD ["node", "server.js"]
