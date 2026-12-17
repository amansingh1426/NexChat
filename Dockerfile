FROM node:22-bookworm-slim
WORKDIR /app
COPY backend/ backend/
COPY frontend/ frontend/
RUN npm ci --prefix backend --omit=dev && npm ci --prefix frontend && npm run build --prefix frontend
WORKDIR /app/backend
ENV NODE_ENV=production
USER node
EXPOSE 3000
CMD ["node","src/server.js"]
