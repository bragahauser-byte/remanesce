# CLAUDE.md — Remanesce

Contexto permanente para o Claude Code. A especificação completa está em `PROMPT.md` (v2; a direção de arte atual é a v4, abaixo).

## Projeto
Site + e-commerce funcional da marca **Aviva** (rebrand de nov/2026; antes a marca se chamava Remanesce).
**Remanesce** é o nome da primeira COLEÇÃO (tema: pinha da araucária). Há peças novas fora da coleção.
Projeto acadêmico.

## Atualização de dezembro (01/dez/2026) — vale sobre a v5 abaixo
- Imagens por IA saíram. Fotos reais da campanha geradas por `npm run imagens:dezembro -- "<Desktop/AVIVA>"`
  (`scripts/preparar-dezembro.mjs`): `public/images/pecas/<look>/<N>-{800,1600}.webp` (N = número do arquivo
  da equipe; pasta = slug do look) e `src/data/remanesce-fotos.ts` (fotos de cada peça e de cada conjunto).
- Peça da coleção: fotos da pasta dela, depois frente e segunda vista do look (`backLabel` em `data/looks.ts`).
  Filme do look = duas fotos verticais lado a lado (`film.poster` + `film.pair`).
- Banners: séries separadas `desktopBanners` (4, 1920 × 1080) e `mobileBanners` (7, 1080 × 1920); o logotipo
  AVIVA já vem na arte (o hero não desenha outro). Tela em pé usa a série de celular.
- Preços da coleção = tabela oficial de dez/2026. Shorts Cora com as fotos corrigidas (sem a manga).
- Sobre nós: a reportagem da novela saiu inteira; o texto da marca é o do `AVIVA.docx` (`aboutText`); o
  "O cuidado" mostra os mockups das etiquetas (`public/images/sobre/etiqueta-*.webp`, do `tg aviva.pdf`).

## Direção de arte (v5 · Aviva, 23/nov/2026) — vale sobre a v4 abaixo
- Inspiração: zara.com/br (home em telas, grade, menu do app) e o header da Givenchy (pasta
  `materiais aviva/update header`, local). Telas da equipe no Figma `lrJ5Gvg5YJz9SnhVoVXYg8`, página "site".
- Header (`components/layout/header.tsx`): MENU · REMANESCE · NOVIDADES à esquerda, monograma AV no
  centro (abaixo da linha no desktop), BUSCA · SACOLA · CONTA à direita; no celular, ícones finos de 1 px
  (`components/icons/fine.tsx`). Transparente sobre o banner da home e sobre a metade cinza da peça;
  branco no resto; azul na sacola (AVIVA + FECHAR); etapas no checkout. Medidas em `--header-h`, `--bar-top`,
  `--mark-h`, `--mark-top` (tokens.css).
- Logotipo: `components/brand/aviva.tsx` (AvivaMark, AvivaWordmark, AvivaLogo), vetores gerados de
  `branding/*.svg` por `npm run imagens:aviva`. O V do monograma usa `--logo-red`. A fruta (Sugar apple) saiu.
- Home: banner sorteado (`data/banners.ts`, 7 fotos, versão celular), fileira dos looks, telas de produto
  (`FeaturePanel`) e grades. Rotas novas: `/pecas` (filtros ?colecao= e ?categoria=), `/produto/[slug]`
  (split Givenchy, cores com `?cor=`), `/busca`, `/favoritos`, `/conta` (login simulado). Menu estilo Zara
  (`components/layout/menu.tsx`): abas Remanesce · Novidades · Peças · Aviva.
- Catálogo (`data/products.ts`): 13 peças da coleção com nomes e preços da ficha da equipe e 18 peças novas
  (`produtos novos.txt`), com cores (`colors`). Looks renomeados pela ficha: a pasta `bractea` é o look
  **Gralha** e a pasta `gralha` é o look **Pinha** (campo `folder` em `data/looks.ts`).
- A sacola guarda a cor (`CartLine.color`). Paleta: branco, preto #0D0D0D, azul #263054, vermelho pinhão #A23E26.

## Direção de arte (v4, novembro de 2026)
- Telas de referência da equipe em `updates novembro/` (pasta local, fora do git): HOME, HOME - HOVER
  MOUSE, MENU, PRODUTO e PRODUTO SCROLL 1–5, SACOLA, CONTATO. Prancha de 1728 × 1117. Interação
  estudada no **brandonyasin.com** (menu, câmera, rolagem horizontal).
- Três páginas no menu: **Início** (galeria horizontal), **Sobre nós** (`/sobre`, edição de revista) e
  **Contato** (`/contato`). Raiz (`/raiz`), sacola, checkout, pedido, passaporte e marca ficam fora do
  menu (o rodapé leva a Raiz e à marca). Cada look abre em `/looks/[slug]`.
- Grade: 14 colunas no desktop com margem e gap de 24 px (`--pad`, `--gap` em `styles/tokens.css`);
  6 colunas no celular (16/12). `--card-w`/`--card-h` = card da vitrine (596 × 719 na prancha), usado no
  início, no menu (pôsteres) e no contato.
- Tipografia (regra da equipe, nov/2026): **PP Pangaia** (títulos, nomes das peças, pôsteres do menu,
  colunas do rodapé) e **Instrument Sans** no resto. Escala única em `:root` de `styles/tokens.css`
  (caption 12 · label 12/0.08em/500 · small 14 · body 16 · lead 20 · title 24 · display-s/m/l/xl/2xl/3xl
  fluidos de 390 a 1440). Usar os utilitários `t-caption`, `label`, `t-small`, `t-body`, `t-lead`,
  `t-title`, `display-*` (ou `text-12/14/16/20/24/32/48/64/96/120/160`, que apontam para os mesmos
  tokens). Nada de tamanho solto em px/rem/clamp. Cores do texto: `text-primary`, `text-secondary`,
  `text-muted`, `text-inverse`, `text-inverse-secondary`, `text-accent`.
- Movimento na tipografia: só fade (in/out) com ease in-out; nada de texto subindo, rolando ou letra
  por letra. Imagens podem ter máscara, parallax e zoom.
- Header (`components/layout/header.tsx`): logotipo com 2,5× a altura das maiúsculas da navegação
  (`--logo-h`: 24 px no celular com nav small, 28 no tablet com body, 44 no desktop com title, o mesmo
  317 × 44 da prancha); o alto das maiúsculas alinha com o alto do logotipo (`text-box` recortado).
  Nas páginas brancas que rolam (look, Sobre nós, Contato…) o header ganha fundo branco ao rolar;
  na sacola, fundo azul. Nos looks e na sacola aparece FECHAR (volta à página anterior).
- Foto grande do look: `--hero-h`/`--hero-w` (proporção entre 0,66 e 0,82, alinhada à direita) para a
  foto quadrada nunca cortar cabeça ou pés; o filme usa a proporção do próprio quadro.
- Menu (`components/layout/menu.tsx`), como no brandonyasin: cada cartão é a tela inteira em escala
  UNIFORME com clip-path no canto de cima à esquerda (nada estica). A página atual é sempre o primeiro
  cartão; ao abrir, o `#stage` real encolhe pela mesma conta e se dissolve no pôster. Escolher ou fechar
  = movimento de câmera (a fileira inteira se aproxima até o cartão ocupar a tela). Curva expo.inOut.
  Fileira rola com roda/arraste/toque. Os contêineres usam `overflow: clip` (o foco não pode rolá-los).
- Início: cards rentes ao pé; nome e "a partir de" sobem no hover (sempre visíveis no toque); parallax
  dentro das fotos. Card → look: a imagem voa até a foto da página (`lib/store/flight.ts`).
- Look: título preso à esquerda, foto nas colunas 8–14 (frente/costas), texto longo (`manifesto` em
  `data/looks.ts`) que acende palavra por palavra, peças alternando em telas inteiras, filme em tela
  cheia (`film.poster`; quando houver vídeo, preencher `film.video` com o .mp4) e rodapé branco.
- Movimento por rolagem: `components/motion/scroll-motion.tsx` (atributos `data-reveal`,
  `data-parallax`, `data-zoom`, `data-words`), sempre com `prefers-reduced-motion`.
- Sacola (`surface-azul`, #263054): "Sua seleção", peça sobre branco nas colunas 1–3, Editar/Remover,
  quadro QTD, gralha pousada no último fio, total e COMPRAR no eixo do texto.
- Imagens novas: `npm run imagens:novembro` (`scripts/preparar-novembro.mjs`) gera
  `public/images/sobre/frame-1…9`, `pecas/<look>/filme-1600|2400` e `marca/bird-flying.webp`.
  Quadros dos filmes: 1 Bráctea, 2 Semente, 3 Curiaçu, 4 Raiz, 5 Guacira, 6 Gralha.
- Ordem da vitrine em `data/collection.ts` (`showcase`): Raiz, Semente, Curiaçu, Guacira, Bráctea, Gralha.
- O vermelho aparece por baixo/por dentro, nunca como fundo de seção. Sem bege: fundos brancos ou azul.

## Fontes de verdade
`PROMPT.md` · `docs/conceito.md` · `docs/briefing.md` · `organizacao imagens/` · `public/images/`

## Regras rápidas
- Conteúdo em pt-BR; código em inglês. Preços e textos em `src/data/`.
- O vermelho aparece por baixo/por dentro, nunca como fundo de seção.
- `prefers-reduced-motion` em toda animação; 3D com fallback.
- `npm run build` e `npm run lint` antes de cada commit; olhar em 360/390/768/1280/1440/1920px.
- Nunca salvar dados de cartão. Pagamento simulado (Stripe só em modo teste, opcional).
- Não apagar `docs/`, `public/images/`, `organizacao imagens/`, `PROMPT.md`, `CLAUDE.md`.
