// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Equipe DigitalQuest. Licença MIT: veja o arquivo LICENSE, na raiz do projeto.
// Teste de ponta a ponta do DigitalQuest — Missão 2 (Slides da Mostra) e Missão 3 (Revise antes de publicar).
// Uso: npm install && npm run test:m23
import path from "node:path";
import fs from "node:fs";
import assert from "node:assert/strict";
import {
  URL_APP, CAPTURAS, etapa, usarPagina, vigiarConsole, visivel, oculto, comTexto, guia, botaoGuia, caderno, dock,
  semRolagemHorizontal, cabeNaJanela, captura, preencherEntrada, proximaFase, abrirNavegador, relatorio, passarCena,
  abrirPixel, fecharPixel,
} from "./comum.mjs";

const browser = await abrirNavegador();

/* ======================= Computador (1366 × 768) ======================= */
const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, acceptDownloads: true });
const page = await ctx.newPage();
usarPagina(page, "falha-m23");
vigiarConsole(page, "computador");
await page.goto(URL_APP);

const fecharDialogo = (p, nome = "Fechar") => p.locator("#dq-dialog").getByRole("button", { name: nome, exact: true }).click();
// Desde 30/11/2026: 3 colegas e 10 dados pessoais (saíram a Nina e o nascimento; a rotina passou para a Lia).
const PESSOAIS = ["lia-nome", "lia-tel", "lia-rotina", "davi-nome", "davi-end", "davi-saude", "caio-nome", "caio-email", "caio-foto", "preferencias"];

await etapa("Catálogo com as quatro missões jogáveis e as habilidades de cada uma", async () => {
  await preencherEntrada(page, "Bia", "5º B", "alunoB");
  await visivel(comTexto(page, "#guia-conteudo", "Oi, Bia! Eu sou o Pixel."), 9000);
  assert.equal(await page.locator("#guia .opcao-missao").count(), 4, "o Pixel deveria oferecer as 4 missões");
  await fecharPixel(page);
  await dock(page, "Missões").click();
  await visivel(page.locator("#mission-window"));
  assert.equal(await page.locator("#catalogo-cards article.card:not(.planejada)").count(), 4);
  const card = (t) => page.locator("#catalogo-cards article.card").filter({ hasText: t });
  assert.match(await card("Slides da Mostra").textContent(), /EF04CO06/);
  const c3 = await card("Revise antes de publicar").textContent();
  for (const cod of ["EF04CO07", "EF03CO09"]) assert.ok(c3.includes(cod), `card da Missão 3 deveria citar ${cod}`);
  assert.match(await card("Livre para usar?").textContent(), /EF05CO09/);
  await captura(page, "30-catalogo-quatro-missoes");
});

/* ----------------------------- Missão 2 ----------------------------- */
await etapa("M2 · cartão “Missão 2”, abertura com o Diretor Paulo e a Júlia, e apresentação do Pixel", async () => {
  await page.getByRole("button", { name: "Começar: Slides da Mostra" }).click();
  await visivel(comTexto(page, "#cena .titulo-missao", "Missão 2"));
  await visivel(comTexto(page, "#cena .titulo-missao h2", "Slides da Mostra"));
  await captura(page, "31-m2-titulo");
  await page.click("#abertura-continuar");
  // A professora explica no quadro o que é criar conteúdo digital.
  await visivel(comTexto(page, "#cena .lousa.aula", "Criar conteúdo digital"));
  await visivel(comTexto(page, "#cena .fala", "Mostra de Descobertas"));
  await captura(page, "31b-m2-aula");
  const falas = [];
  while (!(await page.locator("#cena .escrivaninha").count())) {
    falas.push(await page.locator("#cena .fala strong").textContent());
    await page.click("#abertura-continuar");
  }
  assert.ok(falas.includes("Diretor Paulo") && falas.includes("Júlia"), `o diretor e a Júlia deveriam aparecer na abertura (falas: ${falas.join(", ")})`);
  assert.equal(falas.length, 3, "a abertura deveria ter 4 cenas (3 na sala e a do computador)");
  assert.equal((await page.textContent("#abertura-continuar")).trim(), "Ir para o computador ›");
  await page.click("#abertura-continuar");
  await oculto(page.locator("#abertura"), 6000);
  await visivel(comTexto(page, "#guia-conteudo", "Hora de criar!"), 8000);
  // A apresentação do Pixel cabe num balão só.
  await visivel(comTexto(page, "#guia-conteudo", "uma fase só"));
  await botaoGuia(page, "Começar a missão").click();
  await visivel(comTexto(page, "#guia-conteudo h3", "Montar os 3 slides"));
});

await etapa("M2 · o app Apresentações já abre; entregar incompleto mostra o pátio vazio e depois vem a dica", async () => {
  const sl = page.locator("#win-slides");
  await visivel(sl);
  await visivel(comTexto(page, "#win-slides .app-status", "guardado automaticamente"));
  await visivel(comTexto(page, "#caderno .info-evento", "Sábado, 5 de dezembro"));
  assert.match(await guia(page).textContent(), /Fase 1 de 1/);
  await captura(page, "32-m2-inicio");
  await visivel(comTexto(page, "#caderno .conteudo-missao summary", "Para lembrar: Criar conteúdo digital"));
  await botaoGuia(page, "Entendi").click();
  await caderno(page).getByRole("button", { name: "Conferir slides" }).click();
  await visivel(comTexto(page, "#guia-conteudo", "Faltam 6 itens"));
  await visivel(comTexto(page, "#caderno .fb.erro", "Escreva o nome do evento"));
  await visivel(botaoGuia(page, "Entregar assim mesmo"));
  // A opção de entregar assim mesmo também fica no caderno (não depende do balão do Pixel).
  await visivel(caderno(page).locator(".seguir-erro").getByRole("button", { name: "Entregar assim mesmo" }));
  await botaoGuia(page, "Continuar montando").click();
  await caderno(page).getByRole("button", { name: "Conferir slides" }).click();
  await visivel(comTexto(page, "#guia-balao.erro", "Nada mudou"));
  await botaoGuia(page, "Entregar assim mesmo").click();
  await visivel(comTexto(page, "#cena .fala", "O pátio está quase vazio"));
  await page.waitForTimeout(500);
  await captura(page, "32b-m2-cena-patio-vazio");
  await page.click("#abertura-continuar");
  // A Mostra ainda não acabou: o diretor dá a segunda chance.
  await visivel(comTexto(page, "#cena .fala", "Ainda dá tempo: a Mostra vai até o meio-dia"));
  assert.equal((await page.textContent("#abertura-continuar")).trim(), "Corrigir agora ›");
  await page.click("#abertura-continuar");
  await oculto(page.locator("#abertura"), 4000);
  // Depois do segundo erro seguido (a entrega incompleta), o Pixel já traz a dica.
  await visivel(comTexto(page, "#guia-conteudo", "Dica 1 de 3"), 4000);
  await visivel(comTexto(page, "#guia-conteudo", "Faltou informação nos slides"));
  await visivel(comTexto(page, "#guia-conteudo .guia-ponte", "Ainda dá para corrigir! A Mostra vai até o meio-dia"));
  await botaoGuia(page, "Outra dica").click();
  await botaoGuia(page, "Outra dica").click();
  await visivel(comTexto(page, "#guia-conteudo", "Piquenique da Turma"));
  await botaoGuia(page, "Voltar para a tarefa").click();
});

await etapa("M2 · montar os 3 slides; recarregar no meio não perde nada; conferir e concluir", async () => {
  const sl = page.locator("#win-slides");
  await sl.locator("#slide-titulo-0").fill("Mostra de Descobertas");
  await sl.locator("#slide-subtitulo-0").fill("Sábado, 05/12 · Pátio coberto da escola");
  await sl.locator(".slide-miniatura").nth(1).click();
  await sl.locator("#slide-itens-1").fill("9h – Abertura com o coral\n09:30 – Visita aos estandes\n11h – Experimentos do 5º ano\n11h45 – Encerramento");
  await page.reload();
  await page.getByRole("button", { name: /Continuar como Bia, turma 5º B/ }).click();
  await oculto(page.locator("#login"));
  await visivel(comTexto(page, "#guia-conteudo", "Que bom ter você de volta, Bia!"));
  await botaoGuia(page, "Continuar a missão").click();
  await visivel(comTexto(page, "#guia-conteudo h3", "Montar os 3 slides"));
  // A segunda chance continua em aberto depois de recarregar.
  assert.match(await page.textContent("#guia-conteudo"), /Segunda chance: A Mostra vai até o meio-dia/);
  await visivel(comTexto(page, "#caderno .aviso-correcao", "Faltou informação nos slides"));
  await fecharPixel(page);
  await visivel(sl);
  assert.equal(await sl.locator("#slide-titulo-0").inputValue(), "Mostra de Descobertas", "o slide 1 deveria continuar preenchido depois de recarregar");
  await sl.locator(".slide-miniatura").nth(1).click();
  assert.match(await sl.locator("#slide-itens-1").inputValue(), /11h45 – Encerramento/);
  await sl.locator(".slide-miniatura").nth(2).click();
  await sl.locator("#slide-texto-2").fill("A entrada é pela portaria da Rua das Acácias. O evento é gratuito. Tragam uma garrafinha de água!");
  await sl.getByRole("button", { name: "Figura 🌱" }).click();
  await visivel(comTexto(page, "#win-slides .slide", "Rua das Acácias"));
  await captura(page, "33-m2-slides");
  await caderno(page).getByRole("button", { name: "Conferir slides" }).click();
  await visivel(comTexto(page, "#guia-conteudo", "Apresentação pronta!"));
  await visivel(comTexto(page, "#guia-conteudo .guia-ponte", "Você corrigiu o erro a tempo"));
  await visivel(comTexto(page, "#guia-conteudo .guia-proximo", "Falta só concluir a missão"));
  await botaoGuia(page, "Concluir a missão 🏅").click();
  await visivel(comTexto(page, "#cena .papel-cena s", "12"));
  await passarCena(page, "Os slides corrigidos chegaram às famílias e o pátio encheu", "33b-m2-cena-final");
  await visivel(comTexto(page, "#dq-dialog", "Selo Criador Digital"));
  await captura(page, "34-m2-selo");
  await fecharDialogo(page, "Ver meu resumo");
});

await etapa("M2 · resumo com os slides e registro do professor", async () => {
  const exe = page.locator("#missoes-execucao");
  await visivel(comTexto(page, "#missoes-execucao", "Sua apresentação"));
  const t = await exe.textContent();
  for (const x of ["Mostra de Descobertas", "11h45 – Encerramento", "Rua das Acácias", "Faltou informação nos slides — depois você consertou"]) assert.ok(t.includes(x), `resumo do aluno deveria conter: ${x}`);
  // No resumo, o texto dos slides continua branco, como na apresentação.
  const cores = await exe.locator(".slide").first().evaluate((s) => [...s.querySelectorAll("h2, p, li")].map((e) => getComputedStyle(e).color));
  assert.ok(cores.length && cores.every((c) => c === "rgb(255, 255, 255)"), `texto dos slides no resumo deveria ser branco (está ${cores.join(", ")})`);
  await exe.locator(".slide").first().scrollIntoViewIfNeeded();
  await captura(page, "35a-m2-resumo-slides");
  assert.equal((await page.textContent("#selos-numero")).trim(), "1");
  await fecharPixel(page);
  await exe.getByRole("tab", { name: "Para o professor" }).click();
  const prof = await exe.locator('[role="tabpanel"]:not([hidden])').textContent();
  assert.ok(prof.includes("EF04CO06") && prof.includes("Bia") && prof.includes("5º B"));
  assert.ok(prof.includes("nível 1, nível 2, nível 3"), "as dicas vistas deveriam aparecer no registro");
  await captura(page, "35-m2-resumo");
});

/* ----------------------------- Missão 3 ----------------------------- */
await etapa("M3 · o Pixel indica a próxima missão; escolher pelo catálogo; cartão “Missão 3” e apresentação", async () => {
  // A Bia pulou a Missão 1, então o Pixel sugere voltar a ela; ela escolhe a Missão 3 pelo catálogo.
  await abrirPixel(page);
  await visivel(comTexto(page, "#guia-conteudo .guia-proximo", "Próxima missão: A Manchete Suspeita"));
  await fecharPixel(page);
  await dock(page, "Missões").click();
  await page.getByRole("button", { name: "‹ Missões" }).click();
  // De volta ao catálogo, o Pixel sugere uma missão no meio da tela; a Bia escolhe outra.
  await fecharPixel(page);
  await page.getByRole("button", { name: "Começar: Revise antes de publicar" }).click();
  await visivel(comTexto(page, "#cena .titulo-missao", "Missão 3"));
  await page.click("#abertura-pular");
  await oculto(page.locator("#abertura"), 4000);
  await visivel(comTexto(page, "#guia-conteudo", "Missão de guardião!"), 8000);
  await visivel(comTexto(page, "#guia-conteudo", "2 fases"));
  await botaoGuia(page, "Começar a missão").click();
  await visivel(comTexto(page, "#guia-conteudo h3", "Encontrar os dados pessoais"));
});

await etapa("M3 Fase 1 · clicar na página: informação do projeto não é dado pessoal; dois enganos trazem a dica", async () => {
  const site = page.locator("#win-site");
  await visivel(site.locator('.item-pagina[data-item="titulo"]'));
  await captura(page, "36-m3-encontrar");
  await fecharPixel(page);
  await site.locator('.item-pagina[data-item="titulo"]').click();
  await visivel(comTexto(page, "#guia-conteudo", "O título fala do projeto"));
  await visivel(comTexto(page, '#win-site .item-pagina.engano[data-item="titulo"]', "pode ficar"));
  await fecharPixel(page);
  await site.locator('.item-pagina[data-item="contato"]').click();
  await visivel(comTexto(page, "#guia-conteudo", "Dica 1 de 3"), 4000);
  await botaoGuia(page, "Voltar para a tarefa").click();
});

await etapa("M3 Fase 1 · encontrar os 10 dados pessoais, com o risco explicado pelo Pixel", async () => {
  const site = page.locator("#win-site");
  assert.equal(await site.locator(".cartao-pessoa").count(), 3, "a página deveria ter 3 colegas");
  await site.locator('.item-pagina[data-item="lia-tel"]').click();
  await visivel(comTexto(page, "#guia-conteudo", "Qualquer pessoa poderia ligar"));
  await visivel(comTexto(page, "#caderno", "1 de 10"));
  await visivel(comTexto(page, "#caderno .conteudo-missao summary", "Para lembrar: Dados pessoais e privacidade"));
  // “Terminei de procurar” cedo demais: o Pixel avisa que ainda há dados, e o aluno pode seguir assim mesmo.
  await fecharPixel(page);
  await caderno(page).getByRole("button", { name: "Terminei de procurar" }).click();
  await visivel(comTexto(page, "#guia-balao.erro", "há 9 dados pessoais na página"));
  await visivel(caderno(page).locator(".seguir-erro").getByRole("button", { name: "Seguir assim mesmo" }));
  await captura(page, "36b-m3-terminei-cedo");
  await botaoGuia(page, "Tentar novamente").click();
  // Cada dado marcado traz o Pixel explicando o risco; o aluno lê e volta para a página.
  for (const id of PESSOAIS.filter((x) => x !== "lia-tel")) { await site.locator(`.item-pagina[data-item="${id}"]`).click(); await fecharPixel(page); }
  await visivel(comTexto(page, "#guia-conteudo", "Você encontrou todos os dados pessoais!"));
  await captura(page, "37-m3-encontrados");
  await proximaFase(page);
});

await etapa("M3 Fase 2 · corrigir a página com a prévia; tirar o que não é pessoal é apontado; publicar", async () => {
  await visivel(comTexto(page, "#guia-conteudo h3", "Corrigir e publicar"));
  await visivel(comTexto(page, "#guia-conteudo .guia-ponte", "Agora vamos corrigir a página"));
  const site = page.locator("#win-site");
  await visivel(site.locator('input[data-mostrar="lia-tel"]'));
  await botaoGuia(page, "Entendi").click();
  await caderno(page).getByRole("button", { name: "Conferir e publicar" }).click();
  await visivel(comTexto(page, "#guia-balao.erro", "itens ainda não conferem"));
  await visivel(caderno(page).locator(".seguir-erro").getByRole("button", { name: "Publicar assim mesmo" }));
  await botaoGuia(page, "Publicar assim mesmo").click();
  await passarCena(page, "ligou para a Lia", "37b-m3-cena-publicou");
  await visivel(comTexto(page, "#guia-conteudo", "Dica 1 de 3"), 4000);
  await botaoGuia(page, "Voltar para a tarefa").click();
  for (const id of ["lia-tel", "lia-rotina", "davi-end", "davi-saude", "caio-email"]) await site.locator(`input[data-mostrar="${id}"]`).uncheck();
  for (const p of ["lia", "davi", "caio"]) await site.locator(`input[data-primeiro="${p}"]`).check();
  await site.locator("input[data-desenho]").check();
  await site.locator("input[data-contagem]").check();
  await site.locator('input[data-mostrar="contato"]').uncheck();
  const previa = await site.locator(".pagina-turma").last().textContent();
  assert.ok(!previa.includes("98765") && !previa.includes("Lia Souza Prado") && previa.includes("pizza (2)"), "a prévia deveria refletir as mudanças");
  await captura(page, "38-m3-corrigir");
  await caderno(page).getByRole("button", { name: "Conferir e publicar" }).click();
  await visivel(comTexto(page, "#caderno .fb.erro", "contato da escola"));
  await visivel(comTexto(page, "#guia-balao.erro", "1 item ainda não confere"));
  await botaoGuia(page, "Tentar novamente").click();
  await site.locator('input[data-mostrar="contato"]').check();
  await caderno(page).getByRole("button", { name: "Conferir e publicar" }).click();
  await visivel(comTexto(page, "#guia-conteudo", "Página publicada!"));
  await botaoGuia(page, "Concluir a missão 🏅").click();
  await visivel(comTexto(page, "#cena .papel-cena", "de volta ao ar, corrigida"));
  await passarCena(page, "voltou ao ar sem nenhum dado pessoal");
  await visivel(comTexto(page, "#dq-dialog", "Selo Guardião dos Dados"));
  await fecharDialogo(page, "Ver meu resumo");
});

await etapa("M3 · resumo com a página antes e depois; o site mostra a versão publicada", async () => {
  const exe = page.locator("#missoes-execucao");
  await visivel(comTexto(page, "#missoes-execucao", "A página antes e depois"));
  const t = await exe.textContent();
  for (const x of ["Rascunho (antes)", "Versão publicada (depois)", "Dados pessoais que você encontrou", "Qualquer pessoa poderia ligar"]) {
    assert.ok(t.includes(x), `resumo do aluno deveria conter: ${x}`);
  }
  assert.equal((await page.textContent("#selos-numero")).trim(), "2");
  await fecharPixel(page);
  await exe.getByRole("tab", { name: "Para o professor" }).click();
  const prof = await exe.locator('[role="tabpanel"]:not([hidden])').textContent();
  for (const x of ["EF04CO07", "EF03CO09", "Título do projeto", "Contato da escola"]) assert.ok(prof.includes(x), `registro do professor deveria conter: ${x}`);
  await captura(page, "39-m3-resumo");
  await dock(page, "Site da turma").click();
  await visivel(comTexto(page, "#win-site", "PUBLICADA"));
  const pub = await page.locator("#win-site").textContent();
  assert.ok(!pub.includes("98765") && !pub.includes("Av. Brasil") && pub.includes("Projeto Horta Inteligente"), "a página publicada não deveria ter dados pessoais");
  await captura(page, "40-m3-publicada");
});

await etapa("Registro .json traz as produções das Missões 2 e 3", async () => {
  await dock(page, "Missões").click();
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Baixar registro (.json)" }).click(),
  ]);
  const caminho = path.join(CAPTURAS, "registro-bia.json");
  await download.saveAs(caminho);
  const m = JSON.parse(fs.readFileSync(caminho, "utf8")).alunos[0].missoes;
  assert.equal(m.convite.status, "concluida");
  assert.equal(m.privacidade.status, "concluida");
  assert.deepEqual(m.convite.fases.map((f) => f.id), ["slides"]);
  assert.deepEqual(m.privacidade.fases.map((f) => f.id), ["encontrar", "corrigir"]);
  assert.deepEqual(m.convite.habilidades, ["EF04CO06"]);
  assert.deepEqual(m.privacidade.habilidades, ["EF04CO07", "EF03CO09"]);
  assert.equal(m.convite.producoes.apresentacao.slides.length, 3);
  assert.deepEqual(m.convite.fases[0].dicasVistas, [1, 2, 3]);
  assert.equal(m.privacidade.producoes.dadosPessoaisEncontrados.length, 10);
  assert.deepEqual(m.privacidade.producoes.marcadosPorEngano, ["Título do projeto", "Contato da escola"]);
  assert.equal(m.privacidade.producoes.paginaPublicada.publicada, true);
  assert.equal(m.convite.fases[0].consequenciasVistas, 1);
  assert.equal(m.privacidade.fases[1].consequenciasVistas, 1);
  assert.deepEqual(m.convite.fases[0].consequencias.map((c) => c.id), ["incompleta"]);
  assert.deepEqual(m.privacidade.fases[1].consequencias.map((c) => c.id), ["publicou"]);
  assert.equal(m.convite.fases[0].corrigiuDepoisDaConsequencia, true);
  assert.equal(m.privacidade.fases[1].corrigiuDepoisDaConsequencia, true);
});

await ctx.close();

/* ======================= Celular (390 × 844) ======================= */
const ctxCel = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const cel = await ctxCel.newPage();
usarPagina(cel, "falha-m23-celular");
vigiarConsole(cel, "celular");
await cel.goto(URL_APP);

await etapa("Celular · Missão 2: cartão da missão, Apresentações e caderno cabem na tela", async () => {
  await preencherEntrada(cel, "Leo", "5º C", "alunoF");
  // Primeira vez: o Pixel chega e o aluno escolhe por qual missão começar.
  await visivel(comTexto(cel, "#guia-conteudo", "Oi, Leo! Eu sou o Pixel."), 9000);
  assert.equal(await cel.locator("#guia .opcao-missao").count(), 4, "o Pixel deveria oferecer as 4 missões");
  await fecharPixel(cel);
  await dock(cel, "Missões").tap();
  await cel.getByRole("button", { name: "Começar: Slides da Mostra" }).tap();
  await visivel(comTexto(cel, "#cena .titulo-missao", "Missão 2"));
  await semRolagemHorizontal(cel, "cartão da Missão 2 (celular)");
  await captura(cel, "50-celular-m2-titulo");
  await cel.locator("#abertura-pular").tap();
  await oculto(cel.locator("#abertura"), 4000);
  await visivel(comTexto(cel, "#guia-conteudo", "Hora de criar!"), 8000);
  await botaoGuia(cel, "Começar a missão").tap();
  await visivel(cel.locator("#win-slides"));
  await semRolagemHorizontal(cel, "apresentações (celular)");
  await cabeNaJanela(cel, "#win-slides", "apresentações (celular)");
  await captura(cel, "51-celular-slides");
  await fecharPixel(cel);
  await cel.locator("#guia-caderno").tap();
  await visivel(comTexto(cel, "#caderno .info-evento", "Sábado, 5 de dezembro"));
  assert.ok(await cel.locator("#guia.compacto").count(), "com o caderno aberto no celular, o balão deveria encolher");
  await semRolagemHorizontal(cel, "caderno da Missão 2 (celular)");
  await captura(cel, "52-celular-caderno-m2");
  await cel.locator("#caderno-fechar").tap();
});

await etapa("Celular · Missão 3: página para marcar e editor da página cabem na tela", async () => {
  await cel.evaluate(async () => {
    const { Engine, Aluno } = window.DigitalQuest;
    const st = Engine.estado("privacidade");
    st.status = "em-andamento";
    st.iniciadaEm = new Date().toISOString();
    st.faseAtual = 0;
    Aluno.salvar();
    await Engine.abrirMissao("privacidade");
  });
  await visivel(comTexto(cel, "#guia-conteudo h3", "Encontrar os dados pessoais"));
  const site = cel.locator("#win-site");
  await visivel(site.locator('.item-pagina[data-item="lia-tel"]'));
  await fecharPixel(cel);
  await site.locator('.item-pagina[data-item="lia-tel"]').tap();
  await visivel(comTexto(cel, '#win-site .item-pagina.achado[data-item="lia-tel"]', "dado pessoal"));
  await semRolagemHorizontal(cel, "site para marcar (celular)");
  await cabeNaJanela(cel, "#win-site", "site para marcar (celular)");
  await captura(cel, "53-celular-m3-marcar");
  await cel.evaluate(async () => {
    const { Engine, Aluno } = window.DigitalQuest;
    const st = Engine.estado("privacidade");
    st.fases.encontrar.concluida = true;
    st.faseAtual = 1;
    Aluno.salvar();
    await Engine.abrirMissao("privacidade");
  });
  await visivel(comTexto(cel, "#guia-conteudo h3", "Corrigir e publicar"));
  await visivel(site.locator('input[data-mostrar="lia-tel"]'));
  await fecharPixel(cel);
  await site.locator('input[data-mostrar="lia-tel"]').uncheck();
  assert.ok(!(await site.locator(".pagina-turma").last().textContent()).includes("98765"));
  await semRolagemHorizontal(cel, "site da turma em edição (celular)");
  await cabeNaJanela(cel, "#win-site", "site da turma (celular)");
  await captura(cel, "54-celular-m3-corrigir");
});

await ctxCel.close();
await browser.close();
relatorio();
console.log(`Capturas de tela em: ${CAPTURAS}`);
