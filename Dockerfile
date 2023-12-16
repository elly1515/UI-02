FROM node:16.13-buster-slim

RUN apt-get update && apt-get install -y python3 build-essential

WORKDIR /app
COPY package*.json /app/
RUN npm install
COPY . /app
RUN npm run build


FROM node:16.13-buster-slim

WORKDIR /app
RUN npm install -g next@12.1.6 sharp
COPY --from=0 /app/node_modules /app/node_modules
COPY --from=0 /app/public /app/public
COPY --from=0 /app/.next /app/.next

EXPOSE 3000

ENTRYPOINT ["next", "start"]