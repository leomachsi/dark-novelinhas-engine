FROM node:22-alpine
# FFmpeg (CPU-only) para montagem dos vídeos 1080x1920.
RUN apk add --no-cache ffmpeg
WORKDIR /app
COPY package.json package-lock.json* ./
COPY apps/worker/package.json apps/worker/
COPY packages/core/package.json packages/core/
COPY packages/adapters/package.json packages/adapters/
COPY packages/media/package.json packages/media/
COPY packages/metrics/package.json packages/metrics/
COPY packages/seo/package.json packages/seo/
RUN npm install --workspaces --if-present
COPY . .
RUN npm run build --workspace=@dark-novelinhas/worker
CMD ["node", "apps/worker/dist/index.js"]
