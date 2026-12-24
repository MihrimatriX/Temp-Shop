# syntax=docker/dockerfile:1

FROM node:26-alpine AS builder
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# The app is a static export (out/), so any static file server works.
FROM nginx:alpine
# Serve the exported not-found page instead of the nginx default.
RUN sed -i "s|#error_page  *404 .*|error_page 404 /404.html;|" /etc/nginx/conf.d/default.conf \
  && grep -q "^ *error_page 404 /404.html;" /etc/nginx/conf.d/default.conf
COPY --from=builder /app/out /usr/share/nginx/html
EXPOSE 80
