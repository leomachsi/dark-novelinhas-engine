FROM node:22-alpine
WORKDIR /app
COPY package.json package-lock.json* ./
COPY apps/api/package.json apps/api/
COPY packages/core/package.json packages/core/
COPY packages/secrets/package.json packages/secrets/
COPY packages/metrics/package.json packages/metrics/
RUN npm install --workspaces --if-present
COPY . .
RUN npm run build --workspace=@dark-novelinhas/api
EXPOSE 3000
CMD ["node", "apps/api/dist/index.js"]
