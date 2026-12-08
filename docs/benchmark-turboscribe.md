# Benchmark — como o TurboScribe transcreve links (08/12/2026)

Engenharia reversa **pelo lado do cliente** (navegador logado, conta gratuita),
com o vídeo de teste `youtube.com/watch?v=a266oQWv7FQ` (1min38, PT-BR, só tem
legenda **automática** no YouTube). Nada do servidor deles foi acessado.
Legenda: **[obs]** observado · **[inf]** inferência · **[?]** desconhecido.

## Conclusão em uma frase

O TurboScribe **não usa a legenda do YouTube**: o servidor dele baixa o áudio,
converte para MP3 ~64 kbps, guarda em object storage e roda o mesmo pipeline de
um upload comum (Whisper). Para o YouTube não bloquear, o servidor precisa de
IP "limpo" (proxy residencial ou equivalente). Não há cookie de usuário.

## Evidências

| # | Fato | Tipo |
|---|---|---|
| 1 | "Importar de link" abre um formulário próprio (`media-url`) que aceita YouTube, Dropbox, Google Drive, Facebook, Vimeo, X e URL direta de áudio/vídeo | obs |
| 2 | Enquanto importa mostra "IMPORTANDO… 19%"; o navegador **não fez nenhuma requisição** a `youtube.com` nem `googlevideo.com` → o download é no servidor | obs |
| 3 | Ao terminar, o link vira um "arquivo" igual a um upload (handle com `provider: b2-us-east`, `mime`, `size`, `duration`, `name`) → guardado no Backblaze B2 e reaproveita o fluxo de upload | obs |
| 4 | O handle também carrega o IP público de quem enviou → marcam o envio pelo IP do cliente (antiabuso/limite) | obs / inf |
| 5 | "Baixar áudio" = `…/<id>.mp3`, **781 kB para 97 s** ≈ 64 kbps → só áudio, comprimido | obs |
| 6 | Texto **completamente diferente** da legenda automática do YouTube, com pontuação e frases certas ("Somos a lei", "Sou o reality show, o catalisador") onde a legenda erra ("não somos alérgica", "fim da Varig") → ASR próprio | obs |
| 7 | Lista de idiomas = a do Whisper (inclui Bashkir, Lingala, Havaiano, Latim…) e a opção "Transcrever para inglês" (o Whisper só traduz *para* inglês) → Whisper (large) | inf |
| 8 | Erros típicos de Whisper em música/efeitos ("Vamos caçar-se", "me deixar falto") | inf |
| 9 | ~60 s do clique em Transcrever até o texto pronto, para 1min38 (modo Baleia) | obs |
| 10 | Como contornam o bloqueio anti-robô do YouTube | **?** (não dá para ver do cliente; o mercado usa pool de proxies residenciais) |

## Funcionalidades vistas (para paridade)

- **Modos:** Chita (rápido) · Golfinho (equilibrado) · Baleia (precisão). Equivalem aos nossos Base / Pro / Max.
- **Opções:** reconhecer locutores · transcrever para inglês · **"Restaurar áudio"** (IA remove ruído, "só como último recurso").
- **Tela da transcrição:** player com velocidade de 0,5× a 3×, clique na frase → toca a partir dali, mostrar/ocultar carimbos de tempo, editar transcrição, baixar áudio, traduzir para 134+ idiomas.
- **Exportar:** PDF, DOCX, TXT e **SRT com segmentação configurável** (máx. palavras, máx. segundos, máx. caracteres por segmento, "nova frase sempre abre segmento").
- **Organização:** pastas, "Sem categoria", busca em transcrições, gravar no navegador.
- **Plano:** grátis = 3 transcrições/dia (30 min); ilimitado = 10 h / 5 GB por arquivo, 50 arquivos de uma vez, prioridade.

## O que isso muda no Falou.ai

1. **YouTube sem cookies (T-40).** Copiar a arquitetura: o download do link
   sai do servidor por um **proxy residencial** (`YTDLP_PROXY` já existe em
   `services/urlfetch.js`), baixando **só o áudio** (`bestaudio[abr<=70]`, Opus/M4A
   ~0,5 MB/min). Com a Apify (que já temos), dá para usar o Apify Proxy grupo
   `RESIDENTIAL` como `YTDLP_PROXY`, ou um actor que devolve o áudio num link e o
   Falou baixa de lá. Custo estimado de banda: ~30 MB por hora de áudio (conferir o
   preço por GB no plano da Apify antes de ligar). A legenda do YouTube serve no
   máximo como **prévia instantânea**, nunca como transcrição final: a de teste
   veio ruim demais.
2. **Progresso da importação** na UI ("Importando… 19%"), em vez de spinner.
3. **SRT com segmentação configurável** (T-41): máx. palavras / segundos /
   caracteres por segmento e quebra por frase.
4. **Mais fontes de link:** Google Drive, Dropbox e URL direta (o yt-dlp já cobre
   Vimeo, Facebook e X).
5. **"Restaurar áudio"** como opção explícita, só para áudio ruim (a gente já
   pré-processa com ffmpeg; virar um toggle custa pouco).
