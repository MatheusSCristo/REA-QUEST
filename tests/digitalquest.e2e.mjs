// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Equipe DigitalQuest. Licença MIT: veja o arquivo LICENSE, na raiz do projeto.
// Teste de ponta a ponta do DigitalQuest — base comum e Missão 1 (A Manchete Suspeita).
// Uso: npm install && npm run test:m1
import path from "node:path";
import fs from "node:fs";
import assert from "node:assert/strict";
import {
  ARQUIVO, URL_APP, CAPTURAS, etapa, usarPagina, vigiarConsole, visivel, oculto, comTexto, guia, botaoGuia, caderno, dock,
  semRolagemHorizontal, captura, preencherEntrada, cliqueNoGuia, proximaFase, marcar, abrirNavegador, relatorio, passarCena,
  abrirPixel, fecharPixel,
} from "./comum.mjs";

// Ficha de cada site: 3 perguntas (desde 30/11/2026).
const RESPOSTAS_FONTES = {
  loja: { evid: "nao", vende: "sim", diz: "confirma" },
  blog: { evid: "vaga", vende: "nao", diz: "confirma" },
  reportagem: { evid: "conferivel", vende: "nao", diz: "contradiz" },
  instituicao: { evid: "conferivel", vende: "nao", diz: "contradiz" },
};
const NOMES_FONTES = { loja: "Empório Vida Leve", blog: "Cantinho da Cida", reportagem: "Correio do Vale", instituicao: "Instituto Saúde em Foco" };
const cartaoFonte = (page, id) => page.locator(`details.fonte-card[data-fonte="${id}"]`);
const abertas = (page) => page.locator("details.fonte-card").evaluateAll((els) => els.filter((d) => d.open).map((d) => d.dataset.fonte));

/** Passa pela apresentação do Pixel (um balão só) até a fase 1 da Missão 1. */
async function apresentacaoDoGuia(page, nome) {
  await abrirPixel(page);
  await visivel(comTexto(page, "#guia-conteudo", `Oi, ${nome}! Missão de detetive!`), 8000);
  await visivel(comTexto(page, "#guia-conteudo", "2 fases"));
  assert.equal(await page.locator('#guia button:has-text("Continuar ›")').count(), 0, "a apresentação deveria caber num balão só");
  await botaoGuia(page, "Começar a missão").click();
  await visivel(comTexto(page, "#guia-conteudo h3", "Conferir em outras fontes"));
}

/** O balão da fala fica acima do personagem que fala, com o centro sobre ele. */
async function falaSobre(page, indiceAtor) {
  const fala = await page.locator("#cena .fala").boundingBox();
  const ator = await page.locator("#cena .ator").nth(indiceAtor).boundingBox();
  const centroFala = fala.x + fala.width / 2;
  assert.ok(fala.y + fala.height <= ator.y + ator.height * 0.25, "a fala deveria ficar acima da cabeça de quem fala");
  assert.ok(centroFala >= ator.x - fala.width / 2 && centroFala <= ator.x + ator.width + fala.width / 2, "a fala deveria ficar sobre quem fala");
}

const browser = await abrirNavegador();

/* ======================= Computador (1366 × 768) ======================= */
const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, acceptDownloads: true });
const page = await ctx.newPage();
usarPagina(page, "falha");
vigiarConsole(page, "computador");
await page.goto(URL_APP);

await etapa("Arquivo sem os “+” indevidos e com os personagens embutidos (CC0)", async () => {
  const html = fs.readFileSync(ARQUIVO, "utf8");
  assert.equal((html.match(/\n\+\s*<details/g) || []).length, 0);
  assert.ok(html.includes("Kenney") && html.includes("CC0"), "crédito dos personagens deveria estar no arquivo");
  // Licença do conteúdo do DigitalQuest (CC BY-SA 4.0, desde 08/12/2026): aparece na tela de entrada.
  assert.ok(html.includes('rel="license" href="https://creativecommons.org/licenses/by-sa/4.0/"'), "o arquivo deveria declarar a licença CC BY-SA 4.0");
  await visivel(page.locator("#login .nota-licenca a[href*='by-sa/4.0']"));
  // Código do app sob a licença MIT (desde 08/12/2026): o aviso completo vai no próprio arquivo,
  // depois do <meta charset> (que precisa ficar nos primeiros 1024 bytes), e a nota da entrada cita a MIT.
  assert.ok(html.includes("Copyright (c) 2026 Equipe DigitalQuest") && html.includes("Permission is hereby granted, free of charge"), "o arquivo deveria trazer o aviso da licença MIT");
  assert.ok(html.indexOf('<meta charset="utf-8">') < 1024, "o <meta charset> deveria continuar no começo do arquivo");
  await visivel(page.locator("#login .nota-licenca a[href*='license/mit']"));
  const ids = await page.evaluate(() => Object.keys(window.DigitalQuest.SPRITES));
  for (const id of ["robo", "professora", "alunoA", "alunoB", "alunoC", "alunoD", "alunoE", "alunoF", "rafa", "julia", "diretor"]) {
    assert.ok(ids.includes(id), `deveria haver o personagem ${id}`);
  }
});

await etapa("Entrada do aluno valida o nome e oferece seis personagens", async () => {
  await visivel(page.locator("#login"));
  // Desde 08/12/2026 a entrada não pede a inicial do sobrenome.
  assert.equal(await page.locator("#login-inicial").count(), 0, "a entrada não deveria pedir a inicial do sobrenome");
  assert.ok(!/sobrenome/i.test(await page.textContent("#login-form")), "a entrada não deveria falar em sobrenome antes de um erro");
  await page.fill("#login-nome", "Ana Clara");
  await page.fill("#login-turma", "5º A");
  await page.click("#login-form button[type=submit]");
  await visivel(comTexto(page, "#login-erro", "só o primeiro nome"));
  assert.equal(await page.locator(".avatar-opcao img").count(), 6);
  await semRolagemHorizontal(page, "entrada (computador)");
  await captura(page, "01-computador-entrada");
  await page.fill("#login-nome", "");
  await preencherEntrada(page, "Ana", "5º A", "alunoC");
});

await etapa("O aluno escolhe a primeira missão; abertura: cartão “Missão 1”, falas sobre quem fala, o Rafa e o zoom no computador", async () => {
  // Primeira vez: nenhuma missão começa sozinha. O Pixel chega e o aluno escolhe por qual começar.
  await visivel(comTexto(page, "#guia.falando #guia-conteudo", "Oi, Ana! Eu sou o Pixel."), 9000);
  assert.ok(await page.locator("#abertura").isHidden(), "nenhuma abertura deveria começar antes da escolha");
  assert.equal(await page.locator("#guia .opcao-missao").count(), 4, "o Pixel deveria oferecer as 4 missões");
  await captura(page, "01b-computador-escolher-missao");
  await page.getByRole("button", { name: /Missão 1: A Manchete Suspeita/ }).click();
  await visivel(page.locator("#abertura"));
  await visivel(comTexto(page, "#cena .titulo-missao", "Missão 1"));
  await visivel(comTexto(page, "#cena .titulo-missao h2", "A Manchete Suspeita"));
  assert.equal(await page.locator("#cena .ator").count(), 0, "o cartão de título vem antes dos personagens");
  assert.equal((await page.textContent("#abertura-continuar")).trim(), "Começar ›");
  await captura(page, "02-abertura-titulo");
  // Abertura curta: a aula da professora, Rafa, o aluno e o computador (4 cenas depois do cartão).
  assert.equal(await page.locator("#abertura-pontos span").count(), 5, "a abertura deveria ter o cartão e mais 4 cenas");
  await page.click("#abertura-continuar");
  await visivel(comTexto(page, "#cena .fala", "pesquisar sobre a gripe"));
  // A professora explica no quadro o que é notícia falsa, antes da história.
  await visivel(comTexto(page, "#cena .lousa.aula", "Notícia falsa ou verdadeira?"));
  assert.equal(await page.locator("#cena .lousa.aula li").count(), 4);
  assert.match(await page.textContent("#cena .lousa.aula"), /fake news/);
  await falaSobre(page, 0);
  const quadro = await page.locator("#cena .lousa.aula").boundingBox();
  const falaAula = await page.locator("#cena .fala").boundingBox();
  assert.ok(falaAula.x >= quadro.x + quadro.width || falaAula.y >= quadro.y + quadro.height, "a fala não deveria cobrir o quadro");
  await captura(page, "02b-abertura-professora");
  await page.click("#abertura-continuar");
  await visivel(comTexto(page, "#cena .fala strong", "Rafa"));
  await falaSobre(page, 1);
  await captura(page, "02c-abertura-rafa");
  await page.click("#abertura-continuar");
  await visivel(comTexto(page, "#cena .fala strong", "Ana"));
  await falaSobre(page, 0);
  await page.click("#abertura-continuar");
  await visivel(page.locator("#cena .escrivaninha .monitor-tela"));
  assert.equal((await page.textContent("#abertura-continuar")).trim(), "Ligar o computador ›");
  await captura(page, "04-abertura-computador");
  // Conta quantas vezes o som de robô do Pixel chegando é tocado.
  await page.evaluate(() => {
    const A = window.DigitalQuest.AudioDQ;
    A.chegadas = 0;
    const original = A.pixelChega.bind(A);
    A.pixelChega = (...args) => { A.chegadas++; return original(...args); };
  });
  await page.click("#abertura-continuar");
  await page.waitForTimeout(800);
  await oculto(page.locator("#abertura"), 6000);
  await visivel(page.locator("#guia"));
});

await etapa("Pixel entra com som de robô e fala grande no meio da tela; quieto, vira o ícone “Ajuda”; o painel de som funciona", async () => {
  await visivel(comTexto(page, "#guia-conteudo", "Oi, Ana! Missão de detetive!"), 8000);
  assert.equal(await page.evaluate(() => window.DigitalQuest.AudioDQ.chegadas), 1, "o Pixel deveria chegar com o som de robô");
  // Falando: o Pixel no meio da tela, com o fundo cinza cobrindo tudo por trás.
  await visivel(page.locator("#guia.falando"));
  const fundo = await page.locator("#guia").boundingBox();
  assert.ok(fundo.width >= 1360 && fundo.height >= 760, "o fundo cinza deveria cobrir a tela inteira");
  assert.notEqual(await page.locator("#guia").evaluate((g) => getComputedStyle(g).backgroundColor), "rgba(0, 0, 0, 0)", "o fundo atrás do Pixel deveria ser cinza");
  const fala = await page.locator("#guia-balao").boundingBox();
  const roboFalando = await page.locator("#guia-img").boundingBox();
  const centro = (fala.x + roboFalando.x + fala.width) / 2;
  assert.ok(Math.abs(centro - 683) < 140, "o Pixel e a fala deveriam ficar no meio da tela");
  assert.ok(roboFalando.width >= 150, "falando, o Pixel aparece grande");
  await captura(page, "06-computador-pixel");
  // Clicar fora (no fundo cinza) manda o Pixel para o canto: só o ícone, com “Ajuda”.
  await page.mouse.click(40, 400);
  await oculto(page.locator("#guia.falando"));
  assert.ok(await page.locator("#guia-balao").isHidden(), "quieto, o Pixel não fica com uma caixa aberta");
  const roboCanto = await page.locator("#guia-img").boundingBox();
  assert.ok(roboCanto.x > 1366 - 140 && roboCanto.y > 768 - 140 && roboCanto.width < 90, "quieto, o Pixel é um ícone no canto de baixo");
  await captura(page, "06b-computador-pixel-canto");
  // Painel de som: música, efeitos e volume; a escolha fica guardada neste navegador.
  await page.click("#audio-toggle");
  await visivel(page.locator("#audio-panel"));
  await page.locator("#audio-music").uncheck();
  assert.equal((await page.textContent("#audio-icone")).trim(), "🔔", "sem música, o botão mostra só os efeitos");
  await captura(page, "06a-computador-painel-som");
  await page.click("#audio-close");
  await oculto(page.locator("#audio-panel"));
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem("dq:v1:audio")).musica), false);
  assert.ok(await page.locator("#profile-avatar.com-imagem").count(), "o perfil deveria mostrar o personagem escolhido");
  await semRolagemHorizontal(page, "desktop (computador)");
});

await etapa("Criar pasta continua validando nome vazio e duplicado", async () => {
  await page.click("#new-folder");
  await page.fill("#folder-name", "Pesquisa");
  await page.click("#folder-form button[type=submit]");
  await visivel(comTexto(page, "#desktop-shortcuts li", "Pesquisa"));
  await page.click("#new-folder");
  await page.fill("#folder-name", "Pesquisa");
  await page.click("#folder-form button[type=submit]");
  assert.equal(await page.locator("#folder-dialog").evaluate((d) => d.open), true, "duplicada não deveria fechar o diálogo");
  await page.click("#cancel-folder");
});

await etapa("Fase 1 · a pesquisa já abre pronta; a instrução não entrega os tipos de site; o Pixel não cobre o caderno", async () => {
  await apresentacaoDoGuia(page, "Ana");
  await visivel(caderno(page));
  assert.match(await guia(page).textContent(), /Fase 1 de 2/);
  // O que a professora explicou fica no caderno, para rever.
  await visivel(comTexto(page, "#caderno .conteudo-missao summary", "Para lembrar: Notícia falsa ou verdadeira?"));
  assert.equal(await page.locator("#caderno .conteudo-missao li").count(), 4);
  const instrucao = await guia(page).textContent();
  assert.ok(!/uma loja, um blog/i.test(instrucao), "a instrução não deveria dizer os tipos de site");
  await visivel(page.locator("#browser-window"));
  await visivel(comTexto(page, "#browser-content", "4 resultados encontrados"));
  const jan = await page.locator("#browser-window").boundingBox();
  assert.ok(jan.width > 1366 * 0.55 && jan.height > 768 * 0.6, `o navegador deveria abrir grande (está ${Math.round(jan.width)}×${Math.round(jan.height)})`);
  // A instrução da fase aparece com o Pixel no meio da tela. “Entendi” o manda para o canto,
  // e o caderno e a janela não mudam de tamanho com isso.
  await page.waitForTimeout(300);
  await visivel(page.locator("#guia.falando"));
  const cad = await caderno(page).boundingBox();
  const jan2 = await page.locator("#browser-window").boundingBox();
  await captura(page, "07-computador-pesquisa-aberta");
  await botaoGuia(page, "Entendi").click();
  await oculto(page.locator("#guia.falando"));
  const cadDepois = await caderno(page).boundingBox();
  const janDepois = await page.locator("#browser-window").boundingBox();
  assert.equal(Math.round(cadDepois.height), Math.round(cad.height), "o caderno não deveria mudar de tamanho quando o Pixel fala ou vai para o canto");
  assert.equal(Math.round(janDepois.height), Math.round(jan2.height), "a janela não deveria mudar de tamanho");
  const robo = await page.locator("#guia-img").boundingBox();
  assert.ok(robo.y >= cad.y + cad.height - 12, "no canto, o robô não fica em cima do caderno");
  await captura(page, "07b-computador-pixel-no-canto");
  // Clicar no robô do canto mostra de novo o que fazer.
  await page.locator("#guia-robo").click();
  await visivel(comTexto(page, "#guia.falando #guia-conteudo h3", "Conferir em outras fontes"));
  await page.keyboard.press("Escape");
  await oculto(page.locator("#guia.falando"));
  await page.click("#guia-ajuda");
  await visivel(comTexto(page, "#guia-conteudo", "Dica 1 de 3"));
  await botaoGuia(page, "Voltar para a tarefa").click();
});

await etapa("Fase 1 · abrir um site abre a ficha dele; dois erros seguidos trazem a dica até o exemplo resolvido", async () => {
  await page.locator('#browser-content [data-ir="loja"]').click();
  await visivel(comTexto(page, "#guia-conteudo", "Você abriu Empório Vida Leve"));
  assert.deepEqual(await abertas(page), ["loja"], "só a ficha da loja deveria estar aberta");
  await captura(page, "08-computador-ficha-aberta");
  // A reação do Pixel é uma frase pequena ao lado do ícone, sem fundo cinza: não atrapalha o caderno.
  await visivel(page.locator("#guia.mini"));
  assert.equal(await page.locator("#guia.falando").count(), 0, "a reação não deveria abrir o Pixel no meio da tela");
  const frase = await page.locator("#guia-balao").boundingBox();
  const cadReacao = await caderno(page).boundingBox();
  assert.ok(frase.width < 300 && frase.y >= cadReacao.y + cadReacao.height - 2, "a frase fica pequena, ao lado do ícone, abaixo do caderno");
  await botaoGuia(page, "Ok").click();
  await oculto(page.locator("#guia.mini"));
  for (const [q, v] of Object.entries({ ...RESPOSTAS_FONTES.loja, vende: "nao" })) await marcar(page, `fonte-loja-${q}`, v);
  await cartaoFonte(page, "loja").getByRole("button", { name: "Conferir ficha" }).click();
  await visivel(comTexto(page, "#guia-balao.erro", "Ficha de Empório Vida Leve"));
  assert.ok(await page.locator("#guia-conteudo:has-text('Dica 1 de 3')").count() === 0, "a dica não deveria aparecer no primeiro erro");
  await botaoGuia(page, "Tentar novamente").click();
  await cartaoFonte(page, "loja").getByRole("button", { name: "Conferir ficha" }).click();
  await visivel(comTexto(page, "#guia-conteudo", "Dica 1 de 3"), 4000);
  await visivel(comTexto(page, "#guia-conteudo", "Percebi que esta parte está difícil"));
  await botaoGuia(page, "Outra dica").click();
  await visivel(comTexto(page, "#guia-conteudo", "Dica 2 de 3"));
  await botaoGuia(page, "Outra dica").click();
  await visivel(comTexto(page, "#guia-conteudo", "Comer cenoura"));
  await captura(page, "09-computador-dica");
  await botaoGuia(page, "Voltar para a tarefa").click();
  await marcar(page, "fonte-loja-vende", "sim");
  await cartaoFonte(page, "loja").getByRole("button", { name: "Conferir ficha" }).click();
  await visivel(comTexto(page, "#guia-conteudo", "Ficha de Empório Vida Leve conferida"));
  await visivel(comTexto(page, "#guia-conteudo", "Faltam 3 sites"));
  await captura(page, "10-computador-voltar-pesquisa");
  await botaoGuia(page, "Voltar para a pesquisa").click();
  await visivel(comTexto(page, "#browser-content", "4 resultados encontrados"));
  assert.equal(await page.locator("#browser-content .resultado.visitado").count(), 1, "a loja deveria aparecer como já acessada");
});

await etapa("Fase 1 · os outros sites; seguir com a ficha errada do blog; fechar e reabrir no meio; comparação precipitada recusada", async () => {
  let n = 1;
  for (const id of ["blog", "reportagem", "instituicao"]) {
    await page.locator(`#browser-content [data-ir="${id}"]`).click();
    await visivel(cartaoFonte(page, id).locator(".fonte-corpo"));
    assert.deepEqual(await abertas(page), [id], `só a ficha de ${NOMES_FONTES[id]} deveria estar aberta`);
    await fecharPixel(page);
    // No blog, o aluno erra e prefere seguir assim mesmo: o erro vai junto para a comparação.
    const respostas = id === "blog" ? { ...RESPOSTAS_FONTES.blog, evid: "conferivel" } : RESPOSTAS_FONTES[id];
    for (const [q, v] of Object.entries(respostas)) await marcar(page, `fonte-${id}-${q}`, v);
    await cartaoFonte(page, id).getByRole("button", { name: "Conferir ficha" }).click();
    if (id === "blog") {
      await visivel(comTexto(page, "#guia-balao.erro", "Ficha de Cantinho da Cida"));
      await visivel(botaoGuia(page, "Seguir assim mesmo"));
      await visivel(comTexto(page, "#caderno .seguir-erro", "seguir com ela assim mesmo"));
      await captura(page, "10b-computador-seguir-com-erro");
      // O aluno fecha o Pixel (clicando fora) e usa o botão que ficou no caderno.
      await fecharPixel(page);
      await cartaoFonte(page, id).locator(".seguir-erro").getByRole("button", { name: "Seguir assim mesmo" }).click();
      await visivel(comTexto(page, `details.fonte-card[data-fonte="blog"] .chip-erro`, "Seguiu com erro"));
    }
    n += 1;
    // No último site, o Pixel já leva para a comparação.
    await visivel(comTexto(page, "#guia-conteudo", n < 4 ? `Ficha de ${NOMES_FONTES[id]} ${id === "blog" ? "guardada" : "conferida"}` : "Você conferiu os quatro sites!"));
    if (n < 4) {
      await botaoGuia(page, "Voltar para a pesquisa").click();
      await visivel(comTexto(page, "#browser-content", "resultados encontrados"));
    }
    if (n === 2) {
      await page.click('[data-close-window="navegador"]');
      await page.click("#caderno-fechar");
      await oculto(page.locator("#browser-window"));
      await oculto(caderno(page));
      await dock(page, "Navegador").click();
      await visivel(page.locator("#browser-window"));
      await page.click("#guia-caderno");
      await visivel(caderno(page));
      assert.equal(await page.locator("details.fonte-card .chip-ok").count(), 1, "a ficha conferida deveria continuar marcada");
      assert.equal(await page.locator("details.fonte-card .chip-erro").count(), 1, "a ficha com erro deveria continuar marcada");
      assert.match(await page.evaluate(() => window.DigitalQuest.Guia.textoProgresso()), /2\/4 fichas/);
    }
  }
  await visivel(comTexto(page, "#guia-conteudo", "Você conferiu os quatro sites!"));
  await botaoGuia(page, "Ir para a comparação").click();
  await visivel(comTexto(page, "#caderno h3", "Comparação das fontes"));
  // A ficha errada do blog aparece marcada na tabela da comparação.
  await visivel(comTexto(page, "#caderno table", "Cantinho da Cida ⚠ com erro"));
  await marcar(page, "conclusao-fontes-final", "empate");
  await caderno(page).getByRole("button", { name: "Concluir comparação" }).click();
  await visivel(comTexto(page, "#guia-balao.erro", "Repense a comparação"));
  await visivel(comTexto(page, "#caderno .fb.erro", "Fontes não valem todas o mesmo"));
  await visivel(caderno(page).locator(".seguir-erro").getByRole("button", { name: "Seguir assim mesmo" }));
  await botaoGuia(page, "Tentar novamente").click();
  await marcar(page, "conclusao-fontes-final", "evidencias");
  await caderno(page).getByRole("button", { name: "Concluir comparação" }).click();
  await visivel(comTexto(page, "#guia-conteudo", "Comparação concluída"));
  assert.equal(await page.locator("#caderno .seguir-erro button").count(), 0, "depois de acertar, o “Seguir assim mesmo” some");
  await visivel(comTexto(page, "#guia-conteudo .guia-proximo", "Próximo passo: Decisão final"));
  await proximaFase(page);
});

await etapa("Fase 2 · usar a notícia mesmo assim leva à cena da nota zero, e o aluno decide de novo", async () => {
  await visivel(comTexto(page, "#guia-conteudo h3", "Decisão final"));
  await visivel(comTexto(page, "#guia-conteudo .guia-ponte", "Você comparou as fontes"));
  assert.match(await guia(page).textContent(), /Fase 2 de 2/);
  assert.equal(await page.locator("#caderno .stepper li").count(), 2, "a missão deveria ter 2 fases");
  // 6 motivos: 3 a favor do site do Rafa misturados a 3 contra.
  assert.equal(await page.locator('input[name="motivos-motivos"]').count(), 6, "deveria haver 6 motivos");
  for (const id of ["compartilhamentos", "cientistas", "blog"]) assert.ok(await page.locator(`input[name="motivos-motivos"][value="${id}"]`).count(), `deveria haver o motivo a favor “${id}”`);
  await captura(page, "11-computador-ponte");
  await botaoGuia(page, "Entendi").click();
  await marcar(page, "decisao-decisao", "usar");
  await page.locator('input[name="motivos-motivos"][value="compartilhamentos"]').check();
  await page.locator('input[name="motivos-motivos"][value="cientistas"]').check();
  await caderno(page).getByRole("button", { name: "Enviar para a professora" }).click();
  // Sem nota zero (sugestão de 07/12/2026): a professora devolve o trabalho com uma pergunta.
  await visivel(comTexto(page, "#cena .papel-cena", "Vamos rever juntos?"));
  await visivel(comTexto(page, "#cena .fala", "Vamos pensar juntos"));
  assert.ok(!/nota|zero/i.test(await page.textContent("#cena")), "a cena não deveria falar em nota");
  await page.waitForTimeout(500);
  await captura(page, "11b-cena-nota-zero");
  assert.equal(await page.locator("#abertura-pontos span").count(), 2, "a cena de consequência deveria ter 2 telas");
  await page.click("#abertura-continuar");
  // A história continua: a professora dá uma segunda chance.
  await visivel(comTexto(page, "#cena .fala", "Errar faz parte de aprender"));
  assert.equal((await page.textContent("#abertura-continuar")).trim(), "Corrigir agora ›");
  await page.waitForTimeout(500);
  await captura(page, "11c-cena-segunda-chance");
  await page.click("#abertura-continuar");
  await oculto(page.locator("#abertura"), 4000);
  await visivel(comTexto(page, "#guia-balao.erro", "O trabalho precisa ser revisto"));
  await visivel(comTexto(page, "#guia-conteudo .guia-reflexao", "Para pensar"));
  await visivel(comTexto(page, "#guia-conteudo .guia-ponte", "Ainda dá para corrigir"));
  await visivel(comTexto(page, "#caderno .aviso-correcao", "Segunda chance"));
  await captura(page, "11d-computador-segunda-chance");
  await botaoGuia(page, "Corrigir agora").click();
  assert.match(await page.textContent("#guia-conteudo"), /Segunda chance: A professora deixou vocês refazerem/);
});

await etapa("Fase 2 (última) · motivos a favor da notícia não justificam “não usar”; a cena final dá nota 10", async () => {
  await marcar(page, "decisao-decisao", "nao-usar");
  await page.locator('input[name="motivos-motivos"][value="cientistas"]').uncheck();
  await page.locator('input[name="motivos-motivos"][value="evidencias"]').check();
  await caderno(page).getByRole("button", { name: "Enviar para a professora" }).click();
  // Segundo erro seguido (depois da cena): o Pixel já traz a dica, citando o problema.
  await visivel(comTexto(page, "#guia-conteudo", "Esses motivos falam a favor da notícia"));
  await visivel(comTexto(page, "#guia-conteudo", "Dica 1 de 3"));
  await botaoGuia(page, "Voltar para a tarefa").click();
  await page.locator('input[name="motivos-motivos"][value="compartilhamentos"]').uncheck();
  await caderno(page).getByRole("button", { name: "Enviar para a professora" }).click();
  await visivel(comTexto(page, "#guia-balao.erro", "Escolha pelo menos dois motivos"));
  // O aluno manda assim mesmo, pelo botão do caderno: a professora dá nota 5 e deixa refazer.
  await fecharPixel(page);
  await caderno(page).locator(".seguir-erro").getByRole("button", { name: "Enviar assim mesmo" }).click();
  await visivel(comTexto(page, "#cena .papel-cena", "Decisão certa. Mas por quê?"));
  await passarCena(page, "como vocês sabem que ela é falsa", "11e-cena-justificativa");
  await visivel(comTexto(page, "#guia-conteudo", "A justificativa não convenceu"), 4000);
  await botaoGuia(page, "Voltar para a tarefa").click();
  assert.match(await page.textContent("#caderno .aviso-correcao"), /refazerem a justificativa/);
  await page.locator('input[name="motivos-motivos"][value="fontes"]').check();
  await caderno(page).getByRole("button", { name: "Enviar para a professora" }).click();
  await visivel(comTexto(page, "#guia-conteudo", "Mensagem enviada"));
  await visivel(comTexto(page, "#guia-conteudo .guia-ponte", "Você corrigiu o erro a tempo"));
  await visivel(comTexto(page, "#caderno .aviso-correcao.feito", "Erro corrigido"));
  await visivel(comTexto(page, "#guia-conteudo .correcao", "A afirmação da manchete é falsa"));
  await visivel(comTexto(page, "#guia-conteudo .correcao", "profissional de saúde"));
  await visivel(comTexto(page, "#guia-conteudo .guia-proximo", "Falta só concluir a missão"));
  await botaoGuia(page, "Concluir a missão 🏅").click();
  // A cena final mostra o conserto: o zero riscado vira 10.
  await visivel(comTexto(page, "#cena .papel-cena", "Trabalho refeito"));
  assert.equal((await page.textContent("#cena .papel-cena strong")).trim(), "⭐", "sem nota: uma estrela no trabalho refeito");
  await visivel(comTexto(page, "#cena .fala", "refizeram o trabalho"));
  await page.waitForTimeout(500);
  await captura(page, "12a-cena-nota-dez");
  await page.click("#abertura-continuar");
  await visivel(comTexto(page, "#cena .fala", "Ainda bem que deu para refazer"));
  assert.equal((await page.textContent("#abertura-continuar")).trim(), "Ver meu selo ›");
  await page.click("#abertura-continuar");
  await oculto(page.locator("#abertura"), 4000);
  await visivel(comTexto(page, "#dq-dialog", "Selo Detetive Digital"));
  await captura(page, "12-computador-selo");
  await page.locator("#dq-dialog").getByRole("button", { name: "Ver meu resumo" }).click();
});

await etapa("Fim da missão: resumo, registro do professor e o Pixel levando à próxima missão", async () => {
  const exe = page.locator("#missoes-execucao");
  await visivel(comTexto(page, "#missoes-execucao", "A notícia que o Rafa mandou"));
  for (const t of ["Correio do Vale", "O que a comparação mostrou", "Não usar nem compartilhar", "Você errou, viu o que aconteceu e corrigiu", "O trabalho precisa ser revisto — depois você consertou",
    "A justificativa não convenceu — depois você consertou", "Você seguiu com erro em", "Cantinho da Cida ⚠ com erro"]) {
    assert.ok((await exe.textContent()).includes(t), `resumo do aluno deveria conter: ${t}`);
  }
  assert.equal((await page.textContent("#selos-numero")).trim(), "1");
  await visivel(comTexto(page, "#guia-conteudo", "Missão cumprida"));
  await visivel(comTexto(page, "#guia-conteudo .guia-proximo", "Próxima missão: Slides da Mostra"));
  await visivel(botaoGuia(page, "Começar a próxima missão ›"));
  await fecharPixel(page);
  await exe.getByRole("tab", { name: "Para o professor" }).click();
  const prof = await exe.locator('[role="tabpanel"]:not([hidden])').textContent();
  assert.ok(prof.includes("nível 1, nível 2, nível 3"), "registro do professor deveria mostrar os três níveis de dica da fase 1");
  assert.ok(prof.includes("Ana") && !prof.includes("Ana C.") && prof.includes("5º A"));
  assert.ok(prof.includes("EF05CO08"));
  assert.ok(prof.includes("viu a consequência numa cena e depois corrigiu na segunda chance: o trabalho precisa ser revisto; a justificativa não convenceu"), "o registro do professor deveria contar as consequências vistas e a correção");
  assert.ok(prof.includes("preferiu seguir com o erro: Ficha de Cantinho da Cida"), "o registro do professor deveria contar a ficha com que o aluno seguiu errando");
  await captura(page, "13-computador-resumo");
});

await etapa("Exportar registro (.json) com tentativas, erros e dicas", async () => {
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Baixar registro (.json)" }).click(),
  ]);
  const caminho = path.join(CAPTURAS, "registro-ana.json");
  await download.saveAs(caminho);
  const m = JSON.parse(fs.readFileSync(caminho, "utf8")).alunos[0].missoes.manchete;
  assert.equal(m.status, "concluida");
  assert.deepEqual(m.fases.map((f) => f.id), ["fontes", "mensagem"]);
  const f1 = m.fases[0];
  assert.ok(f1.erros >= 3, "fase 1 deveria registrar os erros da loja e da comparação");
  assert.deepEqual(f1.dicasVistas, [1, 2, 3]);
  assert.deepEqual(m.habilidades, ["EF05CO08"]);
  assert.equal(m.producoes.conclusaoDaComparacao, "evidencias");
  assert.match(m.producoes.decisao, /Não usar nem compartilhar/);
  assert.equal(m.producoes.pistasIdentificadas, undefined);
  assert.equal(m.fases[1].consequenciasVistas, 2);
  assert.deepEqual(m.fases[1].consequencias.map((c) => c.id), ["usou", "justificativa"]);
  assert.equal(m.fases[1].corrigiuDepoisDaConsequencia, true);
  assert.equal(m.fases[0].corrigiuDepoisDaConsequencia, false);
  assert.deepEqual(f1.seguiuComErro, ["Ficha de Cantinho da Cida"]);
});

await etapa("Impressão esconde o desktop e mostra o resumo", async () => {
  await page.evaluate(() => { window.print = () => {}; });
  await page.getByRole("button", { name: "Imprimir resumo" }).click();
  await page.emulateMedia({ media: "print" });
  assert.ok(await page.locator("#desktop").isHidden(), "desktop deveria sumir na impressão");
  assert.ok(await page.locator("#guia").isHidden(), "o Pixel não deveria aparecer na impressão");
  assert.ok(await page.locator("#area-impressao").isVisible(), "área de impressão deveria aparecer");
  assert.ok((await page.textContent("#area-impressao")).includes("Registro para o professor"));
  await page.emulateMedia({ media: "screen" });
});

await etapa("Janela: minimizar, restaurar e maximizar", async () => {
  await dock(page, "Navegador").click();
  const max = await page.locator("#browser-window").boundingBox();
  await page.click('[data-max-window="navegador"]');
  await page.waitForTimeout(300);
  const rest = await page.locator("#browser-window").boundingBox();
  assert.ok(rest.width < max.width - 100, "restaurar deveria diminuir a janela");
  await page.click('[data-max-window="navegador"]');
  await page.click('[data-min-window="navegador"]');
  await oculto(page.locator("#browser-window"));
});

await etapa("Recarregar: sem repetir a abertura, o Pixel sugere a próxima missão; outro aluno começa escolhendo a missão", async () => {
  await page.reload();
  await visivel(page.locator("#login"));
  await page.getByRole("button", { name: /Continuar como Ana, turma 5º A, 1 selo/ }).click();
  await oculto(page.locator("#login"));
  assert.ok(await page.locator("#abertura").isHidden(), "quem já começou não deveria rever a abertura sozinho");
  await visivel(comTexto(page, "#desktop-shortcuts li", "Pesquisa"));
  await visivel(comTexto(page, "#guia-conteudo", "Vamos para a próxima?"));
  await visivel(comTexto(page, "#guia-conteudo", "Slides da Mostra"));
  await captura(page, "15-computador-proxima-missao");
  await cliqueNoGuia(page, "Ver todas as missões");
  await visivel(comTexto(page, "#catalogo-cards", "Concluída 🏅"));
  await visivel(page.locator("#catalogo-cards article.card.sugerida").filter({ hasText: "Slides da Mostra" }));
  await fecharPixel(page);
  await page.click("#profile");
  await page.click("#menu-trocar");
  // A lista "Continuar" mostra o personagem de cada aluno (sem a inicial, é ele que diferencia colegas de mesmo nome).
  await visivel(page.locator("#login-lista button").filter({ hasText: "Ana · 5º A" }).locator("img.login-lista-avatar"));
  // Mesmo nome, turma e personagem: o app avisa que esse aluno já existe e sugere outro personagem.
  await page.fill("#login-nome", "Ana");
  await page.fill("#login-turma", "5º A");
  await page.locator('input[name="login-avatar"][value="alunoC"]').check();
  await page.click("#login-form button[type=submit]");
  await visivel(comTexto(page, "#login-erro", "escolha outro personagem"));
  assert.equal(await page.locator("#login-lista button").count(), 1, "o aluno repetido não deveria ser criado");
  await captura(page, "16b-computador-entrada-nome-repetido");
  await preencherEntrada(page, "Bruno", "5º A", "alunoA");
  await visivel(comTexto(page, "#guia-conteudo", "Oi, Bruno! Eu sou o Pixel."), 9000);
  assert.equal(await page.locator("#guia .opcao-missao").count(), 4);
  assert.equal((await page.textContent("#selos-numero")).trim(), "0");
  assert.equal(await comTexto(page, "#desktop-shortcuts li", "Pesquisa").count(), 0, "pasta da Ana não deveria aparecer para o Bruno");
});

await etapa("Registros deste computador exportam todos os alunos", async () => {
  await fecharPixel(page);
  await dock(page, "Missões").click();
  await page.click("#btn-registros");
  await visivel(comTexto(page, "#dq-dialog", "Registros deste computador"));
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.locator("#dq-dialog").getByRole("button", { name: "Baixar registros de todos (.json)" }).click(),
  ]);
  const caminho = path.join(CAPTURAS, "registros-todos.json");
  await download.saveAs(caminho);
  const dados = JSON.parse(fs.readFileSync(caminho, "utf8"));
  assert.equal(dados.alunos.length, 2);
  await page.locator("#dq-dialog").getByRole("button", { name: "Fechar" }).click();
});

await ctx.close();

/* ======================= Celular (390 × 844) ======================= */
const ctxCel = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const cel = await ctxCel.newPage();
usarPagina(cel, "falha-celular");
vigiarConsole(cel, "celular");
await cel.goto(URL_APP);

await etapa("Celular · entrada com seis personagens, cartão da missão, abertura (pulando no meio) e Pixel", async () => {
  await visivel(cel.locator("#login"));
  await semRolagemHorizontal(cel, "entrada (celular)");
  await captura(cel, "20-celular-entrada");
  await preencherEntrada(cel, "Carla", "5º B", "alunoE");
  await visivel(comTexto(cel, "#guia-conteudo", "Oi, Carla! Eu sou o Pixel."), 9000);
  await semRolagemHorizontal(cel, "escolha da missão (celular)");
  await captura(cel, "20b-celular-escolher-missao");
  await cel.getByRole("button", { name: /Missão 1: A Manchete Suspeita/ }).tap();
  await visivel(comTexto(cel, "#cena .titulo-missao", "Missão 1"));
  await semRolagemHorizontal(cel, "cartão da missão (celular)");
  await captura(cel, "21-celular-titulo");
  await cel.locator("#abertura-continuar").tap();
  await cel.locator("#abertura-continuar").tap();
  await visivel(comTexto(cel, "#cena .fala strong", "Rafa"));
  const atores = await cel.locator("#cena .ator").evaluateAll((els) => els.map((e) => { const r = e.getBoundingClientRect(); return [r.x, r.right]; }));
  assert.ok(atores.length === 2 && atores.every(([x, d]) => x >= -1 && d <= 392), "a Carla e o Rafa deveriam caber na largura do celular");
  const fala = await cel.locator("#cena .fala").boundingBox();
  assert.ok(fala.x >= 0 && fala.x + fala.width <= 391, "a fala deveria caber na largura do celular");
  await captura(cel, "22-celular-abertura-rafa");
  await cel.locator("#abertura-pular").tap();
  await oculto(cel.locator("#abertura"), 4000);
  await apresentacaoDoGuia(cel, "Carla");
  await semRolagemHorizontal(cel, "fase 1 (celular)");
  const g = await cel.locator("#guia-balao").boundingBox();
  assert.ok(g.x >= 0 && g.x + g.width <= 390, "o balão do Pixel deveria caber na largura do celular");
});

await etapa("Celular · pesquisa aberta em tela cheia; abrir um site e depois o caderno mostra a ficha dele", async () => {
  await visivel(cel.locator("#browser-window"));
  await visivel(comTexto(cel, "#browser-content", "4 resultados encontrados"));
  assert.ok(await caderno(cel).isHidden(), "no celular o caderno começa fechado");
  await semRolagemHorizontal(cel, "navegador (celular)");
  await captura(cel, "23-celular-pesquisa");
  await fecharPixel(cel);
  await cel.locator('#browser-content [data-ir="loja"]').tap();
  await visivel(comTexto(cel, "#guia-conteudo", "toque no caderno"));
  await captura(cel, "24-celular-site");
  await botaoGuia(cel, "Ok").tap();
  await oculto(cel.locator("#guia.falando"));
  await captura(cel, "24b-celular-pixel-no-canto");
  await cel.locator("#guia-caderno").tap();
  await visivel(caderno(cel));
  assert.ok(await cel.locator("#guia.compacto").count(), "com o caderno aberto no celular, o balão deveria encolher");
  assert.deepEqual(await abertas(cel), ["loja"]);
  await cel.locator('#caderno input[name="fonte-loja-evid"][value="nao"]').tap();
  assert.ok(await cel.locator('#caderno input[name="fonte-loja-evid"][value="nao"]').isChecked());
  await semRolagemHorizontal(cel, "caderno (celular)");
  await captura(cel, "25-celular-ficha");
  await cel.locator("#guia-ajuda").tap();
  await visivel(comTexto(cel, "#guia-conteudo", "Dica 1 de 3"));
  const caixa = await cel.locator("#guia-balao").boundingBox();
  assert.ok(caixa.x >= 0 && caixa.x + caixa.width <= 390, "a dica deveria caber na largura do celular");
  await botaoGuia(cel, "Voltar para a tarefa").tap();
});

await etapa("Progresso salvo com as fases antigas continua na fase certa", async () => {
  // Aluno que estava na antiga “Investigação da matéria” (fase 2 de 4): volta para a comparação das fontes.
  await cel.evaluate(async () => {
    const { Engine, Aluno } = window.DigitalQuest;
    const fase = (concluida) => ({ concluida, tentativas: 0, erros: 0, errosSeguidos: 0, dicas: [], rascunho: {}, resposta: null, concluidaEm: null });
    Aluno.dados.missoes.manchete = {
      status: "em-andamento", faseAtual: 1, iniciadaEm: new Date().toISOString(), concluidaEm: null, eventos: [],
      fases: { impressao: fase(true), materia: fase(false), fontes: fase(false), mensagem: fase(false) },
    };
    Aluno.salvar();
    await Engine.abrirMissao("manchete");
  });
  await visivel(comTexto(cel, "#guia-conteudo h3", "Conferir em outras fontes"));
  assert.match(await guia(cel).textContent(), /Fase 1 de 2/);
  // Aluno que estava na antiga fase de lógica (5 de 6), com as fontes já comparadas: vai para a decisão.
  await cel.evaluate(async () => {
    const { Engine, Aluno } = window.DigitalQuest;
    const st = Aluno.dados.missoes.manchete;
    delete st.faseIds;
    st.faseAtual = 4;
    st.fases.fontes.concluida = true;
    Aluno.salvar();
    await Engine.abrirMissao("manchete");
  });
  await visivel(comTexto(cel, "#guia-conteudo h3", "Decisão final"));
  assert.match(await guia(cel).textContent(), /Fase 2 de 2/);
});

await ctxCel.close();
await browser.close();
relatorio();
console.log(`Capturas de tela em: ${CAPTURAS}`);
