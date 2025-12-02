# -------------------------
# 1. Build Stage
# -------------------------
FROM node:20-alpine AS builder

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy all project files
COPY . .

# Build the Vite app for production
RUN npm run build


# -------------------------
# 2. Run Stage (Nginx)
# -------------------------
FROM nginx:1.27-alpine

# Copy production build to Nginx directory
COPY --from=builder /app/dist /usr/share/nginx/html

# Configure SPA routing
COPY <<EOF /etc/nginx/conf.d/default.conf
server {
    listen 80;
    server_name _;

    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files \$uri /index.html;
    }
}
EOF

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
