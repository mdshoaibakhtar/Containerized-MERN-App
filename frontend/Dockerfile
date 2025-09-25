# ---------- Stage 1: Build React App ----------
FROM node:20-alpine AS build   
# << change here to node:20-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build   # This generates /app/build

# ---------- Stage 2: Serve App with Nginx ----------
FROM nginx:alpine
RUN rm -rf /usr/share/nginx/html/*
COPY --from=build /app/dist /usr/share/nginx/html  
# for Vite builds use /dist
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
