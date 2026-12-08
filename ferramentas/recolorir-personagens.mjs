// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Equipe DigitalQuest. Licença MIT: veja o arquivo LICENSE, na raiz do projeto.
// Cria variações dos personagens da Kenney (Toon Characters 1, licença CC0) trocando
// as cores de pele, cabelo, camisa e calça. A licença CC0 permite obras derivadas.
//
// Uso (na pasta do projeto):
//   node ferramentas/recolorir-personagens.mjs            gera todas as variações
//   node ferramentas/recolorir-personagens.mjs alunoC rafa gera só as indicadas
//   node ferramentas/recolorir-personagens.mjs --mapa     só pinta os papéis detectados (diagnóstico,
//                                                         na pasta temporária do sistema)
//
// As imagens de origem são as poses já guardadas em fontes/personagens/alunoA
// (Female adventurer) e fontes/personagens/alunoB (Male adventurer). O resultado vai
// para fontes/personagens/<id>/ com os mesmos nomes de arquivo. Depois de gerar,
// rode `node ferramentas/embutir-personagens.mjs` para embutir no DigitalQuest.html.
//
// Como funciona: cada pixel é classificado num papel (pele, cabelo, camisa, calça) pela
// cor em HSL; o papel é trocado para a cor nova mantendo a diferença de tom em relação
// à cor-base do original, para conservar sombras e brilhos. O canal alfa não muda.
// Olhos, boca, dentes e partes brancas ficam como estão. No modelo, as alças e as botas
// têm o mesmo marrom do cabelo, então acompanham a cor nova do cabelo.
//
// Precisa do playwright-core instalado em tests/ (npm install lá) e de um Chromium:
// o do Playwright em %LOCALAPPDATA%\ms-playwright ou o caminho em DQ_NAVEGADOR.
import { createRequire } from "node:module";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(path.join(raiz, "tests", "package.json"));
const { chromium } = require("playwright-core");
const pastaPersonagens = path.join(raiz, "fontes", "personagens");

// "triste" é a pose behindBack do pacote (mãos para trás, cara preocupada), usada nas cenas de consequência.
const POSES = ["idle", "talk", "cheer0", "back", "triste", ...Array.from({ length: 8 }, (_, i) => `walk${i}`)];

// Cores-base do original (as mais frequentes de cada papel).
const BASE = {
  pele: "#ffd7b1",
  cabelo: "#bf7958",
  camisaAzul: "#71a2be", // Female adventurer (a faixa do cabelo tem a mesma cor e acompanha a camisa)
  camisaVerde: "#3ab775", // Male adventurer
  calca: "#e89c5d",
};

// Tons escolhidos para cada variação. "calca" é opcional (sem ela, a calça laranja fica).
const VARIANTES = {
  alunoC: { origem: "alunoA", pele: "#8a5a3b", cabelo: "#25211f", camisa: "#8a5cc2" },
  alunoD: { origem: "alunoB", pele: "#8a5a3b", cabelo: "#25211f", camisa: "#3f7fd0" },
  alunoE: { origem: "alunoA", pele: "#d9a476", cabelo: "#25211f", camisa: "#e0645a" },
  alunoF: { origem: "alunoB", pele: "#d9a476", cabelo: "#5a3a26", camisa: "#e0b531" },
  rafa: { origem: "alunoB", pele: "#b07850", cabelo: "#25211f", camisa: "#f08a2c", calca: "#3d5a8c" },
  julia: { origem: "alunoA", pele: "#6f4630", cabelo: "#1f1b1a", camisa: "#2aa198", calca: "#5b3a7a" },
};

function opcoesNavegador() {
  if (process.env.DQ_NAVEGADOR) return { executablePath: process.env.DQ_NAVEGADOR };
  const base = path.join(process.env.LOCALAPPDATA || "", "ms-playwright");
  if (fs.existsSync(base)) {
    for (const pasta of fs.readdirSync(base).filter((p) => /^chromium-\d+$/.test(p)).sort().reverse()) {
      for (const sub of ["chrome-win64", "chrome-win"]) {
        const exe = path.join(base, pasta, sub, "chrome.exe");
        if (fs.existsSync(exe)) return { executablePath: exe };
      }
    }
  }
  return { channel: "msedge" };
}

// Roda dentro do navegador: classifica e troca as cores de uma imagem.
async function recolorirNoNavegador({ uri, base, alvo, mapa }) {
  const hexRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const hsl = (r, g, b) => {
    r /= 255; g /= 255; b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (mx + mn) / 2;
    if (mx !== mn) {
      const d = mx - mn;
      s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h *= 60;
    }
    return [h, s, l];
  };
  const rgb = (h, s, l) => {
    h = ((h % 360) + 360) % 360 / 360;
    if (s === 0) return [l, l, l].map((v) => Math.round(v * 255));
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    const f = (t) => {
      t = (t + 1) % 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    return [f(h + 1 / 3), f(h), f(h - 1 / 3)].map((v) => Math.round(v * 255));
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // Papel de cada cor do original.
  // y: linha do pixel (0–255). A calça só aparece da cintura para baixo; acima disso,
  // os tons alaranjados são da pele (orelhas, bochechas).
  // "manter": brancos (olhos, dentes, mangas), escuros e a boca ficam como estão.
  // "mistura": tons de transição (sombra da cabeça sobre a camisa, bordas) — recebem o
  // papel da maioria dos vizinhos, para não sobrar pontinhos da cor antiga.
  const papel = (h, s, l, y) => {
    if (l >= 0.88 && s < 0.3) return "manter";
    if (l >= 0.75 && s < 0.12) return "manter"; // sombra das mangas brancas
    if (l < 0.22) return "manter";
    if ((h < 10 || h > 330) && s >= 0.2) return "manter";
    if (s < 0.12) return "mistura";
    if (h >= 185 && h <= 225) return "camisa"; // camisa e faixa azuis
    if (h >= 120 && h <= 175 && s >= 0.35) return "camisa"; // camisa verde (os verdes fracos são bordas)
    if (h >= 10 && h < 25) return l >= 0.68 ? "pele" : l >= 0.36 ? "cabelo" : "manter";
    if (h >= 25 && h <= 42) {
      if (l >= 0.68) return "pele";
      // Calça laranja × sombra da pele (pescoço, orelhas). As dobras mais escuras da calça
      // são menos saturadas e mais escuras que a sombra das mãos; abaixo do pescoço
      // (y ≥ 185) elas também contam como calça.
      return (y >= 160 && s >= 0.5) || (y >= 185 && s >= 0.38 && l < 0.6) ? "calca" : "pele";
    }
    return "mistura";
  };

  const origem = {};
  for (const [k, v] of Object.entries(base)) origem[k] = hsl(...hexRgb(v));
  const destino = {};
  for (const [k, v] of Object.entries(alvo)) if (typeof v === "string" && v.startsWith("#")) destino[k] = hsl(...hexRgb(v));

  const img = new Image();
  img.src = uri;
  await img.decode();
  const c = document.createElement("canvas");
  c.width = img.width; c.height = img.height;
  const x = c.getContext("2d");
  x.drawImage(img, 0, 0);
  const dados = x.getImageData(0, 0, c.width, c.height);
  const d = dados.data;
  const CORES_MAPA = { pele: [255, 200, 0], cabelo: [120, 40, 160], camisa: [0, 120, 255], calca: [255, 60, 60], manter: [200, 200, 200], mistura: [0, 230, 0] };
  const W = c.width, N = W * c.height;
  const papeis = new Array(N).fill(null);
  const tons = new Array(N);
  const verde = new Array(N).fill(false); // camisa de origem verde (Male adventurer)
  for (let k = 0; k < N; k++) {
    const i = k * 4;
    if (d[i + 3] === 0) continue;
    const t = hsl(d[i], d[i + 1], d[i + 2]);
    tons[k] = t;
    papeis[k] = papel(t[0], t[1], t[2], Math.floor(k / W));
    verde[k] = t[0] >= 120 && t[0] <= 175 && t[1] >= 0.35;
  }
  // Misturas herdam o papel da maioria dos vizinhos já classificados (raio 2).
  const finais = papeis.slice();
  for (let k = 0; k < N; k++) {
    if (papeis[k] !== "mistura") continue;
    const conta = {};
    const px = k % W, py = Math.floor(k / W);
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
      const nx = px + dx, ny = py + dy;
      if (nx < 0 || ny < 0 || nx >= W || ny >= c.height) continue;
      const q = papeis[ny * W + nx];
      if (q && q !== "mistura" && q !== "manter") conta[q] = (conta[q] || 0) + 1;
    }
    const melhor = Object.entries(conta).sort((a, b) => b[1] - a[1])[0];
    finais[k] = melhor ? `${melhor[0]}*` : "manter";
  }
  for (let k = 0; k < N; k++) {
    const i = k * 4;
    const marca = finais[k];
    if (!marca) continue;
    const herdado = marca.endsWith("*");
    const p = herdado ? marca.slice(0, -1) : marca;
    if (mapa) { [d[i], d[i + 1], d[i + 2]] = CORES_MAPA[herdado ? "mistura" : p]; continue; }
    if (p === "manter" || !destino[p]) continue;
    const [h, s, l] = tons[k];
    let ob = origem[p];
    if (p === "camisa") ob = verde[k] || (herdado && camisaVerdePerto(k)) ? origem.camisaVerde : origem.camisaAzul;
    const db = destino[p];
    // Mantém a variação de tom: matiz e luminosidade por diferença; saturação por proporção.
    const dl = l - ob[2];
    // Tons muito escuros e a pele: sombras um pouco mais suaves. Na pele, a cor-base do
    // original é muito saturada (pêssego claro); a raiz quadrada da proporção evita que as
    // sombras de uma pele mais escura fiquem acinzentadas.
    const escala = p === "pele" ? 0.8 : db[2] < 0.3 ? 0.75 : 1;
    const proporcao = ob[1] > 0 ? s / ob[1] : 1;
    const nh = herdado ? db[0] : db[0] + (h - ob[0]) * 0.5;
    const ns = clamp(db[1] * (p === "pele" ? Math.sqrt(proporcao) : proporcao), 0, 1);
    const nl = clamp(db[2] + dl * escala, 0.06, 0.97);
    [d[i], d[i + 1], d[i + 2]] = rgb(nh, ns, nl);
  }
  function camisaVerdePerto(k) {
    const px = k % W, py = Math.floor(k / W);
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
      const q = (py + dy) * W + px + dx;
      if (q >= 0 && q < N && papeis[q] === "camisa") return verde[q];
    }
    return false;
  }
  x.putImageData(dados, 0, 0);
  // Devolve os pixels crus (RGBA) em base64; o PNG é montado no Node com paleta.
  let bin = "";
  for (let i = 0; i < d.length; i += 8192) bin += String.fromCharCode(...d.subarray(i, i + 8192));
  return { largura: c.width, altura: c.height, rgba: btoa(bin) };
}

/* ----- PNG enxuto, com paleta de até 256 cores (como os originais da Kenney) ----- */
const TABELA_CRC = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = TABELA_CRC[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function bloco(tipo, dados) {
  const t = Buffer.from(tipo, "ascii");
  const tam = Buffer.alloc(4); tam.writeUInt32BE(dados.length);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(Buffer.concat([t, dados])));
  return Buffer.concat([tam, t, dados, crc]);
}
function codificarPng(w, h, rgba) {
  // Pixels totalmente transparentes viram um só índice (a cor deles não aparece).
  const chave = (i) => (rgba[i + 3] === 0 ? 0 : rgba.readUInt32BE(i));
  const contagem = new Map();
  for (let i = 0; i < rgba.length; i += 4) { const k = chave(i); contagem.set(k, (contagem.get(k) || 0) + 1); }
  // Até 256 cores, a paleta é exata. Acima disso (bordas misturadas), as cores mais raras
  // passam para a cor mais próxima entre as 256 mais frequentes; a diferença não se vê.
  const ordem = [...contagem.keys()].sort((a, b) => contagem.get(b) - contagem.get(a));
  const paleta = ordem.slice(0, 256);
  const indices = new Map(paleta.map((k, n) => [k, n]));
  const canais = (k) => [(k >>> 24) & 255, (k >>> 16) & 255, (k >>> 8) & 255, k & 255];
  for (const k of ordem.slice(256)) {
    const [r, g, b, a] = canais(k);
    let melhor = 0, dist = Infinity;
    for (const [q, n] of indices) {
      if (n >= 256) continue;
      const [r2, g2, b2, a2] = canais(q);
      const dd = (r - r2) ** 2 + (g - g2) ** 2 + (b - b2) ** 2 + 2 * (a - a2) ** 2;
      if (dd < dist) { dist = dd; melhor = n; }
    }
    indices.set(k, melhor);
  }
  const tamanhoPaleta = paleta.length;
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  const partes = [Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])];
  let linhas;
  {
    ihdr[9] = 3; // cor indexada
    const plte = Buffer.alloc(tamanhoPaleta * 3), trns = Buffer.alloc(tamanhoPaleta);
    for (const [n, k] of paleta.entries()) {
      plte[n * 3] = (k >>> 24) & 255; plte[n * 3 + 1] = (k >>> 16) & 255; plte[n * 3 + 2] = (k >>> 8) & 255;
      trns[n] = k & 255;
    }
    linhas = Buffer.alloc(h * (w + 1));
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) linhas[y * (w + 1) + 1 + x] = indices.get(chave((y * w + x) * 4));
    partes.push(bloco("IHDR", ihdr), bloco("PLTE", plte), bloco("tRNS", trns));
  }
  partes.push(bloco("IDAT", zlib.deflateSync(linhas, { level: 9 })), bloco("IEND", Buffer.alloc(0)));
  return Buffer.concat(partes);
}

const args = process.argv.slice(2);
const mapa = args.includes("--mapa");
const pedidos = args.filter((a) => !a.startsWith("--"));
const ids = pedidos.length ? pedidos : Object.keys(VARIANTES);

const navegador = await chromium.launch({ ...opcoesNavegador(), headless: true });
const pagina = await navegador.newPage();
for (const id of ids) {
  const v = VARIANTES[id];
  if (!v) { console.error(`Variação desconhecida: ${id}`); continue; }
  // O mapa de diagnóstico vai para a pasta temporária, para não ser embutido no app.
  const saida = mapa ? path.join(os.tmpdir(), `dq-mapa-${id}`) : path.join(pastaPersonagens, id);
  fs.mkdirSync(saida, { recursive: true });
  for (const pose of POSES) {
    const arquivo = path.join(pastaPersonagens, v.origem, `${pose}.png`);
    const uri = `data:image/png;base64,${fs.readFileSync(arquivo).toString("base64")}`;
    const res = await pagina.evaluate(recolorirNoNavegador, { uri, base: BASE, alvo: v, mapa });
    fs.writeFileSync(path.join(saida, `${pose}.png`), codificarPng(res.largura, res.altura, Buffer.from(res.rgba, "base64")));
  }
  console.log(`${id}${mapa ? " (mapa de papéis)" : ""}: ${POSES.length} poses em ${saida}`);
}
await navegador.close();
