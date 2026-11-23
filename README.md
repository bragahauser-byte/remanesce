# Aviva

**Moda autoral, feita de denim e de memória.**

Site e e-commerce da **Aviva** (antes chamada Remanesce). **Remanesce** agora é o nome da primeira
coleção, inspirada na pinha da araucária; a loja também traz peças novas fora da coleção.
Projeto acadêmico (Grupo 04, Design de Moda, Universidade Anhembi Morumbi).

Site no ar: https://bragahauser-byte.github.io/remanesce/

## Como rodar

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # build normal (Vercel / next start)
npm run build:pages  # export estático para o GitHub Pages (basePath /remanesce)
npm run lint
npm run imagens:aviva -- "<pasta nomes das pecas>"  # banners, peças novas e logotipo
```

Cada push na `main` publica o site no GitHub Pages pelo workflow `.github/workflows/pages.yml`.

## Onde editar

| O quê | Onde |
|---|---|
| Produtos, preços, estoques, histórias | `src/data/products.ts` |
| Looks e frases | `src/data/looks.ts` |
| Banners da home (sorteados) | `src/data/banners.ts` |
| Logotipo e monograma (vetores) | `src/components/brand/aviva-paths.ts` (gerado) |
| Textos do site, serviços, equipe, cores do manual | `src/data/copy.ts` |
| Ordem e agrupamento dos looks na galeria | `src/data/collection.ts` |
| Cores, temas e tipografia (tokens) | `src/styles/tokens.css` |
| Imagens | `public/images/` |

## Navegação

- **Início**: galeria horizontal (roda do mouse, arrastar, toque ou teclado); nome e preço aparecem no
  hover. O card voa até a página do look.
- **Look** (`/looks/[slug]`): título preso e foto, texto do look, peças com preço e tamanho, filme em
  tela cheia, próximo look e rodapé.
- **Sobre nós**: edição de revista em grade suíça, com as fotos editoriais, a lenda da Araucária (RPC)
  e o índice dos seis looks.
- **Contato**: texto da marca, canais e a gralha voando.
- **Menu**: as três páginas (Início, Sobre nós, Contato) como cartões sobre o azul #263054; a página
  atual encolhe até virar o primeiro cartão.
- **Sacola**: azul com texto branco, peças, frete por CEP, cupom e checkout simulado.
- **Raiz**: página editorial das origens, pelo rodapé.

Tipografia: PP Pangaia (títulos) e Instrument Sans (texto). Imagens novas de novembro:
`npm run imagens:novembro` (lê a pasta local `updates novembro/`).

## Roupas recortadas (frente e verso)

As 6 roupas do line-up ficam em `public/images/roupas/roupa-1` … `roupa-6`, cada uma com:

| Arquivo | O que é |
|---|---|
| `frente.jpg` / `verso.jpg` | recorte com o fundo linho (caixa da figura + 16px) |
| `frente.png` / `verso.png` | mesmo recorte com fundo transparente (usado no carrossel 3D) |
| `frente.webp` / `verso.webp` | versão otimizada com transparência, largura nativa |
| `frente-160.webp` / `verso-160.webp` | miniatura com 160px de largura |

Para refazer tudo a partir de `public/images/lineup/` (por exemplo, se o line-up for trocado por
uma versão em resolução maior com os mesmos seis looks lado a lado):

```bash
npm run recortar
```

O script `scripts/recortar-roupas.mjs` (com `sharp`) acha cada figura pelo perfil de colunas,
separa figuras quase encostadas pelo vale de menor tinta e remove o fundo por preenchimento a
partir das bordas, mais os vãos internos (entre pernas e braços), com a borda descontaminada do
linho para não deixar halo.

### Fotos das peças

As fotos de estúdio ficam em `modelos e roupas/<look>/` (fora do git). Para gerar as versões do site
(`public/images/pecas/`, Sugar apple, pássaro e imagem de compartilhamento):

```bash
npm run imagens
```

## Estrutura

```
PROMPT.md             especificação (v2)
CLAUDE.md             contexto permanente
docs/                 briefing e conceito da equipe
public/images/        line-up, roupas recortadas, ilustrações
scripts/              recorte das roupas e build do Pages
src/app/              páginas
src/components/       layout (header, menu, transições), home, look, page, checkout, marca
src/data/             catálogo e textos
src/lib/              sacola, pedidos, checkout, utilidades
```

As referências visuais da FARM Rio usadas na direção de arte (`organizacao imagens/`) ficam só
na máquina da equipe e não entram no repositório.

## Créditos

Conceito e line-up: equipe Remanesce. Projeto acadêmico: marca, preços, parcerias e números são
exemplos.
