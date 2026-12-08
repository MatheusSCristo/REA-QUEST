# DigitalQuest

**DigitalQuest** é um Recurso Educacional Aberto (REA) para ensinar Computação na escola. Ele simula um computador (inspirado no Ubuntu) dentro do navegador, e o aluno resolve missões escolares usando os apps desse computador: navegador, arquivos, editor de texto, apresentações, mensagens e o site da turma.

As missões jogáveis foram pensadas para o 5º ano e retomam habilidades do 3º e do 4º ano da BNCC Computação. A janela Missões também traz propostas de atividades por disciplina para o 5º ao 9º ano.

## Como usar

**Online:** acesse <https://matheusscristo.github.io/REA-QUEST/> no navegador (Chrome, Edge ou Firefox), no computador ou no celular.

**Sem internet:**

1. Baixe o arquivo [`outputs/DigitalQuest.html`](outputs/DigitalQuest.html).
2. Abra o arquivo no navegador.

Não precisa de instalação nem servidor: o app inteiro, com imagens e sons, está nesse único arquivo. O `index.html` da raiz só serve para o site do GitHub Pages abrir o app.

- Cada aluno entra só com o **primeiro nome e a turma**, e escolhe um personagem. Nenhum outro dado é pedido.
- O progresso fica salvo **no navegador daquele computador**, separado por aluno. Nada é enviado para servidor, nem na versão online.
- O professor recebe o registro de cada aluno pelo resumo final (**Imprimir resumo** ou **Baixar registro (.json)**). Também pode usar **Registros deste computador**, na janela Missões, que exporta todos os alunos daquela máquina.

## As missões

Cada missão começa com uma abertura animada e tem no máximo 2 fases (a Missão 2 tem uma só). O robô **Pixel** guia o aluno e oferece dicas em 3 níveis. Errar não zera nada: o aluno vê a consequência da escolha e tem uma segunda chance.

| Missão | O que o aluno faz | Habilidades (BNCC Computação) | Selo |
|---|---|---|---|
| 1. A Manchete Suspeita | Confere uma notícia de saúde em quatro sites e decide se pode usá-la no trabalho. | EF05CO08 | Detetive Digital |
| 2. Slides da Mostra | Monta e revisa uma apresentação de 3 slides para a Mostra de Descobertas da escola. | EF04CO06 | Criador Digital |
| 3. Revise antes de publicar | Encontra e retira os dados pessoais da página do projeto antes de publicá-la. | EF04CO07 e EF03CO09 | Guardião dos Dados |
| 4. Livre para usar? | Lê licenças (copyright, Creative Commons, domínio público, software livre) e usa as obras com o crédito certo. | EF05CO09 | Cultura Livre |

Os sites, nomes, e-mails e demais dados que aparecem nas missões são **fictícios**.

O planejamento completo, com as respostas esperadas e o histórico de decisões, está em [`outputs/PLANEJAMENTO.md`](outputs/PLANEJAMENTO.md).

## Estrutura do repositório

| Pasta | Conteúdo |
|---|---|
| `outputs/` | O app (`DigitalQuest.html`), o protótipo original (`DigitalQuest-v0-prototipo.html`), o planejamento e o roteiro da Missão 4. |
| `fontes/personagens/` | As imagens dos personagens que são embutidas no app, com o [LEIA-ME](fontes/personagens/LEIA-ME.md) e a licença da Kenney. |
| `fontes/originais/` | Cópia original de imagens que foram editadas. |
| `ferramentas/` | Scripts Node que geram as variações de cor dos personagens e embutem as imagens no HTML. |
| `tests/` | Testes automatizados de ponta a ponta (Playwright), em tela de computador e de celular. |

## Testes

Os testes usam o `playwright-core` e um Chromium instalado na máquina.

```
cd tests
npm install
npx playwright-core install chromium
npm test
```

Se preferir usar outro Chromium, informe o caminho do executável na variável `DQ_NAVEGADOR`. As capturas de tela dos testes são gravadas em `tests/capturas/`, que não vai para o repositório.

## Licença

O DigitalQuest tem **duas licenças**: uma para o conteúdo didático e outra para o código.

| O quê | Licença | Texto completo |
|---|---|---|
| Conteúdo didático original | Creative Commons CC BY-SA 4.0 | [`LICENSE-CONTEUDO`](LICENSE-CONTEUDO) |
| Código (HTML, CSS, JavaScript e scripts) | MIT | [`LICENSE`](LICENSE) |
| Personagens (Kenney) | CC0 1.0 | [`fontes/personagens/LICENCA-Kenney-CC0.txt`](fontes/personagens/LICENCA-Kenney-CC0.txt) |
| Música e efeitos sonoros | CC0 1.0 | — |

### Conteúdo didático: CC BY-SA 4.0

[![Licença Creative Commons CC BY-SA 4.0](https://licensebuttons.net/l/by-sa/4.0/88x31.png)](https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br)

O conteúdo didático original está sob a licença **Creative Commons Atribuição-CompartilhaIgual 4.0 Internacional (CC BY-SA 4.0)**. Isso inclui:

- os textos das missões, as histórias e as falas dos personagens;
- os sites, as notícias e os demais materiais fictícios usados nas missões;
- as atividades, as dicas e os comentários do Pixel;
- o planejamento ([`outputs/PLANEJAMENTO.md`](outputs/PLANEJAMENTO.md)) e o roteiro da Missão 4.

Isso vale **mesmo quando o texto está escrito dentro do código**, como nos dados das missões do `DigitalQuest.html`.

Você pode copiar, distribuir, adaptar e usar esse conteúdo, inclusive para fins comerciais, desde que:

- **dê o crédito** ("DigitalQuest, Equipe DigitalQuest"), informe a licença com o link e indique se fez alterações;
- **compartilhe as adaptações** sob a mesma licença (CC BY-SA 4.0).

Resumo da licença em português: <https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br>.

### Código: MIT

O código está sob a **licença MIT** (Copyright (c) 2026 Equipe DigitalQuest). Isso inclui:

- a estrutura HTML, o CSS e o JavaScript do app (`outputs/DigitalQuest.html`, o protótipo `outputs/DigitalQuest-v0-prototipo.html` e o `index.html`);
- os scripts de `ferramentas/` e de `tests/`.

A MIT permite usar, copiar, modificar e distribuir o código, inclusive em projetos fechados ou comerciais, desde que o aviso de copyright e o texto da licença sejam mantidos. O código é oferecido sem garantia.

O texto da MIT também está no começo do `DigitalQuest.html`, para o aviso acompanhar o arquivo quando ele circular sozinho.

**Na prática:**

- Quem reaproveitar o código do app com textos próprios segue a MIT no código. Os textos novos podem ter a licença que a pessoa quiser.
- Quem adaptar as missões, as histórias ou as atividades precisa publicar a adaptação em CC BY-SA 4.0.

### Material de terceiros

- **Personagens:** imagens do pacote [Toon Characters 1](https://opengameart.org/content/toon-characters-1), da [Kenney](https://www.kenney.nl), sob **CC0 1.0** (domínio público). As variações de cor e os ajustes de rosto são obras derivadas, descritas no [LEIA-ME dos personagens](fontes/personagens/LEIA-ME.md).
- **Música e efeitos sonoros:** melodia e efeitos originais, criados por síntese sonora no próprio navegador, sob **CC0 1.0**.
- **Habilidades da BNCC:** os códigos e as descrições das habilidades são da Base Nacional Comum Curricular (Ministério da Educação), citados como referência.

### Dentro do app

As duas licenças aparecem na tela de entrada e embaixo das missões jogáveis, na janela Missões. O crédito dos personagens também fica na janela Missões, e o da música e dos efeitos, no painel de sons.
