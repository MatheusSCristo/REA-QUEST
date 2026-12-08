// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Equipe DigitalQuest. Licença MIT: veja o arquivo LICENSE, na raiz do projeto.
// Funções comuns aos testes de ponta a ponta do DigitalQuest.
import { chromium } from "playwright-core";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import fs from "node:fs";
import assert from "node:assert/strict";

const aqui = path.dirname(fileURLToPath(import.meta.url));
export const ARQUIVO = path.resolve(aqui, "../outputs/DigitalQuest.html");
export const URL_APP = pathToFileURL(ARQUIVO).href;
export const CAPTURAS = path.resolve(aqui, "capturas");
fs.mkdirSync(CAPTURAS, { recursive: true });

export const resultados = [];
export const errosConsole = [];
const estado = { pagina: null, prefixo: "falha" };
export const usarPagina = (page, prefixo = "falha") => { estado.pagina = page; estado.prefixo = prefixo; page.setDefaultTimeout(10000); };

export async function etapa(nome, fn) {
  try {
    await fn();
    resultados.push({ ok: true, nome });
    console.log(`✔ ${nome}`);
  } catch (e) {
    resultados.push({ ok: false, nome, erro: e });
    console.log(`✖ ${nome}\n    ${e.message.split("\n").slice(0, 4).join("\n    ")}`);
    if (estado.pagina) await estado.pagina.screenshot({ path: path.join(CAPTURAS, `${estado.prefixo}-${resultados.length}.png`) }).catch(() => {});
  }
}

export function vigiarConsole(page, rotulo) {
  page.on("console", (m) => { if (m.type() === "error") errosConsole.push(`[${rotulo}] ${m.text()}`); });
  page.on("pageerror", (e) => errosConsole.push(`[${rotulo}] ${e.message}`));
}

export const visivel = (loc, timeout = 5000) => loc.first().waitFor({ state: "visible", timeout });
export const oculto = (loc, timeout = 5000) => loc.first().waitFor({ state: "hidden", timeout });
export const comTexto = (page, sel, texto) => page.locator(sel).filter({ hasText: texto });
export const guia = (page) => page.locator("#guia-conteudo");
export const botaoGuia = (page, nome) => guia(page).getByRole("button", { name: nome, exact: true });
export const caderno = (page) => page.locator("#caderno");
export const dock = (page, nome) => page.locator("#dock").getByRole("button", { name: nome });

export async function semRolagemHorizontal(page, contexto) {
  const { sw, iw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
  assert.ok(sw <= iw, `${contexto}: rolagem horizontal (scrollWidth ${sw} > innerWidth ${iw})`);
}

/** A janela cabe na tela e o conteúdo dela não rola para o lado (barras de ferramentas podem rolar). */
export async function cabeNaJanela(page, seletor, contexto) {
  const r = await page.evaluate((sel) => {
    const jan = document.querySelector(sel);
    const caixa = jan.getBoundingClientRect();
    const corpos = [jan, ...jan.querySelectorAll(".window-body, .app, .folha, .slides-app, .site-corpo, .mensagens-app, .arquivos-app")];
    const largos = corpos.filter((el) => el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflowX !== "visible")
      .map((el) => `${el.className} (${el.scrollWidth} > ${el.clientWidth})`);
    return { esquerda: caixa.left, direita: caixa.right, largura: innerWidth, largos };
  }, seletor);
  assert.ok(r.esquerda >= -1 && r.direita <= r.largura + 1, `${contexto}: a janela passa da tela (${Math.round(r.esquerda)}–${Math.round(r.direita)} de ${r.largura})`);
  assert.deepEqual(r.largos, [], `${contexto}: conteúdo com rolagem horizontal`);
}

export async function captura(page, nome) {
  await page.screenshot({ path: path.join(CAPTURAS, `${nome}.png`) });
}

// Desde 08/12/2026 a entrada pede só o primeiro nome, a turma e o personagem (sem a inicial do sobrenome).
export async function preencherEntrada(page, nome, turma, avatar = "alunoA") {
  await visivel(page.locator("#login"));
  await page.fill("#login-nome", nome);
  await page.fill("#login-turma", turma);
  await page.locator(`input[name="login-avatar"][value="${avatar}"]`).check();
  await page.click("#login-form button[type=submit]");
  await oculto(page.locator("#login"));
}

/** Quieto, o Pixel é só o ícone no canto: clicar no robô o traz de volta ao meio da tela. */
export async function abrirPixel(page) {
  // Se o Pixel ainda está entrando andando, espera ele chegar (e talvez já começar a falar).
  await page.locator("#guia.andando").waitFor({ state: "detached", timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(200);
  if (!(await page.locator("#guia.falando").count())) await page.locator("#guia-robo").click();
  await visivel(page.locator("#guia.falando"));
}

/** O Pixel pode estar quieto no canto enquanto o aluno trabalha: abre e clica no botão. */
export async function cliqueNoGuia(page, nome) {
  await abrirPixel(page);
  await botaoGuia(page, nome).click();
}

/**
 * Falando, o Pixel ocupa o meio da tela com o fundo cinza. Para voltar a trabalhar,
 * o aluno clica em “Entendi”/“Ok” ou fora da fala (aqui, com Esc).
 */
export async function fecharPixel(page) {
  await page.waitForTimeout(150); // a reação do Pixel pode aparecer logo depois do clique
  if (await page.locator("#guia.falando").count()) {
    await page.keyboard.press("Escape");
    // Falas que pedem resposta (ex.: “Próxima fase ›”) não fecham com Esc: ficam abertas.
    await page.locator("#guia.falando").waitFor({ state: "hidden", timeout: 2000 }).catch(() => {});
  }
}

/** Espera uma cena (consequência ou final), confere um texto dela e pula. */
export async function passarCena(page, texto, nomeCaptura = null) {
  await visivel(page.locator("#abertura"));
  if (texto) await visivel(comTexto(page, "#cena", texto));
  assert.equal((await page.textContent("#abertura-pular")).trim(), "Pular cena");
  if (nomeCaptura) { await page.waitForTimeout(500); await captura(page, nomeCaptura); }
  await page.click("#abertura-pular");
  await oculto(page.locator("#abertura"), 4000);
}

export async function proximaFase(page) {
  await botaoGuia(page, "Próxima fase ›").click();
}

export async function marcar(page, nome, valor) {
  await page.locator(`input[name="${nome}"][value="${valor}"]`).check();
}

// Navegador: variável DQ_NAVEGADOR (caminho do executável), ou o Chromium do
// Playwright já instalado na máquina, ou o Microsoft Edge.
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
export const abrirNavegador = () => chromium.launch({ ...opcoesNavegador(), headless: true });

export function relatorio() {
  const falhas = resultados.filter((r) => !r.ok);
  console.log(`\n${resultados.length - falhas.length}/${resultados.length} etapas passaram.`);
  if (errosConsole.length) {
    console.log("Erros no console:");
    for (const e of errosConsole) console.log(`  ${e}`);
  }
  if (falhas.length || errosConsole.length) process.exitCode = 1;
}
