FROM node:22-alpine
WORKDIR /app
COPY package.json ./
COPY bin ./bin
RUN chmod +x ./bin/semibenchmark-mcp.mjs
ENTRYPOINT ["node", "/app/bin/semibenchmark-mcp.mjs"]
