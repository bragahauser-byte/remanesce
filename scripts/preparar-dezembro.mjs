// Atualização de dezembro (dez/2026): troca as imagens feitas por IA pelas fotos reais da equipe.
// Uso: node scripts/preparar-dezembro.mjs "C:/Users/.../Desktop/AVIVA"
//  - coleção remanesce/<conjunto>/<peça preço>/(N).jpeg → public/images/pecas/<look>/N-{800,1600}.webp
//    e src/data/remanesce-fotos.ts (quais fotos são de cada peça e de cada conjunto, na ordem da pasta)
//  - banner/computador e banner/celular → public/images/banner/ (as duas versões são séries diferentes)
//  - atualização shorts cora → public/images/novas/shorts-cora-<cor>-{800,1600}.webp (fotos sem a manga)
//  - og.jpg a partir do banner de computador
// As fotos não são recortadas nem esticadas: só giradas pela orientação da câmera e reduzidas.
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const src = process.argv[2];
if (!src || !existsSync(join(src, "coleção remanesce"))) {
  console.error('Informe a pasta AVIVA: node scripts/preparar-dezembro.mjs "<Desktop/AVIVA>"');
  process.exit(1);
}

const fresh = (p) => {
  rmSync(p, { recursive: true, force: true });
  mkdirSync(p, { recursive: true });
  return p;
};
const plain = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const byNumber = (a, b) => Number(a.match(/\d+/)?.[0] ?? 0) - Number(b.match(/\d+/)?.[0] ?? 0);
const isPhoto = (f) => /\.(jpe?g|png)$/i.test(f);

/* ------------------------------------------------- coleção Remanesce */
// Pasta do conjunto → look; subpasta (nome da peça + preço) → slug da peça em data/products.ts.
const conjuntos = [
  { match: "conjunto raiz", look: "raiz" },
  { match: "conjunto curiacu", look: "curiacu" },
  { match: "conjunto gralha", look: "gralha" },
  { match: "conjunto guacira", look: "guacira" },
  { match: "conjunto pinha", look: "pinha" },
  // O vestido é o look inteiro: a pasta dele vale pelo conjunto e pela peça.
  { match: "vestido semente", look: "semente", piece: "vestido-semente" },
];
const pecas = [
  ["jaqueta raiz", "jaqueta-raiz"],
  ["cropped raiz", "cropped-raiz"],
  ["calca raiz", "calca-raiz"],
  ["cropped curiacu", "cropped-curiacu"],
  ["calca curiacu", "calca-curiacu"],
  ["cropped gralha", "cropped-gralha"],
  ["saia gralha", "saia-gralha"],
  ["cropped guacira", "cropped-guacira"],
  ["bermuda guacira", "bermuda-guacira"],
  ["cropped pinha", "cropped-pinha"],
  ["saia pinha", "capa-saia-pinha"],
];

const colecao = join(src, "coleção remanesce");
const pecasOut = fresh("public/images/pecas");
const fotos = { looks: {}, pecas: {} };
const written = new Set();

async function photo(file, look) {
  const id = file.match(/\((\d+)\)/)?.[1];
  if (!id) throw new Error(`Foto sem número: ${file}`);
  const key = `${look}/${id}`;
  if (!written.has(key)) {
    written.add(key);
    mkdirSync(join(pecasOut, look), { recursive: true });
    const img = sharp(file).rotate();
    for (const [w, q] of [[800, 80], [1600, 82]]) {
      await img.clone().resize({ width: w, withoutEnlargement: true }).webp({ quality: q }).toFile(join(pecasOut, look, `${id}-${w}.webp`));
    }
  }
  return id;
}

for (const dir of readdirSync(colecao)) {
  const conj = conjuntos.find((c) => plain(dir).startsWith(c.match));
  if (!conj) throw new Error(`Pasta sem conjunto conhecido: ${dir}`);
  const base = join(colecao, dir);
  const own = readdirSync(base).filter(isPhoto).sort(byNumber);
  fotos.looks[conj.look] = [];
  for (const f of own) fotos.looks[conj.look].push(await photo(join(base, f), conj.look));
  if (conj.piece) fotos.pecas[conj.piece] = [...fotos.looks[conj.look]];

  for (const sub of readdirSync(base, { withFileTypes: true }).filter((d) => d.isDirectory())) {
    const hit = pecas.find(([name]) => plain(sub.name).startsWith(name));
    if (!hit) throw new Error(`Peça desconhecida: ${dir}/${sub.name}`);
    const files = readdirSync(join(base, sub.name)).filter(isPhoto).sort(byNumber);
    fotos.pecas[hit[1]] = [];
    for (const f of files) fotos.pecas[hit[1]].push(await photo(join(base, sub.name, f), conj.look));
  }
}
const missing = pecas.filter(([, slug]) => !fotos.pecas[slug]);
if (missing.length) throw new Error(`Peças sem pasta: ${missing.map(([n]) => n).join(", ")}`);

writeFileSync(
  "src/data/remanesce-fotos.ts",
  "// Gerado por scripts/preparar-dezembro.mjs a partir de \"Desktop/AVIVA/coleção remanesce\". Não editar à mão.\n" +
    "// Números das fotos (arquivo \"(N).jpeg\" da equipe), na ordem da pasta. Arquivos em public/images/pecas/<look>/.\n\n" +
    `export const lookPhotos: Record<string, string[]> = ${JSON.stringify(fotos.looks, null, 2)};\n\n` +
    `export const piecePhotos: Record<string, string[]> = ${JSON.stringify(fotos.pecas, null, 2)};\n`,
);
console.log(`coleção: ${written.size} fotos, ${Object.keys(fotos.pecas).length} peças`);

/* ------------------------------------------------------------ banners */
// Computador (1920 × 1080) e celular (1080 × 1920) são séries diferentes: cada uma com sua numeração.
const bannerOut = fresh("public/images/banner");
const desk = readdirSync(join(src, "banner", "computador")).filter(isPhoto).sort(byNumber);
for (const [i, f] of desk.entries()) {
  const img = sharp(join(src, "banner", "computador", f));
  await img.clone().resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 84 }).toFile(join(bannerOut, `desktop-${i + 1}-1920.webp`));
  await img.clone().resize({ width: 1440, withoutEnlargement: true }).webp({ quality: 82 }).toFile(join(bannerOut, `desktop-${i + 1}-1440.webp`));
  console.log(`banner computador ${i + 1} ← ${f}`);
}
const mob = readdirSync(join(src, "banner", "celular")).filter(isPhoto).sort(byNumber);
for (const [i, f] of mob.entries()) {
  await sharp(join(src, "banner", "celular", f)).resize({ width: 1080, withoutEnlargement: true }).webp({ quality: 84 }).toFile(join(bannerOut, `mobile-${i + 1}.webp`));
  console.log(`banner celular ${i + 1} ← ${f}`);
}

// Imagem de compartilhamento (1200 × 630) a partir do banner de computador do Vestido Semente.
await sharp(join(src, "banner", "computador", desk[2]))
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile("public/images/og.jpg");

/* -------------------------------------------------------- Shorts Cora */
// Fotos corrigidas (sem a manga da jaqueta). As cores à venda são as três lisas.
const cora = join(src, "atualização shorts cora");
const coraFiles = readdirSync(cora).filter(isPhoto);
const coraColors = { verde: "Título10_", vermelho: "Título13_", azul: "Título16_" };
const novasOut = "public/images/novas";
for (const f of readdirSync(novasOut).filter((f) => f.startsWith("shorts-cora-"))) rmSync(join(novasOut, f));
for (const [cor, tag] of Object.entries(coraColors)) {
  const file = coraFiles.find((f) => f.includes(tag));
  if (!file) throw new Error(`Shorts Cora ${cor}: arquivo não encontrado`);
  // Mesmo enquadramento das outras peças novas: recorta o branco em volta e devolve margem igual (quadro 4:5).
  const trimmed = await sharp(join(cora, file)).flatten({ background: "#ffffff" }).trim({ threshold: 10 }).png().toBuffer();
  const meta = await sharp(trimmed).metadata();
  const side = Math.round(Math.max(meta.width / 0.8, meta.height / 0.86));
  const framed = await sharp({ create: { width: Math.round(side * 0.8), height: side, channels: 3, background: "#ffffff" } })
    .composite([{ input: trimmed, gravity: "center" }])
    .png()
    .toBuffer();
  for (const w of [800, 1600]) {
    await sharp(framed).resize({ width: w }).webp({ quality: 82 }).toFile(join(novasOut, `shorts-cora-${cor}-${w}.webp`));
  }
  console.log(`shorts cora ${cor} ← ${file}`);
}
