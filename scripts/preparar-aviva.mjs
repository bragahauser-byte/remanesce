// Atualização Aviva (nov/2026): gera as imagens do site a partir dos materiais da equipe.
// Uso: node scripts/preparar-aviva.mjs "C:/Users/.../Desktop/nomes das pecas"
//  - banner do site/Aviva/Foto=N.jpg (desktop) e Foto=N-1.jpg (celular) → public/images/banner/
//  - novas pecas (fora da colecao remanesce)/fotos → public/images/novas/<peça>-<cor>-{800,1600}.webp
//  - branding/*.svg → src/components/brand/aviva-paths.ts (logotipo em currentColor)
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const src = process.argv[2];
if (!src) {
  console.error('Informe a pasta: node scripts/preparar-aviva.mjs "<nomes das pecas>"');
  process.exit(1);
}

const out = (p) => {
  mkdirSync(p, { recursive: true });
  return p;
};

/* ------------------------------------------------------------ banners */
const bannerDir = join(src, "banner do site", "Aviva");
const bannerOut = out("public/images/banner");
for (let n = 1; n <= 7; n++) {
  const desk = sharp(join(bannerDir, `Foto=${n}.jpg`));
  await desk.clone().resize({ width: 2400, withoutEnlargement: true }).webp({ quality: 80 }).toFile(join(bannerOut, `banner-${n}-2400.webp`));
  await desk.clone().resize({ width: 1440, withoutEnlargement: true }).webp({ quality: 78 }).toFile(join(bannerOut, `banner-${n}-1440.webp`));
  const mob = sharp(join(bannerDir, `Foto=${n}-1.jpg`));
  await mob.clone().resize({ width: 1000, withoutEnlargement: true }).webp({ quality: 80 }).toFile(join(bannerOut, `banner-${n}-mobile.webp`));
  // Cor do fundo no canto de cima (decide se o header fica preto ou branco sobre a foto).
  const { data } = await sharp(join(bannerDir, `Foto=${n}.jpg`)).extract({ left: 0, top: 0, width: 400, height: 200 }).resize(1, 1).raw().toBuffer({ resolveWithObject: true });
  console.log(`banner ${n}: canto rgb(${[...data].join(",")})`);
}

/* ------------------------------------------------------- peças novas */
// Índice das fotos (ordem alfabética dos arquivos do WhatsApp) → peça e cor.
const novas = [
  ["vestido-alba", "verde"], ["vestido-alba", "azul"], ["vestido-alba", "vermelho"], ["vestido-alba", "preto"],
  ["conjunto-cora", "verde-vermelho"], ["conjunto-cora", "verde"], ["conjunto-cora", "verde-azul"], ["conjunto-cora", "vermelho-vermelho"],
  ["conjunto-cora", "vermelho-azul"], ["conjunto-cora", "vermelho"], ["conjunto-cora", "azul"], ["conjunto-cora", "azul-verde"],
  ["conjunto-cora", "azul-vermelho"], ["blusa-estela", "vermelho"], ["calca-musseline", "verde"], ["calca-musseline", "vermelho"],
  ["calca-musseline", "azul"], ["blusa-estela", "azul"], ["blusa-estela", "verde"], ["calca-musseline", "marrom"],
  ["jorts-balone", "vermelho"], ["jorts-balone", "verde"], ["corset-trancado", "verde"], ["corset-trancado", "vermelho"],
  ["corset-trancado", "azul"], ["jorts-balone", "azul"], ["calca-reta", "vermelho"], ["calca-reta", "azul"],
  ["calca-reta", "marrom"], ["calca-reta", "verde"], ["blusa-triangulos", "verde"], ["blusa-triangulos", "vermelho"],
  ["blusa-triangulos", "azul"], ["saia-losangos", "azul"], ["top-peplum", "vermelho"], ["top-peplum", "azul"],
  ["top-peplum", "verde"], ["saia-losangos", "vermelho"], ["conjunto-utilitario", "verde"], ["conjunto-utilitario", "azul"],
  ["conjunto-utilitario", "vermelho"], ["macacao-pantalona", "azul"], ["macacao-pantalona", "verde"], ["macacao-pantalona", "vermelho"],
  ["macacao-utilitario", "vermelho"], ["macacao-utilitario", "azul"], ["macacao-utilitario", "verde"],
];
const novasDir = join(src, "novas pecas (fora da colecao remanesce)", "fotos");
const files = readdirSync(novasDir).filter((f) => /\.jpe?g$/i.test(f)).sort();
if (files.length !== novas.length) throw new Error(`Esperava ${novas.length} fotos, achei ${files.length}`);
const novasOut = out("public/images/novas");
for (let i = 0; i < files.length; i++) {
  const [slug, cor] = novas[i];
  // Recorta o branco em volta e devolve uma margem igual: todas as peças ficam na mesma escala de quadro.
  const cut = await sharp(join(novasDir, files[i])).rotate().flatten({ background: "#ffffff" }).trim({ threshold: 18 }).raw().toBuffer({ resolveWithObject: true });
  // O fundo das fotos é quase branco (~#f8): vira branco puro, para sumir no cinza de produto (mix-blend-multiply).
  const px = cut.data;
  for (let k = 0; k < px.length; k += cut.info.channels) {
    if (px[k] > 236 && px[k + 1] > 236 && px[k + 2] > 236) px[k] = px[k + 1] = px[k + 2] = 255;
  }
  const trimmed = await sharp(px, { raw: cut.info }).png().toBuffer();
  const meta = await sharp(trimmed).metadata();
  const side = Math.round(Math.max(meta.width / 0.8, meta.height / 0.86) );
  const canvasW = Math.round(side * 0.8);
  const canvasH = Math.round(side);
  const framed = await sharp({ create: { width: canvasW, height: canvasH, channels: 3, background: "#ffffff" } })
    .composite([{ input: trimmed, gravity: "center" }])
    .png()
    .toBuffer();
  for (const w of [800, 1600]) {
    await sharp(framed).resize({ width: w, withoutEnlargement: false }).webp({ quality: 82 }).toFile(join(novasOut, `${slug}-${cor}-${w}.webp`));
  }
}
console.log(`peças novas: ${files.length} fotos`);

/** Enquadra uma peça recortada no mesmo quadro 4:5 com margem igual. */
async function frame(buffer) {
  const trimmed = await sharp(buffer).flatten({ background: "#ffffff" }).trim({ threshold: 10 }).png().toBuffer();
  const meta = await sharp(trimmed).metadata();
  const side = Math.round(Math.max(meta.width / 0.8, meta.height / 0.86));
  return sharp({ create: { width: Math.round(side * 0.8), height: side, channels: 3, background: "#ffffff" } })
    .composite([{ input: trimmed, gravity: "center" }])
    .png()
    .toBuffer();
}

// Peças vendidas separadas a partir da ilustração do conjunto: faixa vertical (início e altura, 0–1).
const crops = [
  // A jaqueta Cora usa a ilustração do conjunto (os punhos descem ao lado do short); o short sai do meio.
  { from: "conjunto-cora", to: "shorts-cora", top: 0.62, height: 0.38, left: 0.27, width: 0.46 },
  { from: "conjunto-utilitario", to: "cropped-transpassado", top: 0, height: 0.31 },
  { from: "conjunto-utilitario", to: "calca-transpassada", top: 0.33, height: 0.67 },
];
for (const c of crops) {
  const colors = [...new Set(novas.filter(([s]) => s === c.from).map(([, cor]) => cor))];
  for (const cor of colors) {
    const srcImg = join(novasOut, `${c.from}-${cor}-1600.webp`);
    const meta = await sharp(srcImg).metadata();
    const region = {
      left: Math.round(meta.width * (c.left ?? 0)),
      top: Math.round(meta.height * c.top),
      width: Math.round(meta.width * (c.width ?? 1)),
      height: Math.round(meta.height * c.height),
    };
    const framed = await frame(await sharp(srcImg).extract(region).toBuffer());
    for (const w of [800, 1600]) {
      await sharp(framed).resize({ width: w }).webp({ quality: 82 }).toFile(join(novasOut, `${c.to}-${cor}-${w}.webp`));
    }
  }
}
console.log(`recortes: ${crops.length} peças separadas`);

/* ---------------------------------------------------------- logotipo */
const svgPaths = (file) => {
  const svg = readFileSync(join(src, "branding", file), "utf8");
  const viewBox = svg.match(/viewBox="([^"]+)"/)[1];
  const paths = [...svg.matchAll(/<path d="([^"]+)" fill="([^"]+)"/g)].map(([, d, fill]) => ({ d, red: fill.toUpperCase() === "#6B0B08" }));
  return { viewBox, paths };
};
const logos = {
  mark: svgPaths("logotipo.svg"),
  wordmark: svgPaths("logo tipografia.svg"),
  full: svgPaths("logo complete.svg"),
};
writeFileSync(
  "src/components/brand/aviva-paths.ts",
  `// Gerado por scripts/preparar-aviva.mjs a partir de "branding/*.svg". Não editar à mão.\n` +
    `export type LogoPath = { d: string; red: boolean };\nexport type LogoData = { viewBox: string; paths: LogoPath[] };\n\n` +
    Object.entries(logos)
      .map(([k, v]) => `export const ${k}: LogoData = ${JSON.stringify(v)};\n`)
      .join("\n"),
);
console.log("logotipo: src/components/brand/aviva-paths.ts");
