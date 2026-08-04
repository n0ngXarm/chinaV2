# node 22.23.1 / Alpine; digest verified from the local image store.
FROM node:22-alpine@sha256:16e22a550f3863206a3f701448c45f7912c6896a62de43add43bb9c86130c3e2 AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY index.html ./
COPY src ./src
COPY public ./public
COPY vite.config.js postcss.config.js tailwind.config.js ./
ARG VITE_GROUP_ID
ARG VITE_BASE_PATH
ARG VITE_API_URL
ENV VITE_GROUP_ID=$VITE_GROUP_ID
ENV VITE_BASE_PATH=$VITE_BASE_PATH
ENV VITE_API_URL=$VITE_API_URL
RUN npm run build

# nginx 1.27.5 / Alpine; digest verified from the local BuildKit cache.
FROM nginx:1.27-alpine@sha256:65645c7bb6a0661892a8b03b89d0743208a18dd2f3f17a54ef4b76fb8e2f2a10
COPY nginx.conf /etc/nginx/conf.d/default.conf
ARG VITE_BASE_PATH
ARG VITE_GROUP_ID
ENV APP_BASE_PATH=$VITE_BASE_PATH
RUN if [ "$VITE_GROUP_ID" = "0" ]; then direct_entry="/central/"; else direct_entry="/home/"; fi \
  && sed -i \
    -e "s|__BASE_PATH__|${VITE_BASE_PATH}|g" \
    -e "s|__DIRECT_ENTRY_PATH__|${direct_entry}|g" \
    /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html${VITE_BASE_PATH}
RUN cp /usr/share/nginx/html${VITE_BASE_PATH}/index.html /usr/share/nginx/html/index.html && chmod -R a+rX /usr/share/nginx/html
HEALTHCHECK --interval=15s --timeout=3s --start-period=10s --retries=5 \
  CMD wget -q -O /dev/null "http://127.0.0.1${APP_BASE_PATH}/" || exit 1
EXPOSE 80
