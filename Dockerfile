FROM node:20-alpine

WORKDIR /app

# T-11: ffmpeg extrai áudio de vídeo; yt-dlp baixa YouTube/Vimeo para transcrição por link.
# O yt-dlp do apk fica meses atrás e o YouTube muda toda semana: instalamos a
# versão do PyPI a cada build (com yt-dlp-ejs, que resolve os desafios JS
# usando o Node da própria imagem — ver --js-runtimes node em services/urlfetch.js).
RUN apk add --no-cache ffmpeg python3 py3-pip \
 && pip install --no-cache-dir --break-system-packages -U "yt-dlp[default]" \
 && yt-dlp --version

COPY package*.json ./

RUN npm ci --omit=dev

COPY . .

RUN mkdir -p uploads

# Versão exibida em /api/health (preenchida pelo deploy com o commit).
ARG GIT_SHA=dev
ENV GIT_SHA=${GIT_SHA}

EXPOSE 3000

ENV NODE_ENV=production
ENV PORT=3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=25s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||3000)+'/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "server.js"]
