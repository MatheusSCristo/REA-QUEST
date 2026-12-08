# DigitalQuest — planejamento e registro de desenvolvimento

Recurso Educacional Aberto que simula um computador (inspirado no Ubuntu) para ensinar Computação por meio de missões escolares. Público: 5º ao 9º ano; as três primeiras missões são do 5º ano, retomando habilidades do 3º e do 4º ano.

## Como usar

- Abra `DigitalQuest.html` direto no navegador (funciona offline, sem servidor).
- **Online** desde 08/12/2026, pelo GitHub Pages: <https://matheusscristo.github.io/REA-QUEST/>. O `index.html` da raiz do repositório só redireciona para `outputs/DigitalQuest.html`, que continua sendo a única cópia do app. O progresso continua só no navegador de cada aluno.
- **Entrada:** cada aluno informa **primeiro nome e turma**, e escolhe um entre **seis personagens** (tons de pele, cabelos e roupas diferentes). Não é pedido nenhum outro dado.
  - Desde 08/12/2026 a entrada não pede mais a inicial do sobrenome, a pedido do responsável pelo projeto.
  - Dois colegas com o mesmo nome na mesma turma se diferenciam pelo personagem. Nome, turma e personagem iguais são recusados com o aviso “Se for você, use Continuar. Se não for, escolha outro personagem.”
  - A lista “Continuar” mostra o rosto do personagem ao lado do nome.
  - Alunos criados antes de 08/12/2026 continuam com a inicial (“Ana C.”). O .json traz a inicial só nesses casos e passou a trazer o personagem.
- **Abertura animada:** cada missão começa com um **cartão “Missão N”** com o nome e a chamada da missão; depois vêm as cenas.
  - Missão 1:
    1. Na sala de aula, a professora Marta passa a pesquisa sobre a gripe.
    2. O colega **Rafa** conta que achou uma notícia incrível e quer colocar no trabalho.
    3. Em casa, o aluno vai conferir no computador novo.
    4. A câmera dá zoom na tela do monitor até ela virar o desktop.
  - A **fala aparece em cima de quem está falando**, com uma ponta apontando para o personagem.
  - Dá para avançar cena a cena ou clicar em “Pular abertura”. Quem já começou não revê a abertura sozinho; no catálogo há “Rever a abertura”.
- **Personagens da história:** Professora Marta, os colegas Rafa e Júlia e o Diretor Paulo, que aparecem nas aberturas.
- **Pixel:** o robô entra andando e guia o aluno durante toda a missão, falando por um balão. Ele:
  - apresenta a missão, explica cada fase e comenta as respostas;
  - dá as dicas em 3 níveis e comemora;
  - **reage ao que o aluno faz** (abrir um site, clicar numa informação da página, abrir o app da fase) com uma fala curta que some sozinha;
  - **liga as fases**: ao concluir uma fase, anuncia o próximo passo; ao começar a seguinte, explica por que ela vem agora;
  - **liga as missões**: ao terminar uma missão, oferece “Começar a próxima missão”. Ao voltar ao computador, sugere a próxima missão, que também aparece destacada no catálogo.
  - O botão **?** pede ajuda e o **📓** abre ou fecha o caderno.
  - Enquanto o aluno trabalha, o balão encolhe para não cobrir a tela.
- **Caderno de investigação:** guarda as atividades de cada fase (fichas, listas de conferência).
  - **Telas largas:** divide a tela com o app. O balão do Pixel fica encaixado embaixo do caderno, na coluna dele, ao lado do robô: não cobre a janela nem as fichas. Enquanto o balão está aberto, o caderno fica mais baixo; quando o balão encolhe, o caderno volta ao tamanho cheio.
  - **Celular:** abre por cima do app, e o balão do Pixel encolhe sozinho quando o caderno abre.
- **Apps:** cada missão já abre o app de que precisa (Navegador, Apresentações ou Site da turma).
  - Os apps abrem **maximizados**, e os botões − (minimizar), ❐/□ (restaurar/maximizar) e × (fechar) funcionam.
  - O dock tem sete apps: Arquivos, Navegador, Editor, Apresentações, Mensagens, Site da turma e Missões.
- **Progresso:** fica salvo **no navegador daquele computador** (localStorage), separado por aluno. Se o navegador bloquear o armazenamento, o app avisa e o progresso vale só enquanto a página estiver aberta.
- **Registros:** o professor recebe os dados pelo resumo final (**Imprimir resumo** ou **Baixar registro (.json)**) ou pela opção **Registros deste computador**, na janela Missões, que exporta todos os alunos daquela máquina.
- `DigitalQuest-v0-prototipo.html` é a cópia intocada do protótipo original.
- **Licença:** o conteúdo didático original do DigitalQuest está sob a licença **Creative Commons Atribuição-CompartilhaIgual 4.0 (CC BY-SA 4.0)**.
  - A nota, com o link e o selo da licença, aparece na tela de entrada e embaixo das missões jogáveis, na janela Missões. O arquivo também declara a licença no cabeçalho.
  - Os personagens continuam da Kenney, sob CC0.
  - A nota foi incluída pelo responsável pelo projeto numa cópia do arquivo, em 08/12/2026, e trazida para este. Desde então só existe esta cópia, `outputs/DigitalQuest.html`.
  - **Código sob MIT (08/12/2026):** a pedido do responsável pelo projeto, o código (HTML, CSS, JavaScript, `ferramentas/` e `tests/`) passou a ter licença própria: MIT, “Copyright (c) 2026 Equipe DigitalQuest”, no `LICENSE` da raiz. O texto da CC BY-SA 4.0 foi para o `LICENSE-CONTEUDO`.
    - Os textos didáticos continuam CC BY-SA 4.0 mesmo quando estão dentro do código (dados das missões).
    - As duas notas do app citam a MIT, e o `<head>` tem os dois `rel="license"`.
    - O aviso completo da MIT fica num comentário no `<head>`, para acompanhar o arquivo quando ele circular sozinho. O comentário vem depois do `<meta charset>`, que precisa ficar nos primeiros 1024 bytes; o teste confere.
    - Os scripts de `ferramentas/` e `tests/` começam com `SPDX-License-Identifier: MIT`.

## Situação da entrega

| Etapa | Conteúdo | Situação |
|---|---|---|
| A | Base comum + Missão 1 “A Manchete Suspeita” | Concluída |
| A.2 | Abertura animada, Pixel como guia, caderno de investigação, apps maximizados | Concluída |
| B | Apps novos + Missões 2 e 3 | Concluída |
| C | Mais personagens; Pixel ligando fases e missões e reagindo às ações | Concluída |
| D | Missões **mais objetivas** (26/11/2026), cartão “Missão N” na abertura, fala sobre quem fala, Pixel fora de cima do caderno. Fases: Missão 1 com 2 (4 sites + decisão); Missão 2 com 1 (só os 3 slides); Missão 3 com 2 (encontrar + corrigir) | **Concluída**: aguardando validação |
| E | Missão 4 “Livre para usar?” (EF05CO09): copyright, Creative Commons, domínio público, software livre e “grátis não é livre” | Concluída |
| F | **Escolhas com consequência** (30/11/2026): o aluno pode seguir com a escolha errada e vê numa cena o que aconteceria (nota zero, pátio vazio, página fora do ar, carta do autor), depois tenta de novo; cena final com o resultado bom em cada missão; motivos a favor da notícia na Missão 1; balão do Pixel encaixado sob o caderno; texto dos slides no resumo | **Concluída**: aguardando validação |
| G | **Segunda chance na história** (30/11/2026): depois da consequência, um personagem deixa o aluno corrigir; o caderno e o Pixel mostram o que corrigir; a cena final mostra o conserto (nota 0 → 10, o grupo avisado, o pátio que enche, a página de volta ao ar, a carta respondida); resumo e registro dizem que o aluno corrigiu | **Concluída**: aguardando validação |
| H | **Missões mais leves** (30/11/2026): Missão 1 com fichas de 3 perguntas e 6 motivos; Missão 3 com 3 colegas e 10 dados; Missão 4 com 5 obras, música CC BY e ficha de 1 pergunta; aberturas de 4 cenas, Pixel em 1 balão, consequência em 2 telas | **Concluída**: aguardando validação |
| I | **Seguir com erro em toda conferência** (01/12/2026): fichas, comparação, busca de dados, slides, página e crédito ganham no caderno “Seguir / Entregar / Publicar / Enviar assim mesmo”; nova consequência na Missão 1 (justificativa fraca, nota 5) | **Concluída**: aguardando validação |
| J | **Áudio** (01/12/2026): música de fundo e efeitos sintetizados (CC0), botão “Som” com painel; voz de robô do Pixel quando ele chega | **Concluída**: aguardando validação |
| K | **Conteúdo explicado** (01/12/2026): na abertura, a professora explica o tema no quadro (notícia falsa, criar conteúdo, dados pessoais, direitos autorais e licenças); o mesmo texto fica no caderno, em “📘 Para lembrar” | **Concluída**: aguardando validação |
| L | **Barra do Pixel e música mais baixa** (01/12/2026): em telas largas, o Pixel fala numa barra embaixo, ao lado do dock (só ícones); janela e caderno não mudam mais de tamanho. A música toca bem mais baixo e abaixa sozinha quando o Pixel chega ou toca um efeito | Música: **concluída**. Barra: **substituída** pela linha M |
| M | **Pixel no meio da tela** (01/12/2026): quando fala, o Pixel aparece grande no meio da tela, com o fundo cinza por trás; quieto, vira um ícone no canto com “Ajuda”, sem caixa aberta. Vale para computador e celular | **Concluída**: aguardando validação |
| N | **Sugestões de um revisor** (07/12/2026): Creative Commons e link da licença (Missão 4); erro sem nota, com uma pergunta para refletir; o aluno escolhe por qual missão começar; “Jogar de novo” uma missão concluída | **Concluída**: aguardando validação |

**Decisão de 07/12/2026 — sugestões de um revisor.** O responsável pelo projeto trouxe quatro sugestões de outra pessoa que testou o app.

1. **Creative Commons e link da licença (Missão 4):**
   - as obras com licença livre mostram o nome completo da licença e o link oficial, em “📜 Ler a licença”, que abre numa aba nova:
     - Horta: CC0 1.0 Universal, `creativecommons.org/publicdomain/zero/1.0/deed.pt-br`;
     - Brotos: Creative Commons Atribuição 4.0 Internacional, `creativecommons.org/licenses/by/4.0/deed.pt-br`;
     - Pincel Livre: GNU GPL 3, `gnu.org/licenses/gpl-3.0.html`;
   - os links da Creative Commons com `deed.pt-br` abrem em português (conferido em 07/12/2026; com `pt_BR` a página aparece em inglês);
   - no crédito, as opções dizem “Creative Commons BY 4.0” e “Creative Commons CC0”, e o link da licença entra sozinho no crédito montado e no cartaz;
   - o quadro da aula e o “📘 Para lembrar” dizem que cada licença Creative Commons tem um link que explica as regras.
2. **Erro sem nota, com reflexão:** o revisor achou pesado o “nota zero” da Missão 1.
   - A professora agora devolve o trabalho com 🤔 e “Vamos rever juntos?”. Ela pergunta de onde veio a informação e se os alunos conferiram. Na segunda tela, diz “Errar faz parte de aprender” e deixa refazer.
   - A justificativa fraca deixou de dar nota 5: a professora elogia a decisão e pergunta como eles sabem que a notícia é falsa.
   - A cena final não tem mais notas: o trabalho ganha uma ⭐.
   - **Sem cara fechada (08/12/2026):** a pedido do responsável pelo projeto, a professora e o diretor deixaram a pose “séria” (braços cruzados e cara fechada) nas cenas de erro das 4 missões. Agora falam com a pose de conversa, a mesma da segunda tela. O aluno continua com a pose triste.
     - O desenho original do diretor tinha sobrancelhas grossas e baixas e o bigode com as pontas para baixo, e parecia bravo mesmo falando. A pose de fala dele (`fontes/personagens/diretor/talk.png`) foi editada pela ferramenta `ferramentas/suavizar-rosto-diretor.mjs`: sobrancelhas mais finas, mais altas e com um arco leve, e o bigode virado com as pontas para cima.
     - O desenho original fica guardado em `fontes/originais/diretor-talk.png`, e a ferramenta sempre parte dele. A licença CC0 da Kenney permite essa obra derivada. A mudança vale para todas as falas do diretor.
   - Toda consequência, nas 4 missões, traz no Pixel um **“🤔 Para pensar”** antes de “Ainda dá para corrigir”:
     - Missão 1: o que você viu nos quatro sites; o que fazer antes de mandar para o grupo; que motivo mostra que a notícia é falsa;
     - Missão 2: o que uma família precisa saber para vir à Mostra;
     - Missão 3: quem pode ver uma página pública e o que ficou sabendo;
     - Missão 4: o que cada licença deixava fazer, e como você ia se sentir se a obra fosse sua.
3. **Escolher a ordem das missões:** na primeira vez, nenhuma missão começa sozinha. O Pixel chega, se apresenta e mostra as 4 missões, com uma frase curta de cada uma; no celular aparece só o nome. A abertura começa depois da escolha. As outras missões continuam no catálogo, em qualquer ordem.
4. **Jogar de novo:**
   - o botão aparece no resumo (no lugar de “Recomeçar missão”) e no card da missão concluída, no catálogo;
   - a missão recomeça da abertura, e o selo continua com o aluno;
   - a vez anterior fica guardada em `jogadasAnteriores`: o registro do professor avisa que é a 2ª (3ª…) vez, e o .json traz o resumo de cada vez anterior (situação, datas, tentativas, erros, dicas e consequências).

**Decisão de 01/12/2026 — Pixel no meio da tela.** O responsável pelo projeto não gostou da barra embaixo e descreveu o que queria: o Pixel aparece maior, no meio da tela, com o fundo cinza enquanto fala; quando não está falando, fica só um ícone no canto, com “Ajuda”, sem caixa aberta.

- **Falando:** o fundo cinza cobre a tela inteira; o robô grande (11rem) e a fala (até 36rem de largura) ficam no meio. No celular, o robô fica em cima e a fala embaixo, na largura da tela.
- **Voltar ao trabalho:** clicar fora da fala, apertar Esc, clicar no robô grande ou no botão da fala (“Entendi”, “Ok”, “Tentar novamente”…) manda o Pixel para o canto. Falas que pedem uma resposta (como “Próxima fase ›” e “Concluir a missão”) só fecham pelo botão.
- **Quieto:** o robô pequeno no canto de baixo, à direita, com o botão **“? Ajuda”** (dica) e o 📓 (abre o caderno). Clicar no robô mostra de novo a última fala, por exemplo o que fazer na fase.
- **O que mudou junto:**
  - a instrução da fase ganhou o botão **“Entendi”**; “Abrir o caderno” só aparece quando o caderno está fechado;
  - as reações do Pixel (abrir um site, marcar um dado pessoal) são uma **frase pequena ao lado do ícone**, sem fundo cinza, com “Ok” na mesma linha (pedido do responsável pelo projeto, para não interromper a cada clique). Elas somem sozinhas depois de alguns segundos ou quando o aluno volta a trabalhar, e ficam na faixa de baixo, sem cobrir o caderno;
  - quando o caderno abre, o Pixel volta para o canto;
  - a barra de baixo saiu, e o dock voltou ao centro, com os nomes;
  - o caderno não muda mais de tamanho em nenhum momento.
- **Testes:** os testes fecham o Pixel como um aluno faria (“Entendi”, “Ok” ou clicando fora) antes de mexer na tela, e conferem o fundo cinza cobrindo a tela, o Pixel grande no meio, o ícone no canto quando quieto e o caderno do mesmo tamanho.

**Decisão de 01/12/2026 — barra do Pixel.** O responsável pelo projeto achou ruim o caderno e o balão do Pixel um embaixo do outro, com o caderno encolhendo toda vez que o Pixel falava. Entre três desenhos (barra embaixo, Pixel dentro do caderno, balão que aparece e some), escolheu a **barra embaixo**.

- **Só em telas largas** (a partir de 70rem, quando o caderno fica ao lado da janela). No celular e em telas estreitas, o Pixel continua como antes.
- **Barra:** a faixa de baixo é do Pixel, como as falas de um jogo. O robô fica à esquerda e a fala ao lado. “PIXEL · FASE 1 DE 2” e o título ficam na mesma linha, o texto embaixo e os botões numa coluna à direita, sempre à vista.
- **Dock:** fica à direita da barra e mostra só os ícones, como no Ubuntu. O nome do app aparece ao passar o mouse, e os leitores de tela continuam lendo o nome.
- **Tamanhos fixos:** a janela e o caderno terminam acima da barra e não mudam mais de tamanho quando o Pixel fala ou encolhe (o teste confere isso).
- **Falas longas** (instrução com muitas linhas, dicas, conclusões) crescem para cima por um momento e voltam à barra quando o aluno clica para trabalhar. Com o caderno aberto, a barra termina antes dele: o que cresce cobre só o pé da janela, nunca o caderno.
- **Entrada:** o Pixel atravessa a tela da direita para a esquerda até o canto da barra.

**Decisão de 01/12/2026 — música mais baixa.** A música de fundo estava alta e encobria a voz do Pixel.

- A música passou a tocar num canal próprio, a 35% do volume de antes.
- Ela abaixa quase até sumir enquanto o Pixel anda e fala e durante os efeitos de acerto, erro, fase, selo e consequência, e volta devagar depois.
- A voz de robô do Pixel ficou mais forte.

**Decisão de 30/11/2026 — missões mais leves.** O responsável pelo projeto achou cada missão complexa demais. A contagem do que o aluno faz no caminho certo mostrou o peso nas repetições e em conceitos difíceis, não nas cenas de consequência (que só aparecem para quem erra):

| Missão | Antes | Depois |
|---|---|---|
| 1 | 4 fichas de 5 perguntas + a do anúncio (21 respostas); 9 motivos | 4 fichas de 3 perguntas (12 respostas); 6 motivos (3 a favor, 3 contra) |
| 2 | sem mudança nas tarefas | — |
| 3 | 4 colegas, 12 dados pessoais em 18 trechos | 3 colegas, 10 dados em 15 trechos |
| 4 | 6 obras × 2 perguntas (12 respostas); música CC BY-SA e pergunta da licença do vídeo | 5 obras × 1 pergunta; música CC BY, sem a pergunta do vídeo |
| Todas | aberturas de 5 a 6 cenas; Pixel em 2 ou 3 balões; consequência em 3 telas | aberturas de 4 cenas; Pixel em 1 balão; consequência em 2 telas (o que deu errado e a segunda chance) |

Progresso salvo antes dos cortes continua funcionando: respostas que apontam para itens que saíram (Nina, nascimento, Girassóis, CC BY-SA) são descartadas ao voltar à fase. No resumo da Missão 3 de quem já tinha concluído, os dados que saíram aparecem pelo nome.

**Decisão de 01/12/2026 — seguir com erro em toda conferência.** O responsável pelo projeto notou que, ao errar, a conferência do caderno não deixava passar. Escolheu: toda conferência deixa seguir com o erro, o erro pesa depois, e o selo continua exigindo a correção na segunda chance.

| Onde | O que acontece ao seguir com erro |
|---|---|
| Fichas dos sites (Missão 1) e das obras (Missão 4) | A ficha fica marcada “⚠ Seguiu com erro” e conta como feita. A resposta errada vai para a comparação (Missão 1) ou pode levar a uma escolha errada na fase 2 (Missão 4). |
| Comparação das fontes (Missão 1) | A fase termina com a conclusão errada; o aluno decide na fase 2. |
| Busca dos dados pessoais (Missão 3) | Novo botão **Terminei de procurar**. Se faltar algum dado, dá para seguir: o dado sem marcar continua na página e pesa na hora de publicar. |
| Justificativa (Missão 1) | **Enviar assim mesmo** → nova cena: a professora dá **nota 5** (“decisão certa, justificativa fraca”) e deixa refazer. Na cena final, o 5 aparece riscado antes do 10. |
| Slides (Missão 2), página (Missão 3), cartaz e crédito (Missão 4) | “Entregar/Publicar assim mesmo” já existia no balão do Pixel; agora também fica no caderno, e não some quando o balão encolhe ou quando vem a dica. |

- O botão aparece no caderno, numa faixa tracejada, logo depois de uma conferência com erro, e some quando o aluno acerta. Se o aluno corrigiu tudo antes de clicar, a entrega segue como certa.
- **Registro:** cada “seguir com erro” fica em `fs.seguiuComErro` (`Engine.seguirComErro`). O resumo do aluno lista “Você seguiu com erro em…”, as tabelas marcam as respostas com ⚠ (na Missão 4, com o uso certo ao lado), o registro do professor conta as conferências, e o .json traz `seguiuComErro` por fase.

**Decisão de 01/12/2026 — áudio.** O responsável pelo projeto mandou a versão `DigitalQuest_com_audio.html`, que tinha um módulo de som, e pediu um efeito de robô quando o Pixel chega.

- **Origem:** o módulo `AudioDQ` veio daquela versão. A música (melodia original em Lá menor pentatônico, 96 BPM) e os efeitos são sintetizados no navegador pela Web Audio API, sem arquivos nem internet, com licença CC0 1.0.
- **Controles:** botão “Som” na barra de cima (no celular, só o ícone) com painel de música, efeitos e volume (35% de início). A escolha fica guardada neste navegador (`dq:v1:audio`). O som só começa depois do primeiro clique, como os navegadores exigem.
- **Efeitos:** clique, abrir janela, acerto e erro (nas tentativas), fase concluída, selo e, novos nesta versão, **consequência** (três notas descendo antes da cena) e a **chegada do Pixel**: passos de servo enquanto ele anda e uma “voz” de bipes quando para. Esses sons de robô fazem parte dos efeitos sonoros: desligar os efeitos desliga também os sons do Pixel.

**Decisão de 01/12/2026 — conteúdo explicado.** O responsável pelo projeto pediu para introduzir melhor o conteúdo de cada missão, pensando em crianças do 5º ao 7º ano.

- **Na abertura**, uma das cenas de sala vira aula: a professora fica à direita e o quadro mostra o tema em 4 frases curtas, com ícones. O número de cenas não mudou.
- **No caderno**, o mesmo conteúdo fica em “📘 Para lembrar”, fechado, no topo de todas as fases (para quem pulou a abertura ou quer rever).

| Missão | Quadro | O que explica |
|---|---|---|
| 1 | Notícia falsa ou verdadeira? | o que é notícia falsa (fake news); como é uma notícia confiável; sinais de alerta; conferir em outras fontes |
| 2 | Criar conteúdo digital | o que é criar conteúdo; pensar em quem vai ver; cada ferramenta tem uma função; como é um slide bom |
| 3 | Dados pessoais e privacidade | o que são dados pessoais; página pública; cuidar dos próprios dados e dos colegas; a LGPD protege os dados, com cuidado especial com crianças |
| 4 | Direitos autorais e licenças | o que é direito autoral; o que é licença; ©, CC, domínio público e software livre; estar na internet não é ser livre, e grátis não é livre |

- Na Missão 4, as definições saíram do balão do Pixel: ele agora indica o “📘 Para lembrar”.
- Os textos ficam no objeto `conteudo` de cada missão (o mesmo usado no quadro e no caderno).

**Decisão de 30/11/2026 — consequências em vez de só bloquear.** O responsável pelo projeto pediu que as escolhas erradas tivessem consequência, para o aluno perceber que tem escolhas, e não só ser impedido de errar.

- **Nas escolhas finais de cada missão**, o aluno pode seguir com a escolha errada:
  - Missão 1: usar ou compartilhar a notícia;
  - Missão 2: “Entregar assim mesmo”;
  - Missão 3: “Publicar assim mesmo”;
  - Missão 4: “Entregar assim mesmo”.
- **O que acontece:** uma cena mostra o resultado, e o aluno volta para tentar de novo. Conta como tentativa com erro e aparece no registro do professor.
- **Recompensa:** o selo só vem com a escolha certa, depois de uma cena com o resultado bom.

**Decisão de 30/11/2026 — segunda chance dentro da história.** O responsável pelo projeto pediu que, depois da consequência, o aluno ainda tivesse a chance de corrigir o erro. Antes, a volta à fase parecia “voltar no tempo”; agora a história continua e o conserto aparece no final.

- **A última cena da consequência dá a segunda chance**, com o botão “Corrigir agora ›”:

  | Missão | Quem dá a chance | O que diz |
  |---|---|---|
  | 1 (usou a notícia) | Professora Marta | deixa refazer o trabalho e entregar no dia seguinte |
  | 1 (compartilhou) | Professora Marta | ainda dá para consertar; depois o grupo vai ser avisado |
  | 2 | Diretor Paulo | a Mostra vai até o meio-dia; com os slides corrigidos, ele avisa as famílias |
  | 3 | Professora Marta | a página volta ao ar quando ninguém estiver exposto |
  | 4 | Diretor Paulo | trocar o que não podia ser usado e acertar o crédito; ele responde a carta |

- **Enquanto corrige**, o caderno mostra a faixa “✏️ Segunda chance” com o que aconteceu e o que fazer, e a instrução do Pixel repete o que corrigir. A faixa continua depois de recarregar a página.
- **Ao concluir**, a faixa vira “✔ Erro corrigido” e o Pixel diz que errar, ver o que aconteceu e consertar também é aprender.
- **A cena final mostra o conserto** (o valor de antes aparece riscado):
  - Missão 1: nota 0 → 10 no “trabalho refeito”. Se o aluno tinha compartilhado, ele também avisa o grupo das famílias que a notícia é falsa.
  - Missão 2: 12 → 214 famílias, “depois dos slides corrigidos”.
  - Missão 3: a página volta ao ar, corrigida.
  - Missão 4: o diretor conta que respondeu a carta e o problema foi resolvido.
- **Resumo e registro:** a aba “Para você” traz “Você errou, viu o que aconteceu e corrigiu”. O registro do professor cita a consequência e diz que o aluno corrigiu. O .json traz, por fase, `consequencias` (id, título, data) e `corrigiuDepoisDaConsequencia`.

Correção feita: removidos os 10 caracteres `+` que apareciam antes dos blocos “Referência BNCC” das propostas por disciplina.

**Decisão de 26/11/2026 — missões objetivas.** O responsável pelo projeto achou as missões complexas: ler uma mensagem, abrir o link, ir a outro app, muitas fases. Por isso:

- nenhuma missão depende mais de ler mensagens;
- cada missão já começa com o app certo aberto;
- cada missão tem no máximo 2 fases.

O app Mensagens continua no dock, mas as missões não o usam.

## Arquitetura (um único HTML, script clássico)

O script está dividido em seções numeradas:

1. **Utilitários**: `h()` cria elementos, `searchable()` compara textos sem acento, além de abas acessíveis e tabelas.
2. **Armazenamento** (`Store`): chaves `dq:v1:alunos` e `dq:v1:aluno:<id>`; se o localStorage falhar, usa a memória.
3. **Aluno, entrada e perfil**: entrada (lista `AVATARES`), troca de aluno e selos.
4. **Área de trabalho**: pastas, mantendo a validação original de nome vazio ou duplicado.
5. **Janelas, dock e caderno**:
   - `WM`: um app por vez, maximizado; botões de janela funcionais; o ícone do dock pode “pular” para chamar a atenção.
   - `Caderno`: ao lado do app em telas ≥ 70rem e por cima dele nas menores.
6. **Navegador simulado**: registro de páginas, endereços, pesquisa, voltar e modo investigação (trechos com `data-pista`, hoje sem uso).
   - **6b. Arquivos e aplicativos**:
     - `VFS` (sistema de arquivos do aluno);
     - `Arquivos`;
     - `Editor` de texto;
     - `Slides` (Apresentações: três slides com modelos capa, lista e texto, figuras, cores e “Apresentar”; com `autosalvo` mostra que o trabalho fica guardado);
     - `Mensagens`;
     - `SiteTurma` (o conteúdo vem da missão, por `SiteTurma.conectar`).
7. **Componentes das fases**: fichas de múltipla escolha com a consequência de cada opção errada; montador de blocos (sem uso no momento).
8. **Pixel, o guia, e a abertura**:
   - **`Guia`:**
     - fala por balão: apresentação, instrução da fase, comentários e conclusão;
     - dá dicas em três níveis (pergunta orientadora → indicação específica → exemplo resolvido de outro caso), quando o aluno pede (**?**) ou depois do **segundo erro seguido**;
     - `Guia.reagir(texto)`: fala curta sobre uma ação do aluno. Só aparece quando o balão está na instrução da fase (não atropela avisos, dicas nem conclusões) e volta à instrução encolhida depois de 7 segundos;
     - `Guia.convidar()` e `Guia.falarResumo()` sugerem a próxima missão (`Engine.proximaMissao()`: a primeira, na ordem, ainda não concluída).
   - **`Abertura`:**
     - cartão “Missão N” (`CENARIOS.titulo`) e cenas `sala`, `quarto` e `escrivaninha` desenhadas em CSS;
     - `posicionarFala()` põe o balão acima de quem fala (o ator da esquerda ou da direita, conforme `fala.lado`, ou `fala.ator`);
     - no fim, zoom na tela do monitor até virar o desktop. Com “reduzir movimento”, as animações viram transições simples.
9. **Motor de missões** (`Engine`): abertura, apresentação, fases (montadas no caderno), tentativas, erros, dicas, produções, selo e resumo com as abas “Para você” e “Para o professor”.
   - O estado de cada missão guarda `faseIds`, a lista de fases da versão em que foi salvo. Se a missão mudar de fases, quem estava no meio continua na mesma fase (se ela ainda existir) ou na primeira fase atual ainda não concluída.
10. **Registros**: exportação em JSON.
11. **Ciclo de vida** da sessão.
12. **Missões**: 12 (Missão 1), 12b (Missão 2), 12c (Missão 3) e 12d (Missão 4), cada uma numa função isolada. `PLANEJADAS` (cards “Em planejamento” no catálogo) está vazia.
13. **Inicialização**.

**Personagens.** Vêm do pacote *Toon Characters 1*, de Kenney, em domínio público (CC0). O crédito aparece no catálogo de missões.

| Id | Base no pacote | Papel |
|---|---|---|
| `robo` | Robot | Pixel, o guia |
| `professora` | Female person | Professora Marta |
| `diretor` | Male person | Diretor Paulo |
| `alunoA`, `alunoB` | Female / Male adventurer | personagens do aluno |
| `alunoC`–`alunoF` | Female / Male adventurer, com outras cores | personagens do aluno |
| `rafa`, `julia` | Male / Female adventurer, com outras cores | colegas Rafa e Júlia |

- **Arquivos originais:** ficam em `../fontes/personagens/` (com a licença e um LEIA-ME).
- **Variações de cor:** criadas por `node ferramentas/recolorir-personagens.mjs`. A licença CC0 permite obras derivadas.
- **Poses das cenas:**
  - `triste`: pose *behindBack* do pacote, para alunos e colegas;
  - `seria`: pose *hold*, para a professora e o diretor.
- **Embutidos no HTML:** ficam no objeto `SPRITES` (133 imagens, cerca de 1 MB).
- **Para trocar uma pose ou um personagem:** substitua o PNG e rode `node ferramentas/embutir-personagens.mjs`.

**Missão nova.** Registre em `MISSOES` um objeto com:

- `titulo`, `chamada` (aparece no cartão da abertura e no catálogo), `selo`, `habilidades` e `fases[]`;
- `abertura(aluno)` (cenas) e `apresentacao(aluno)` (falas do Pixel);
- `cenaFinal(aluno)`: cenas tocadas antes do selo, mostrando o resultado bom;
- `chamado` (opcional, sem uso hoje): mensagem que chega quando o aluno termina a missão anterior;
- `resumoAluno` e `producoes`.

Cada fase tem `instrucoes`, `dicas[3]` e `montar(ctx)`, e pode ter:

- `ponte`: o que o Pixel diz ao chegar nela vindo da fase anterior;
- `reacoes`: `{ "evento": (dados, ctx) => texto }`.
  - Eventos: `janela:aberta`, `mensagem:lida`, `navegador:pagina`, `arquivo:salvo`, `site:aba`.
  - Cada reação aparece uma vez por fase.

A fase usa `ctx.tentativa(ok, …)` para registrar tentativas e `ctx.concluir(producao, …)` para encerrar.

**Consequências e cenas:**

- `ctx.tentativa(false, { …, alternativa: { rotulo, acao } })` põe no aviso de erro um segundo botão (ex.: “Entregar assim mesmo”).
- `Engine.consequencia(cenas, { id, titulo, html, correcao, registro })` toca as cenas, conta a tentativa como erro (e o 2º erro seguido traz a dica) e devolve o aluno à fase com a segunda chance em aberto (`fs.correcao`, com o texto de `correcao`). Cada consequência fica em `fs.consequenciasLista`.
- Quando a fase é concluída com a segunda chance em aberto, ela vira `fs.corrigida`. `Engine.avisoCorrecao()` desenha a faixa do caderno.
- `m.cenaFinal(aluno, erros)` recebe o conjunto de ids das consequências vistas (`Engine.consequenciasDe(st)`) e escolhe a versão “com conserto” da cena final.
- `Abertura.tocarCenas(cenas)` toca qualquer sequência curta. As cenas aceitam `papel: { titulo, antes, destaque, nota, tom: "bom" | "ruim" }` para mostrar uma nota, carta ou aviso; `antes` aparece riscado acima do destaque.

## Missão 1 — A Manchete Suspeita

- **Habilidade**: EF05CO08 (principal).
- **Eixo**: Cultura Digital. **Objeto**: Segurança e responsabilidade no uso da tecnologia.
- **Interdisciplinaridade**: Ciências (afirmação × evidência) e Língua Portuguesa (manchete, informação, opinião e apelo emocional).
- **Selo**: Detetive Digital.
- **Fases**: 2 — conferir os 4 sites e decidir.
- **História**: na abertura, o colega Rafa conta que achou a notícia “Suco de limão com bicarbonato cura gripe em 1 dia!” e quer usar no trabalho. No computador, o navegador já abre com a pesquisa feita e os 4 sites.
- **Histórico de decisões**:
  - 23/11/2026: saíram as fases de regra lógica e de algoritmo (EF05CO03 e EF05CO04). O componente de blocos (`criarMontador`) continua no código.
  - 26/11/2026: saíram as fases “Primeira impressão” (pistas na manchete) e “Investigação da matéria”, e depois o passo de ler a mensagem do Rafa e abrir o link.
  - Progresso salvo antes disso continua na primeira fase atual ainda não concluída.

### Páginas fictícias

| id | Endereço | Papel na missão |
|---|---|---|
| `manchete` | noticiasja24h.net/saude/urgente-limao-bicarbonato | A notícia do Rafa (opcional: botão “Ver a notícia do Rafa” no caderno) |
| `loja` | emporiovidaleve.com.br/kit-imunidade | Vende o produto que elogia (resultado “Patrocinado”) |
| `blog` | cantinhodacida.blog.br/limao-com-bicarbonato | Relato pessoal; cita “um estudo com 10 pessoas” que não dá para conferir |
| `reportagem` | correiodovale.jor.br/checagem/limao-bicarbonato-gripe | Autoria, data e especialista; contradiz a notícia; anúncio **sem relação** (bicicletaria) |
| `instituicao` | saudeemfoco.org.br/gripe/perguntas-frequentes | Instituição de saúde; contradiz, com referências |

Todos os nomes, pessoas e domínios são fictícios. O navegador mostra o aviso “todas as páginas são fictícias”.

### Fases, critérios e respostas esperadas

1. **Conferir em outras fontes**: o navegador abre na pesquisa “limão bicarbonato gripe”, com os 4 resultados.
   - A instrução **não diz** que tipo de site é cada um.
   - Ao abrir um site, a **ficha dele abre sozinha no caderno** (e as outras fecham).
   - Ao conferir uma ficha certa, o Pixel diz quantos sites faltam e oferece **“Voltar para a pesquisa”**. Depois do quarto, oferece **“Ir para a comparação”**.
   - Cada ficha tem **3 perguntas** (desde 30/11/2026; antes eram 5, mais a do anúncio). Gabarito:

   | Fonte | Evidências | Vende o que elogia? | Sobre a afirmação |
   |---|---|---|---|
   | Loja | nenhuma (também aceita “não dá para conferir”) | sim | confirma |
   | Blog | não dá para conferir | não | confirma |
   | Reportagem | dá para conferir | não (o anúncio da bicicletaria não conta) | contradiz |
   | Instituição | dá para conferir | não | contradiz |

   - Conclusão esperada da comparação: “fontes com evidências conferíveis contradizem; as que confirmam não têm evidências ou vendem”. “Empate” é recusado com explicação.
2. **Decisão final**: a decisão esperada é “não usar nem compartilhar, e contar ao Rafa e à professora”.
   - **Escolha errada:** “usar no trabalho” ou “mandar no grupo como curiosidade” não são bloqueadas.
     - Usar → cena da professora devolvendo o trabalho para **rever juntos** (sem nota, desde 07/12/2026; antes era nota zero).
     - Compartilhar → cena da notícia falsa correndo no grupo das famílias.
     - Depois, o aluno decide de novo.
   - **Justificativa estruturada:** ≥ 2 motivos válidos, pelo menos um sobre evidências ou fontes confiáveis.
     - São **6 motivos**: 3 contra a notícia (sem evidências, fontes confiáveis contradizem, a página vende o produto) e 3 **a favor** dela (“mais de 1 milhão de compartilhamentos”, “cientistas de uma universidade”, “o blog da Cida também diz que funciona”). Até 30/11/2026 eram 9.
     - Marcar um motivo a favor junto com “não usar” é recusado, com a explicação de por que ele não prova nada.
   - **Cena final:** o trabalho ganha uma **⭐** (sem nota, desde 07/12/2026) e o Rafa agradece.
   - **Mensagem livre**: ≥ 40 caracteres, guardada para apreciação do professor.

**Encerramento**: corrige explicitamente a alegação e orienta o aluno a procurar um adulto e um profissional de saúde quando estiver doente.

## Missão 2 — Slides da Mostra

- **Habilidade**: EF04CO06 (principal). **Eixo**: Cultura Digital. **Objeto**: Uso de tecnologias computacionais.
- **Interdisciplinaridade**: Língua Portuguesa (textos curtos e informativos) e Arte (organização visual).
- **Selo**: Criador Digital 🎨. **Resultado final**: uma apresentação de 3 slides para a tela da entrada da escola.
- **Fases**: 1 — montar os 3 slides e conferir. O id interno continua `convite` para não perder progresso salvo.
- **Abertura**: lousa da Mostra de Descobertas; a professora, o Diretor Paulo e a colega Júlia (que faz os cartazes); o aluno fica com os slides.
- **Histórico**: até 26/11/2026 tinha 6 fases (mensagem, ferramentas, convite, slides, revisão, entrega). Ficou só a apresentação. Quem tinha slides na versão antiga reaproveita o que fez.

**Como funciona:**

- As informações da Mostra aparecem no caderno, sem mensagem para ler: sábado, 5 de dezembro, das 9h às 12h, pátio coberto da Escola Municipal Horizonte.
  - Programação: 9h abertura; 9h30 estandes; 11h experimentos do 5º ano; 11h45 encerramento.
  - Orientações: portaria da Rua das Acácias, evento gratuito, garrafinha de água.
- O app Apresentações já abre, com três slides vazios (capa, lista “Programação”, texto “Como participar”). O status mostra que o trabalho fica guardado automaticamente; não há “Salvar como”.
- **Conferir slides** checa 6 itens:
  1. Slide 1 com o nome do evento.
  2. Slide 1 com a data (aceita “5 de dezembro”, “05/12”…).
  3. Slide 1 com o local (“pátio”).
  4. Slide 2 com as 4 atividades, cada uma com o horário certo (aceita “9h30”, “09:30”…).
  5. Slide 3 com pelo menos uma orientação.
  6. Uma figura em algum slide.
- Conferir enquanto monta não conta erro: só conta quando nada melhorou desde a última conferência. Dois erros seguidos trazem a dica.
- **Entregar assim mesmo** (botão no aviso de conferência): cena do dia da Mostra com o pátio quase vazio. O Diretor Paulo diz o que as famílias não sabiam (o dia, o lugar, os horários…), conforme o que faltou nos slides.
- **Cena final:** pátio cheio de famílias e a Júlia comemorando.
- **Resumo:** os slides mantêm o texto branco (o CSS do painel não escurece mais o texto do slide).

**Para o professor**: a conferência cobre os dados; a clareza do texto e o visual ficam para apreciação no resumo, que mostra os slides.

## Missão 3 — Revise antes de publicar

- **Habilidades**: EF04CO07 (principal) e EF03CO09 (complementar).
- **Eixo**: Cultura Digital. **Objeto**: Segurança e responsabilidade no uso da tecnologia.
- **Selo**: Guardião dos Dados 🛡️. **Resultado final**: a página do projeto publicada sem dados pessoais.
- **Fases**: 2 — encontrar os dados pessoais e corrigir antes de publicar.
- **Abertura**: lousa “Projeto Horta Inteligente”; o Rafa conta que montou a página com tudo o que estava nas fichas da turma; a professora pede a revisão.
- **Histórico**: até 26/11/2026 tinha 6 fases. Saíram:
  - as configurações;
  - a ficha de consequências;
  - perguntar à professora;
  - a justificativa e o segundo caso (mural do passeio).

  A habilidade EF04CO06 (apoio) saiu junto com a edição livre do título.

**Rascunho da página** (app Site da turma, visibilidade **Pública**), com os cartões de 3 colegas fictícios. Até 30/11/2026 eram 4 (saiu a Nina) e a Lia tinha a data de nascimento; a rotina passou para a Lia.

| Pessoa | Papel no projeto | Dados expostos |
|---|---|---|
| Lia Souza Prado | programou o sensor | telefone e rotina (volta sozinha às 17h pela Rua do Lago) |
| Davi Martins Rocha | maquete | endereço e alergia (saúde) |
| Caio Ribeiro Dias | cartazes | e-mail e foto com o uniforme |

Também tem a lista de lanche preferido de cada um, o título, a descrição e o contato da escola.

### Fases, critérios e respostas esperadas

1. **Encontrar os dados pessoais**: o Site da turma já abre, e cada informação da página pode ser clicada (ou escolhida pelo teclado).
   - **Os 10 dados pessoais**: 3 nomes completos, telefone, rotina, endereço, saúde, e-mail, foto e a lista de lanches com nomes.
     - Ao clicar num deles, a página marca “⚠ dado pessoal” e o Pixel explica o risco (ex.: “Qualquer pessoa poderia ligar para a Lia”).
     - O caderno mostra o progresso e a lista dos riscos.
   - **O que não é dado pessoal**: título, descrição, papéis e contato da escola.
     - Ao clicar num deles, a página marca “✓ pode ficar” e o Pixel explica por quê.
     - Conta como erro: dois seguidos trazem a dica.
   - A fase termina sozinha quando os 10 dados são encontrados.
2. **Corrigir e publicar**: editor da página com a prévia ao lado. **Conferir e publicar** checa 5 itens:
   1. Telefone, rotina, endereço, saúde e e-mail escondidos.
   2. Só o primeiro nome de cada pessoa (ou o nome escondido).
   3. Foto trocada por desenho (ou escondida).
   4. Lanches trocados pela contagem da turma, sem nomes (“pizza (2), lasanha (1)”).
   5. O projeto continua apresentado: título, descrição, papéis e contato da escola visíveis. Esconder algo disso é apontado.

   Ao publicar, o Site da turma passa a mostrar a versão **PUBLICADA**.
   - **Publicar assim mesmo** (botão no aviso de erro): cena da página tirada do ar. O que aconteceu depende do dado que ficou exposto: um desconhecido liga para a Lia, comenta onde o Davi mora, manda mensagens para o Caio, cria um perfil falso…
   - **Cena final:** a página no ar sem expor ninguém, e o Rafa prometendo montar a próxima já pensando nisso.

**Resumo**:

- **Para o aluno**: a página antes e depois, e a lista dos dados encontrados com os riscos.
- **Para o professor**: as informações marcadas por engano.

## Pendências antes da publicação

- [ ] **Revisão do conteúdo de saúde por profissional de saúde.** Todo o texto de saúde está no objeto `CONTEUDO_SAUDE`, marcado como *revisão pendente* no código (correção, orientação, fala da médica fictícia e página da instituição).
- [ ] Validar com professores e alunos a experiência das três missões. Pontos a observar:
  - o tempo de cada missão;
  - o nível de leitura das fichas;
  - se marcar os dados pessoais clicando na página fica claro sem ajuda.

## Missão 4 — Livre para usar?

- **Habilidade**: EF05CO09 (principal) — “Usar informações considerando aplicações e limites dos direitos autorais em diferentes mídias digitais.”
- **Eixo**: Cultura Digital. **Objeto**: direitos autorais e licenças de uso (copyright, Creative Commons, domínio público e software livre).
- **Interdisciplinaridade**: Arte (autoria de imagens e músicas) e Língua Portuguesa (leitura de licenças e escrita de créditos).
- **Selo**: Cultura Livre 🔓. **Resultado final**: o cartaz e o vídeo do estande usando só obras liberadas, com os créditos certos.
- **Fases**: 2 — ler as licenças e usar com crédito.
- **Origem**: estava registrada como “Em planejamento”. Em 26/11/2026 o responsável pelo projeto pediu a missão com 2 fases, trabalhando cultura livre, software livre, licenças, Creative Commons e copyright.
- **Abertura**: a Júlia precisa de imagem, música e programa para o estande. O Rafa diz que “se está na internet, é de graça”, e a professora explica que tudo tem autor e licença.
- **Apresentação do Pixel** (um balão): definições curtas de copyright, Creative Commons, domínio público, software livre e “grátis não é o mesmo que livre”.

**Acervo Criativo** (site fictício `acervocriativo.org`, já aberto no navegador), com 5 obras. Até 30/11/2026 eram 6 (saiu a foto “Girassóis”, a segunda com ©) e a música era CC BY-SA, com a pergunta da licença do vídeo (CompartilhaIgual).

| Obra | Tipo | Autor | Licença | O que a turma pode fazer |
|---|---|---|---|---|
| Horta ao amanhecer | foto | Lu Mendes | CC0 · domínio público | usar, modificar e compartilhar à vontade (dar crédito também é aceito) |
| Brotos | música | Banda Semente | CC BY 4.0 | usar e modificar, dando crédito |
| Capitão Raio | personagem de desenho | Estúdio Trovão | © todos os direitos reservados | não pode usar sem autorização |
| Pincel Livre | programa de desenho | Comunidade Pincel Livre | software livre (GPL) | usar, estudar, modificar e compartilhar |
| FotoFácil Grátis | programa de fotos | Empresa FotoFácil | grátis (freeware), código fechado | só usar, sem modificar nem compartilhar |

### Fases, critérios e respostas esperadas

1. **Ler as licenças**: abrir uma obra de cada vez. A ficha dela abre sozinha no caderno, com **1 pergunta**: o que a turma pode fazer com a obra. O tipo de licença aparece na página da obra (até 30/11/2026 também era perguntado).

   Cada uso errado explica a consequência (ex.: “Todos os direitos reservados quer dizer que o autor não deu permissão…”). Depois de cada ficha certa, o Pixel diz quantas faltam e oferece “Voltar ao acervo”. A fase termina na quinta ficha.
2. **Usar e dar crédito**:
   - **Imagem do cartaz**: só a foto de domínio público. O personagem é recusado com explicação.
   - **Programa** para instalar em todos os computadores e mandar às famílias: só o Pincel Livre. “Grátis não é o mesmo que livre” para o FotoFácil.
   - **Crédito da música**: autor (Banda Semente, não o acervo), licença (CC BY 4.0) e onde foi encontrada (acervocriativo.org, não “na internet”). A prévia do crédito aparece enquanto o aluno escolhe.
   - Ao entregar certo, o caderno mostra o cartaz da turma com todos os créditos.
   - **Entregar assim mesmo** (botão no aviso de erro): cena com a carta do autor ao Diretor Paulo, conforme o que foi usado sem permissão.
     - Personagem → o Estúdio Trovão pede a retirada do cartaz.
     - Programa só grátis → a empresa FotoFácil pede para apagar as cópias.
     - Crédito errado → a Banda Semente reclama.
   - **Cena final:** a Júlia com o cartaz pronto e a professora falando de respeito a quem cria.

**Resumo**:

- **Para o aluno**: tabela das 5 obras com a licença e o uso marcado, o crédito montado e o cartaz.
- **Para o professor**: o que a conferência verificou, além de tentativas, erros e dicas por fase.

## Testes

Testes de ponta a ponta com Playwright em `../tests`:

```
cd tests
npm install
npm test          # as três suítes
npm run test:m1   # só a base e a Missão 1 (digitalquest.e2e.mjs)
npm run test:m23  # só as Missões 2 e 3 (missoes-2-3.e2e.mjs)
npm run test:m4   # só a Missão 4 (missao-4.e2e.mjs)
```

- **Navegador:** os testes usam o Chromium que o Playwright já instalou na máquina (ou o Microsoft Edge). Para indicar outro, defina `DQ_NAVEGADOR` com o caminho do executável.
- **Funções comuns:** ficam em `tests/comum.mjs`.
- **Falha:** uma suíte falha também quando aparece erro no console da página.

**Última execução (07/12/2026):** base e Missão 1 com 19 de 19 etapas; Missões 2 e 3 com 13 de 13; Missão 4 com 8 de 8; nenhum erro no console.

O que as suítes conferem desde 07/12/2026:

- **Escolher a missão:** depois do login, o Pixel mostra as 4 missões; o teste escolhe a Missão 1 e só então começa a abertura.
- **Erro sem nota:** nenhuma cena de consequência fala em “nota” ou “zero”; o Pixel mostra o “🤔 Para pensar” antes de “Ainda dá para corrigir”; a cena final da Missão 1 mostra a ⭐.
- **Creative Commons:** as páginas da Horta, da Brotos e do Pincel Livre têm o link da licença, que abre numa aba nova; o crédito montado e o cartaz trazem o link da CC BY 4.0.
- **Jogar de novo (Missão 4):** pelo card do catálogo, com confirmação; a missão volta à abertura, o selo continua (1 só) e o .json de todos os registros traz `jogadasAnteriores`.

O que as suítes conferem desde 01/12/2026:

- **Seguir com erro:** ficha do blog (Missão 1) e do FotoFácil (Missão 4) seguidas com erro, com a marca ⚠ na ficha, na tabela e no resumo; botão no caderno na comparação, nos slides, na página e no crédito; “Terminei de procurar” cedo demais (Missão 3); “Enviar assim mesmo” na justificativa e a cena da nota 5; o registro do professor e o campo `seguiuComErro` do .json.
- **Áudio:** o som de robô toca uma vez quando o Pixel chega; o painel de som abre, desliga a música e guarda a escolha.
- **Conteúdo:** o quadro da aula em todas as missões (4 frases na Missão 1, sem a fala cobrir o quadro; as palavras de direitos autorais na Missão 4) e o “📘 Para lembrar” no caderno das quatro missões.
- **Pixel no meio da tela:** falando, o fundo cinza cobre a tela e o Pixel fica grande no meio; clicar fora o manda para o canto, só com o ícone e “Ajuda”, sem caixa aberta; clicar no robô mostra de novo o que fazer; o caderno e a janela mantêm o mesmo tamanho.

Depois dos cortes de 30/11/2026, as suítes conferem também os tamanhos novos: abertura da Missão 1 com o cartão e mais 4 cenas, aberturas das Missões 2 e 4 com 4 cenas, Pixel em um balão em todas as missões, fichas de 3 perguntas e 6 motivos na Missão 1, 3 colegas e 10 dados na Missão 3, 5 obras com ficha de 1 pergunta e sem a pergunta da licença do vídeo na Missão 4, e a cena de consequência em 2 telas. Cobrem ainda as cenas de consequência (nota zero, pátio vazio, página fora do ar, carta do Estúdio Trovão), a segunda chance (cena com “Corrigir agora ›”, faixa no caderno, faixa mantida depois de recarregar, “Erro corrigido” ao concluir), as cenas finais com o conserto (0 → 10, 12 → 214 famílias, página de volta ao ar, carta respondida), os campos `consequencias` e `corrigiuDepoisDaConsequencia` do .json, os motivos a favor da notícia, o balão encaixado sob o caderno sem cobrir a janela e a cor branca do texto dos slides no resumo.

### Suíte da base e da Missão 1 — computador (1366×768)

**Abertura e entrada**

- todos os personagens embutidos; entrada com seis personagens;
- cartão “Missão 1” antes dos personagens;
- falas em cima de quem fala (professora, Rafa, aluno);
- zoom no computador;
- apresentação do Pixel num balão só (2 fases); pastas (nome vazio e duplicado).

**Fase 1**

- navegador já aberto na pesquisa; instrução sem os tipos de site;
- balão do Pixel à esquerda do caderno e caderno acima do robô;
- abrir um site abre só a ficha dele, com reação do Pixel;
- dois erros seguidos trazem a dica até o exemplo resolvido;
- depois de cada ficha, o Pixel diz quantos faltam e leva de volta à pesquisa; sites já acessados ficam marcados;
- fechar e reabrir navegador e caderno no meio da fase;
- “Ir para a comparação”; “empate” recusado; próximo passo anunciado.

**Fase 2 e fim**

- a fase 2 começa com a “ponte”; motivo insuficiente recusado; correção da alegação;
- selo, resumo e registro do professor; o Pixel oferece a próxima missão (Slides da Mostra);
- JSON com 2 fases, impressão, janelas;
- recarregar: o Pixel sugere a próxima missão, destacada no catálogo; outro aluno vê a própria abertura; registros de todos.

### Suíte da base e da Missão 1 — celular (390×844)

- entrada e cartão da missão sem rolagem horizontal;
- personagens e fala dentro da largura;
- pular a abertura;
- pesquisa aberta em tela cheia;
- abrir um site e depois o caderno: a ficha dele aberta e o balão encolhido;
- dica dentro da largura;
- progresso salvo com fases antigas indo para a fase certa.

### Suíte das Missões 2 e 3 — computador (1366×768)

- **Catálogo** com as três missões e as habilidades.
- **Missão 2**:
  - cartão “Missão 2” e abertura com o Diretor Paulo e a Júlia;
  - Apresentações já aberto, com status de guardado automático;
  - informações da Mostra no caderno;
  - conferir sem mudar nada conta erro, e o segundo traz a dica;
  - montar os slides com datas e horas escritas de outro jeito;
  - recarregar no meio sem perder nada;
  - selo, resumo e registro do professor.
- **Missão 3**:
  - o Pixel indica a próxima missão; cartão “Missão 3”;
  - clicar no título e no contato (não são dados pessoais) traz a explicação e, no segundo engano, a dica;
  - encontrar os 10 dados pessoais, nos cartões de 3 colegas, com o risco explicado;
  - corrigir a página com a prévia; esconder o contato da escola é apontado;
  - publicar; resumo com a página antes e depois; site PUBLICADO sem dados pessoais.
- **Registro .json** com as duas missões (fases, habilidades, slides, dados encontrados, enganos, página publicada).

### Suíte das Missões 2 e 3 — celular (390×844)

- cartão da Missão 2, Apresentações e caderno (com o balão encolhido) dentro da tela;
- página para marcar e editor da página da Missão 3 dentro da tela.

### Suíte da Missão 4 — computador (1366×768) e celular (390×844)

- catálogo com as quatro missões e sem card “Em planejamento”;
- cartão “Missão 4”; abertura com a ideia errada do Rafa (“se está na internet, é de graça”) e a resposta da professora;
- palavras-chave do Pixel (copyright, Creative Commons, domínio público, software livre, grátis);
- acervo já aberto; abrir uma obra abre só a ficha dela, com reação do Pixel;
- dois erros seguidos na ficha trazem a dica até o exemplo resolvido; “Voltar ao acervo”; as 5 licenças;
- na fase 2, imagem com copyright, programa só grátis e crédito com o autor errado são apontados;
- entrega com o cartaz e os créditos, selo, resumo e registro .json;
- no celular: cartão, acervo, página da obra, ficha e crédito sem rolagem horizontal.

As capturas de tela ficam em `tests/capturas/`.
