// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Equipe DigitalQuest. Licença MIT: veja o arquivo LICENSE, na raiz do projeto.
// Teste de ponta a ponta do DigitalQuest — Missão 4 (Livre para usar? Direitos autorais e cultura livre).
// Uso: npm install && npm run test:m4
import path from "node:path";
import fs from "node:fs";
import assert from "node:assert/strict";
import {
  URL_APP, CAPTURAS, etapa, usarPagina, vigiarConsole, visivel, oculto, comTexto, guia, botaoGuia, caderno, dock,
  semRolagemHorizontal, cabeNaJanela, captura, preencherEntrada, proximaFase, marcar, abrirNavegador, relatorio, passarCena,
  fecharPixel,
} from "./comum.mjs";

// Desde 30/11/2026: 5 obras e uma pergunta por ficha (o que a turma pode fazer).
const RESPOSTAS = {
  "obra-capitao": { uso: "autorizacao" },
  "obra-horta": { uso: "livre" },
  "obra-brotos": { uso: "credito" },
  "obra-pincel": { uso: "livre" },
  "obra-fotofacil": { uso: "somente" },
};
const NOMES = { "obra-horta": "Horta ao amanhecer", "obra-brotos": "Brotos", "obra-capitao": "Capitão Raio", "obra-pincel": "Pincel Livre", "obra-fotofacil": "FotoFácil Grátis" };
const fichaObra = (page, id) => page.locator(`details.fonte-card[data-obra="${id}"]`);
const abertas = (page) => page.locator("details.fonte-card").evaluateAll((els) => els.filter((d) => d.open).map((d) => d.dataset.obra));

const browser = await abrirNavegador();

/* ======================= Computador (1366 × 768) ======================= */
const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, acceptDownloads: true });
const page = await ctx.newPage();
usarPagina(page, "falha-m4");
vigiarConsole(page, "computador");
await page.goto(URL_APP);

await etapa("Catálogo com as quatro missões, sem card “Em planejamento”", async () => {
  await preencherEntrada(page, "Duda", "5º A", "alunoD");
  // Primeira vez: o Pixel chega e o aluno escolhe por qual missão começar.
  await visivel(comTexto(page, "#guia-conteudo", "Oi, Duda! Eu sou o Pixel."), 9000);
  assert.equal(await page.locator("#guia .opcao-missao").count(), 4, "o Pixel deveria oferecer as 4 missões");
  await fecharPixel(page);
  await dock(page, "Missões").click();
  assert.equal(await page.locator("#catalogo-cards article.card:not(.planejada)").count(), 4);
  assert.equal(await page.locator("#catalogo-cards .planejada").count(), 0, "a missão de direitos autorais não deveria mais estar “em planejamento”");
  assert.match(await page.locator("#catalogo-cards article.card").filter({ hasText: "Livre para usar?" }).textContent(), /EF05CO09/);
});

await etapa("M4 · cartão “Missão 4”, abertura com Júlia, Rafa e a professora, e as palavras-chave do Pixel", async () => {
  await page.getByRole("button", { name: "Começar: Livre para usar?" }).click();
  await visivel(comTexto(page, "#cena .titulo-missao", "Missão 4"));
  await captura(page, "60-m4-titulo");
  await page.click("#abertura-continuar");
  const falas = [];
  let quadro = "";
  while (!(await page.locator("#cena .escrivaninha").count())) {
    falas.push((await page.locator("#cena .fala").textContent()).trim());
    if (await page.locator("#cena .lousa.aula").count()) { quadro = await page.textContent("#cena .lousa.aula"); await captura(page, "61-m4-aula"); }
    await page.click("#abertura-continuar");
  }
  assert.ok(falas.some((f) => f.includes("Se está na internet, é de graça")), "o Rafa deveria trazer a ideia errada de que tudo na internet é de graça");
  assert.ok(falas.some((f) => f.startsWith("Professora Marta") && f.includes("autor e uma licença")));
  assert.equal(falas.length, 3, "a abertura deveria ter 4 cenas (3 na sala e a do computador)");
  // A professora explica no quadro: direito autoral, licença, ©, CC, domínio público, software livre.
  for (const t of ["Direitos autorais e licenças", "direito autoral", "©", "Creative Commons", "Domínio público", "Software livre", "grátis não é o mesmo que livre"]) {
    assert.ok(quadro.includes(t), `o quadro da aula deveria explicar: ${t}`);
  }
  await page.click("#abertura-continuar");
  await oculto(page.locator("#abertura"), 6000);
  // Um balão só: a missão em 2 fases e onde rever as palavras.
  await visivel(comTexto(page, "#guia-conteudo", "Missão de cultura livre!"), 8000);
  await visivel(comTexto(page, "#guia-conteudo", "2 fases"));
  await visivel(comTexto(page, "#guia-conteudo", "Para lembrar"));
  await botaoGuia(page, "Começar a missão").click();
  await visivel(comTexto(page, "#guia-conteudo h3", "Ler as licenças"));
});

await etapa("M4 Fase 1 · o acervo já abre; abrir uma obra abre a ficha dela; dois erros trazem a dica", async () => {
  await visivel(page.locator("#browser-window"));
  assert.equal(await page.locator("#browser-content .acervo-item").count(), 5);
  await captura(page, "62-m4-acervo");
  // Como o aluno faria: clica fora da fala (no fundo cinza) e o Pixel volta para o canto.
  await page.mouse.click(30, 400);
  await page.locator("#guia.falando").waitFor({ state: "hidden" });
  assert.ok(await page.locator("#guia.compacto").count(), "clicar fora da fala deveria mandar o Pixel para o canto");
  await page.locator('#browser-content [data-ir="obra-capitao"]').click();
  await visivel(comTexto(page, "#browser-content .obra-licenca", "Todos os direitos reservados"));
  await visivel(comTexto(page, "#guia-conteudo", "Você abriu “Capitão Raio”"));
  assert.deepEqual(await abertas(page), ["obra-capitao"]);
  assert.equal(await fichaObra(page, "obra-capitao").locator("fieldset.pergunta, .pergunta").count(), 1, "a ficha deveria ter uma pergunta só");
  await captura(page, "63-m4-obra");
  await botaoGuia(page, "Ok").click();
  await marcar(page, "licenca-obra-capitao-uso", "credito");
  await fichaObra(page, "obra-capitao").getByRole("button", { name: "Conferir ficha" }).click();
  await visivel(comTexto(page, "#guia-balao.erro", "revise a resposta"));
  await visivel(comTexto(page, "#caderno .fb.erro", "não deu permissão"));
  await botaoGuia(page, "Tentar novamente").click();
  await fichaObra(page, "obra-capitao").getByRole("button", { name: "Conferir ficha" }).click();
  await visivel(comTexto(page, "#guia-conteudo", "Dica 1 de 3"), 4000);
  await botaoGuia(page, "Outra dica").click();
  await botaoGuia(page, "Outra dica").click();
  await visivel(comTexto(page, "#guia-conteudo", "Corrida Grátis"));
  await botaoGuia(page, "Voltar para a tarefa").click();
  for (const [q, v] of Object.entries(RESPOSTAS["obra-capitao"])) await marcar(page, `licenca-obra-capitao-${q}`, v);
  await fichaObra(page, "obra-capitao").getByRole("button", { name: "Conferir ficha" }).click();
  await visivel(comTexto(page, "#guia-conteudo", "Ficha de “Capitão Raio” conferida!"));
  await visivel(comTexto(page, "#guia-conteudo", "Faltam 4 obras"));
  await botaoGuia(page, "Voltar ao acervo").click();
  await visivel(page.locator("#browser-content .acervo-item.visitado"));
});

await etapa("M4 Fase 1 · as outras 4 obras; seguir com a ficha errada do FotoFácil; o caderno tem “Para lembrar”", async () => {
  await visivel(comTexto(page, "#caderno .conteudo-missao summary", "Para lembrar: Direitos autorais e licenças"));
  const ids = Object.keys(RESPOSTAS).filter((x) => x !== "obra-capitao");
  for (const [i, id] of ids.entries()) {
    await page.locator(`#browser-content [data-ir="${id}"]`).click();
    await visivel(fichaObra(page, id).locator(".fonte-corpo"));
    if (id === "obra-brotos") {
      await visivel(comTexto(page, "#browser-content .obra-link", "Creative Commons Atribuição 4.0 Internacional"));
      assert.equal(await page.locator("#browser-content .obra-link a").getAttribute("href"), "https://creativecommons.org/licenses/by/4.0/deed.pt-br");
      assert.equal(await page.locator("#browser-content .obra-link a").getAttribute("target"), "_blank");
      await captura(page, "63b-m4-obra-licenca-cc");
    }
    await fecharPixel(page);
    // No FotoFácil, o aluno acha que pode “usar à vontade” e segue assim mesmo.
    const respostas = id === "obra-fotofacil" ? { uso: "livre" } : RESPOSTAS[id];
    for (const [q, v] of Object.entries(respostas)) await marcar(page, `licenca-${id}-${q}`, v);
    await fichaObra(page, id).getByRole("button", { name: "Conferir ficha" }).click();
    if (id === "obra-fotofacil") {
      await visivel(comTexto(page, "#guia-balao.erro", "revise a resposta"));
      await fecharPixel(page);
      await fichaObra(page, id).locator(".seguir-erro").getByRole("button", { name: "Seguir assim mesmo" }).click();
    }
    if (i < ids.length - 1) {
      await visivel(comTexto(page, "#guia-conteudo", `Ficha de “${NOMES[id]}” conferida!`));
      await botaoGuia(page, "Voltar ao acervo").click();
    }
  }
  await visivel(comTexto(page, "#guia-conteudo", "Você leu as 5 licenças"));
  await visivel(comTexto(page, "#guia-conteudo", "seguiu com erro em 1 ficha"));
  await visivel(comTexto(page, 'details.fonte-card[data-obra="obra-fotofacil"] .chip-erro', "Seguiu com erro"));
  await visivel(comTexto(page, "#guia-conteudo .guia-proximo", "Próximo passo: Usar e dar crédito"));
  await proximaFase(page);
});

await etapa("M4 Fase 2 · imagem com copyright, programa só grátis e crédito incompleto são apontados; o cartaz sai com os créditos", async () => {
  await visivel(comTexto(page, "#guia-conteudo h3", "Usar e dar crédito"));
  await visivel(comTexto(page, "#guia-conteudo .guia-ponte", "vamos escolher o que a turma pode usar"));
  assert.equal(await page.locator('input[name="uso-licencaVideo"]').count(), 0, "a pergunta da licença do vídeo saiu");
  await botaoGuia(page, "Entendi").click();
  await marcar(page, "uso-imagem", "obra-capitao");
  await marcar(page, "uso-programa", "obra-fotofacil");
  await page.selectOption("#credito-autor", "acervo");
  await page.selectOption("#credito-licenca", "ccby");
  await page.selectOption("#credito-fonte", "acervo");
  await visivel(comTexto(page, "#caderno .credito-previa", "de Acervo Criativo"));
  await caderno(page).getByRole("button", { name: "Conferir e entregar" }).click();
  await visivel(comTexto(page, "#guia-balao.erro", "3 partes precisam de revisão"));
  await visivel(comTexto(page, "#caderno .fb.erro", "Grátis não é o mesmo que livre"));
  await visivel(comTexto(page, "#caderno .fb.erro", "Quem criou a música foi a Banda Semente"));
  await captura(page, "64-m4-erros");
  // Entregar mesmo assim (pelo botão do caderno) mostra a consequência: a carta do estúdio dono do personagem.
  await fecharPixel(page);
  await caderno(page).locator(".seguir-erro").getByRole("button", { name: "Entregar assim mesmo" }).click();
  await passarCena(page, "Estúdio Trovão", "64b-m4-cena-cobranca");
  await visivel(comTexto(page, "#guia-conteudo", "Dica 1 de 3"), 4000);
  await botaoGuia(page, "Voltar para a tarefa").click();
  await marcar(page, "uso-imagem", "obra-horta");
  await marcar(page, "uso-programa", "obra-pincel");
  await page.selectOption("#credito-autor", "semente");
  await caderno(page).getByRole("button", { name: "Conferir e entregar" }).click();
  await visivel(comTexto(page, "#guia-conteudo", "Estande pronto, com respeito aos autores!"));
  await visivel(comTexto(page, "#guia-conteudo .guia-ponte", "Você corrigiu o erro a tempo"));
  await visivel(comTexto(page, "#caderno .aviso-correcao.feito", "O estande desrespeitou os autores, mas você consertou a tempo"));
  await visivel(comTexto(page, "#caderno .cartaz-previa", "Banda Semente, licença Creative Commons BY 4.0 (creativecommons.org/licenses/by/4.0)"));
  await captura(page, "65-m4-cartaz");
  await botaoGuia(page, "Concluir a missão 🏅").click();
  // Como houve a carta, a cena final começa com o diretor contando que o problema foi resolvido.
  await passarCena(page, "Respondi a carta", "65b-m4-cena-final");
  await visivel(comTexto(page, "#dq-dialog", "Selo Cultura Livre"));
  await page.locator("#dq-dialog").getByRole("button", { name: "Ver meu resumo" }).click();
});

await etapa("M4 · resumo com as licenças lidas, o crédito e o cartaz; registro .json", async () => {
  const exe = page.locator("#missoes-execucao");
  await visivel(comTexto(page, "#missoes-execucao", "As licenças que você leu"));
  await fecharPixel(page);
  const t = await exe.textContent();
  for (const x of ["Software livre", "Grátis (freeware)", "Música: “Brotos”, de Banda Semente · licença Creative Commons BY 4.0 (creativecommons.org/licenses/by/4.0) · acervocriativo.org", "Cultura livre",
    "Você seguiu com erro em", "⚠ (o certo: só usar do jeito que o dono deixa"]) {
    assert.ok(t.includes(x), `resumo deveria conter: ${x}`);
  }
  await exe.getByRole("tab", { name: "Para o professor" }).click();
  const prof = await exe.locator('[role="tabpanel"]:not([hidden])').textContent();
  assert.ok(prof.includes("EF05CO09") && prof.includes("nível 1, nível 2, nível 3"));
  assert.ok(prof.includes("preferiu seguir com o erro: Ficha de “FotoFácil Grátis”"));
  await captura(page, "66-m4-resumo");
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Baixar registro (.json)" }).click(),
  ]);
  const caminho = path.join(CAPTURAS, "registro-duda.json");
  await download.saveAs(caminho);
  const m = JSON.parse(fs.readFileSync(caminho, "utf8")).alunos[0].missoes.direitos;
  assert.equal(m.status, "concluida");
  assert.deepEqual(m.habilidades, ["EF05CO09"]);
  assert.deepEqual(m.fases.map((f) => f.id), ["licencas", "usar"]);
  assert.equal(Object.keys(m.producoes.licencasLidas).length, 5);
  assert.match(m.producoes.credito, /Banda Semente/);
  assert.equal(m.fases[1].erros, 2);
  assert.equal(m.fases[1].consequenciasVistas, 1);
  assert.deepEqual(m.fases[1].consequencias.map((c) => c.id), ["entregou"]);
  assert.equal(m.fases[1].corrigiuDepoisDaConsequencia, true);
  assert.deepEqual(m.fases[0].seguiuComErro, ["Ficha de “FotoFácil Grátis”"]);
  assert.deepEqual(m.jogadasAnteriores, []);
});

await etapa("Jogar de novo: pelo catálogo, a missão recomeça da abertura, o selo fica e a vez anterior vai para o registro", async () => {
  await page.getByRole("button", { name: "Voltar às missões" }).click();
  await fecharPixel(page);
  const card = page.locator("#catalogo-cards article.card").filter({ hasText: "Livre para usar?" });
  await visivel(card.getByRole("button", { name: "Jogar de novo: Livre para usar?" }));
  await captura(page, "66b-m4-catalogo-jogar-de-novo");
  await card.getByRole("button", { name: "Jogar de novo: Livre para usar?" }).click();
  await visivel(comTexto(page, "#dq-dialog", "o selo que você ganhou continua com você"));
  await page.locator("#dq-dialog").getByRole("button", { name: "Jogar de novo" }).click();
  // A missão recomeça desde a abertura.
  await visivel(comTexto(page, "#cena .titulo-missao", "Missão 4"));
  await page.click("#abertura-pular");
  await oculto(page.locator("#abertura"), 4000);
  await visivel(comTexto(page, "#guia-conteudo", "Missão de cultura livre!"), 9000);
  assert.equal((await page.textContent("#selos-numero")).trim(), "1", "o selo continua com o aluno");
  const dados = await page.evaluate(() => {
    const { Aluno, Engine } = window.DigitalQuest;
    return { anteriores: Aluno.dados.jogadasAnteriores?.direitos?.length || 0, status: Engine.estado("direitos").status };
  });
  assert.equal(dados.anteriores, 1, "a vez anterior deveria ficar guardada para o professor");
  assert.notEqual(dados.status, "concluida", "a missão deveria recomeçar");
  // O registro (.json) traz o resumo da vez anterior.
  await botaoGuia(page, "Começar a missão").click();
  await fecharPixel(page);
  await dock(page, "Missões").click();
  await page.getByRole("button", { name: "‹ Missões" }).click().catch(() => {});
  await fecharPixel(page);
  await page.click("#btn-registros");
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.locator("#dq-dialog").getByRole("button", { name: "Baixar registros de todos (.json)" }).click(),
  ]);
  const caminho = path.join(CAPTURAS, "registro-duda-jogou-de-novo.json");
  await download.saveAs(caminho);
  const m = JSON.parse(fs.readFileSync(caminho, "utf8")).alunos[0].missoes.direitos;
  assert.equal(m.jogadasAnteriores.length, 1);
  assert.equal(m.jogadasAnteriores[0].status, "concluida");
  assert.equal(m.jogadasAnteriores[0].consequenciasVistas, 1);
  await page.locator("#dq-dialog").getByRole("button", { name: "Fechar" }).click();
});

await ctx.close();

/* ======================= Celular (390 × 844) ======================= */
const ctxCel = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const cel = await ctxCel.newPage();
usarPagina(cel, "falha-m4-celular");
vigiarConsole(cel, "celular");
await cel.goto(URL_APP);

await etapa("Celular · Missão 4: acervo, página da obra, ficha e crédito cabem na tela", async () => {
  await preencherEntrada(cel, "Gabi", "5º B", "alunoC");
  // Primeira vez: o Pixel chega e o aluno escolhe por qual missão começar.
  await visivel(comTexto(cel, "#guia-conteudo", "Oi, Gabi! Eu sou o Pixel."), 9000);
  assert.equal(await cel.locator("#guia .opcao-missao").count(), 4, "o Pixel deveria oferecer as 4 missões");
  await fecharPixel(cel);
  await dock(cel, "Missões").tap();
  await cel.getByRole("button", { name: "Começar: Livre para usar?" }).tap();
  await visivel(comTexto(cel, "#cena .titulo-missao", "Missão 4"));
  await semRolagemHorizontal(cel, "cartão da Missão 4 (celular)");
  await cel.locator("#abertura-pular").tap();
  await oculto(cel.locator("#abertura"), 4000);
  await visivel(comTexto(cel, "#guia-conteudo", "Missão de cultura livre!"), 8000);
  await botaoGuia(cel, "Começar a missão").tap();
  await visivel(cel.locator("#browser-content .acervo-item"));
  await semRolagemHorizontal(cel, "acervo (celular)");
  await cabeNaJanela(cel, "#browser-window", "acervo (celular)");
  await captura(cel, "67-celular-acervo");
  await fecharPixel(cel);
  await cel.locator('#browser-content [data-ir="obra-pincel"]').tap();
  await visivel(comTexto(cel, "#browser-content .obra-licenca", "software livre"));
  await semRolagemHorizontal(cel, "obra (celular)");
  await captura(cel, "68-celular-obra");
  await fecharPixel(cel);
  await cel.locator("#guia-caderno").tap();
  await visivel(fichaObra(cel, "obra-pincel").locator(".fonte-corpo"));
  await semRolagemHorizontal(cel, "ficha da obra (celular)");
  await captura(cel, "69-celular-ficha");
  await cel.evaluate(async () => {
    const { Engine, Aluno } = window.DigitalQuest;
    const st = Engine.estado("direitos");
    st.fases.licencas.concluida = true;
    st.faseAtual = 1;
    Aluno.salvar();
    await Engine.abrirMissao("direitos");
  });
  await visivel(comTexto(cel, "#guia-conteudo h3", "Usar e dar crédito"));
  await fecharPixel(cel);
  if (await caderno(cel).isHidden()) await cel.locator("#guia-caderno").tap();
  await visivel(cel.locator("#credito-autor"));
  await semRolagemHorizontal(cel, "crédito (celular)");
  await captura(cel, "70-celular-credito");
});

await ctxCel.close();
await browser.close();
relatorio();
console.log(`Capturas de tela em: ${CAPTURAS}`);
