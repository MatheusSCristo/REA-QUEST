// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Equipe DigitalQuest. Licença MIT: veja o arquivo LICENSE, na raiz do projeto.
// Deixa o rosto do Diretor Paulo menos fechado na pose de fala ("talk"), usada nas cenas
// de erro e nas falas dele (pedido do responsável pelo projeto em 08/12/2026).
//
// No desenho original (Kenney, Toon Characters 1, licença CC0, que permite obras derivadas),
// as sobrancelhas são grossas e baixas, encostadas nos olhos, e o bigode tem as pontas para
// baixo; juntos, parecem uma cara fechada. A ferramenta:
//   - troca as sobrancelhas por outras mais finas, retas e um pouco mais altas;
//   - vira o bigode de cabeça para baixo, com as pontas para cima, como um sorriso.
//
// Uso (na pasta do projeto):
//   node ferramentas/suavizar-rosto-diretor.mjs           grava fontes/personagens/diretor/talk.png
//   node ferramentas/suavizar-rosto-diretor.mjs --previa  só gera uma comparação ampliada (pasta temporária)
// Depois de gravar, rode `node ferramentas/embutir-personagens.mjs`.
//
// A ferramenta sempre parte do desenho original, guardado em fontes/originais/diretor-talk.png
// (fora de fontes/personagens, para não ser embutido no app). Rodar de novo dá o mesmo resultado.
// Precisa do playwright-core instalado em tests/ e de um Chromium (como recolorir-personagens.mjs).
import { createRequire } from "node:module";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(path.join(raiz, "tests", "package.json"));
const { chromium } = require("playwright-core");
const destino = path.join(raiz, "fontes", "personagens", "diretor", "talk.png");
const original = path.join(raiz, "fontes", "originais", "diretor-talk.png");

// Áreas do sprite (192×256 px) onde ficam o bigode e as sobrancelhas na pose "talk".
const AREA_BIGODE = { x0: 74, x1: 124, y0: 141, y1: 162 };
const AREA_SOBRANCELHAS = { x0: 66, x1: 130, y0: 110, y1: 126 }; // até 126: as pupilas começam logo abaixo
const AREA_PELE = { x0: 80, x1: 115, y0: 157, y1: 161 }; // abaixo do bigode, acima da gola
const ESPESSURA_NOVA = 4; // as originais têm cerca de 6 px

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

// Roda dentro do navegador.
async function suavizarNoNavegador({ uri, bigode, sobr, pele, espessura }) {
  const img = new Image();
  img.src = uri;
  await img.decode();
  const c = document.createElement("canvas");
  c.width = img.width; c.height = img.height;
  const g = c.getContext("2d");
  g.drawImage(img, 0, 0);
  const dados = g.getImageData(0, 0, c.width, c.height);
  const d = dados.data, W = c.width;
  const px = (x, y) => { const i = (y * W + x) * 4; return [d[i], d[i + 1], d[i + 2], d[i + 3]]; };
  const pintar = (x, y, cor) => { const i = (y * W + x) * 4; d[i] = cor[0]; d[i + 1] = cor[1]; d[i + 2] = cor[2]; d[i + 3] = 255; };
  const lum = (p) => 0.299 * p[0] + 0.587 * p[1] + 0.114 * p[2];
  const escuro = (p) => p[3] > 200 && lum(p) < 80;
  const mediana = (cores) => [0, 1, 2].map((k) => cores.map((q) => q[k]).sort((a, b) => a - b)[Math.floor(cores.length / 2)]);
  const area = (a, f) => { for (let y = a.y0; y <= a.y1; y++) for (let x = a.x0; x <= a.x1; x++) f(x, y); };

  // Cor da pele (S) e do traço escuro (D). Um pixel entre as duas tem "quanto de escuro" t (0 a 1),
  // o que guarda as bordas suaves do desenho; pixels fora dessa linha (nariz, olhos) não são mexidos.
  const amostra = [];
  area(pele, (x, y) => { const p = px(x, y); if (p[3] > 200 && lum(p) > 80) amostra.push(p); });
  const S = mediana(amostra);
  const tDe = (p, D) => {
    const v = [D[0] - S[0], D[1] - S[1], D[2] - S[2]];
    const w = [p[0] - S[0], p[1] - S[1], p[2] - S[2]];
    const vv = v[0] ** 2 + v[1] ** 2 + v[2] ** 2;
    const t = Math.max(0, Math.min(1, (w[0] * v[0] + w[1] * v[1] + w[2] * v[2]) / vv));
    const dist = Math.hypot(w[0] - t * v[0], w[1] - t * v[1], w[2] - t * v[2]);
    return p[3] > 200 && dist < 40 ? t : null; // null = não é pele nem traço (não mexer)
  };
  const misturar = (D, t) => [0, 1, 2].map((k) => Math.round(S[k] + (D[k] - S[k]) * t));

  // ---- Bigode: vira de cabeça para baixo dentro da própria caixa.
  const escurosBigode = [];
  area(bigode, (x, y) => { const p = px(x, y); if (escuro(p)) escurosBigode.push([x, y, p]); });
  const Db = mediana(escurosBigode.map((e) => e[2]));
  const topo = Math.min(...escurosBigode.map((e) => e[1])) - 1;
  const base = Math.max(...escurosBigode.map((e) => e[1])) + 1;
  const esq = Math.min(...escurosBigode.map((e) => e[0])) - 1;
  const dir = Math.max(...escurosBigode.map((e) => e[0])) + 1;
  const T = {};
  for (let y = topo; y <= base; y++) for (let x = esq; x <= dir; x++) T[`${x},${y}`] = tDe(px(x, y), Db);
  for (let y = topo; y <= base; y++) {
    for (let x = esq; x <= dir; x++) {
      const espelho = T[`${x},${topo + base - y}`];
      // Pixel que não é pele nem traço (sombra, nariz) só muda se o bigode novo passar por cima dele.
      if (T[`${x},${y}`] === null && !(espelho > 0.5)) continue;
      pintar(x, y, misturar(Db, espelho ?? 0));
    }
  }

  // ---- Sobrancelhas: apaga as originais e desenha mais finas, retas e um pouco mais altas.
  // Uma sobrancelha é um traço escuro curto (3 a 9 px de altura) com pele logo acima.
  // Isso deixa de fora o cabelo (escuro em cima) e as pupilas (branco do olho em cima).
  const escurosSobr = [];
  for (let x = sobr.x0; x <= sobr.x1; x++) {
    let y = sobr.y0;
    while (y <= sobr.y1) {
      if (!escuro(px(x, y))) { y++; continue; }
      const ini = y;
      while (y <= sobr.y1 && escuro(px(x, y))) y++;
      const acima = px(x, ini - 1);
      const peleAcima = acima[3] > 200 && lum(acima) > 80 && lum(acima) < 200; // nem cabelo, nem branco do olho
      if (peleAcima && y - ini >= 3 && y - ini <= 9) for (let k = ini; k < y; k++) escurosSobr.push([x, k, px(x, k)]);
    }
  }
  const Ds = mediana(escurosSobr.map((e) => e[2]));
  // Separa as duas sobrancelhas pela coluna vazia entre elas.
  const colunas = [...new Set(escurosSobr.map((e) => e[0]))].sort((a, b) => a - b);
  const grupos = [];
  for (const x of colunas) {
    const ultimo = grupos.at(-1);
    if (ultimo && x - ultimo.at(-1) <= 1) ultimo.push(x); else grupos.push([x]);
  }
  const sobrancelhas = grupos.filter((gr) => gr.length >= 8).map((gr) => {
    const pts = escurosSobr.filter((e) => e[0] >= gr[0] && e[0] <= gr.at(-1));
    return { x0: gr[0], x1: gr.at(-1), y0: Math.min(...pts.map((e) => e[1])), y1: Math.max(...pts.map((e) => e[1])) };
  });
  // Apaga as originais: cada pixel escuro (ou de borda) da caixa, com 1 px de folga, ganha a cor
  // da pele da testa logo acima, na mesma coluna (a testa tem um tom um pouco diferente do queixo).
  for (const s of sobrancelhas) {
    for (let x = s.x0 - 1; x <= s.x1 + 1; x++) {
      const pts = escurosSobr.filter((e) => e[0] === x);
      const topoCol = pts.length ? Math.min(...pts.map((e) => e[1])) : s.y0;
      const testa = px(x, topoCol - 2);
      const peleLocal = testa[3] > 200 && lum(testa) > 80 && lum(testa) < 200 ? testa : S;
      for (let y = s.y0 - 1; y <= s.y1 + 1; y++) {
        const p = px(x, y);
        if (p[3] > 200 && lum(p) < lum(peleLocal) - 8 && lum(p) < 200) pintar(x, y, peleLocal);
      }
    }
  }
  // Novas: mesma largura, retas, 1 px acima do ponto mais alto da original, com um arco leve
  // (o meio 1 px mais alto). Cada uma acompanha o seu olho: na pose de fala a cabeça está inclinada.
  for (const s of sobrancelhas) {
    s.topoNovo = s.y0 - 1;
    const meio = (s.x0 + s.x1) / 2, metade = (s.x1 - s.x0) / 2;
    for (let x = s.x0; x <= s.x1; x++) {
      const arco = Math.abs(x - meio) / metade < 0.6 ? -1 : 0;
      for (let k = 0; k < espessura; k++) pintar(x, s.topoNovo + arco + k, Ds);
    }
  }

  g.putImageData(dados, 0, 0);
  return {
    png: c.toDataURL("image/png"),
    diagnostico: { pele: S, bigode: { cor: Db, topo, base, esq, dir }, sobrancelhas },
  };
}

// Comparação ampliada: antes e depois, lado a lado.
async function comparar({ antes, depois }) {
  const carregar = async (u) => { const i = new Image(); i.src = u; await i.decode(); return i; };
  const [a, b] = await Promise.all([carregar(antes), carregar(depois)]);
  const ESC = 6, X0 = 55, Y0 = 100, L = 85, A = 75;
  const c = document.createElement("canvas");
  c.width = (L * ESC) * 2 + 30; c.height = A * ESC;
  const g = c.getContext("2d");
  g.imageSmoothingEnabled = false;
  g.fillStyle = "#f3e2c8"; g.fillRect(0, 0, c.width, c.height);
  g.drawImage(a, X0, Y0, L, A, 0, 0, L * ESC, A * ESC);
  g.drawImage(b, X0, Y0, L, A, L * ESC + 30, 0, L * ESC, A * ESC);
  return c.toDataURL("image/png");
}

const previa = process.argv.includes("--previa");
if (!fs.existsSync(original)) {
  // Primeira vez: guarda o desenho original antes de mudar qualquer coisa.
  fs.mkdirSync(path.dirname(original), { recursive: true });
  fs.copyFileSync(destino, original);
  console.log(`Original guardado em ${path.relative(raiz, original)}`);
}
const uri = `data:image/png;base64,${fs.readFileSync(original).toString("base64")}`;
const navegador = await chromium.launch({ ...opcoesNavegador(), headless: true });
const pagina = await navegador.newPage();
const res = await pagina.evaluate(suavizarNoNavegador, { uri, bigode: AREA_BIGODE, sobr: AREA_SOBRANCELHAS, pele: AREA_PELE, espessura: ESPESSURA_NOVA });
console.log(JSON.stringify(res.diagnostico));
const png = Buffer.from(res.png.split(",")[1], "base64");
if (previa) {
  const comp = await pagina.evaluate(comparar, { antes: uri, depois: res.png });
  const saida = path.join(os.tmpdir(), "dq-diretor-previa.png");
  fs.writeFileSync(saida, Buffer.from(comp.split(",")[1], "base64"));
  console.log(`Prévia (antes | depois): ${saida}`);
} else {
  fs.writeFileSync(destino, png);
  console.log(`Gravado: ${path.relative(raiz, destino)} (${png.length} bytes)`);
}
await navegador.close();
