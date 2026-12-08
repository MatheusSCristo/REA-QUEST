# Personagens do DigitalQuest

Imagens do pacote **Toon Characters 1**, criado e distribuído por **Kenney** (www.kenney.nl), sob licença **Creative Commons Zero (CC0 1.0)**: domínio público, uso livre em projetos pessoais, educacionais e comerciais. O crédito não é obrigatório, mas é feito aqui e na janela Missões do app. O texto original da licença está em `LICENCA-Kenney-CC0.txt`.

Fonte usada no download: <https://opengameart.org/content/toon-characters-1> (publicado pela própria Kenney).

## Personagens do pacote, sem alteração

| Pasta | Personagem no pacote | Papel no DigitalQuest |
|---|---|---|
| `robo/` | Robot | **Pixel**, o guia que acompanha o aluno |
| `alunoA/` | Female adventurer | Personagem do aluno (opção A) |
| `alunoB/` | Male adventurer | Personagem do aluno (opção B) |
| `professora/` | Female person | Professora Marta |
| `diretor/` | Male person | Diretor Paulo |

## Variações de cor (obras derivadas)

A licença CC0 permite modificar a arte e usar o resultado livremente, sem pedir autorização. As pastas abaixo são **obras derivadas** dos personagens da Kenney: só as cores de pele, cabelo, camisa e calça mudaram; desenho, poses e sombras são os originais. No modelo, as alças e as botas têm o mesmo marrom do cabelo, por isso acompanham a cor nova do cabelo.

| Pasta | Personagem de origem | O que mudou | Papel no DigitalQuest |
|---|---|---|---|
| `alunoC/` | Female adventurer | pele marrom-escura, cabelo preto, camisa e faixa roxas | Personagem do aluno (opção C) |
| `alunoD/` | Male adventurer | pele marrom-escura, cabelo preto, camisa azul | Personagem do aluno (opção D) |
| `alunoE/` | Female adventurer | pele morena clara, cabelo preto, camisa e faixa coral | Personagem do aluno (opção E) |
| `alunoF/` | Male adventurer | pele morena clara, cabelo castanho-escuro, camisa amarelo-mostarda | Personagem do aluno (opção F) |
| `rafa/` | Male adventurer | pele marrom, cabelo preto, camisa laranja, calça jeans azul-escura | Colega Rafa |
| `julia/` | Female adventurer | pele bem escura, cabelo preto, camisa e faixa verde-azuladas, short roxo-escuro | Colega Júlia |

As variações são geradas pelo script abaixo, a partir das poses de `alunoA/` e `alunoB/`. As cores de cada variação ficam no objeto `VARIANTES` do script; para mudar uma cor ou criar outra variação, edite-o e rode de novo:

```
node ferramentas/recolorir-personagens.mjs            (todas as variações)
node ferramentas/recolorir-personagens.mjs rafa julia (só as indicadas)
```

O script precisa do `playwright-core` instalado em `tests/` (`npm install` lá) e grava PNGs com paleta, como os originais.

## Como as imagens entram no app

O `DigitalQuest.html` precisa funcionar offline, em um único arquivo. Por isso as imagens são embutidas no próprio HTML (data URI) pelo script:

```
node ferramentas/embutir-personagens.mjs
```

O script reescreve o trecho entre `/*@@SPRITES_INICIO@@*/` e `/*@@SPRITES_FIM@@*/` em `outputs/DigitalQuest.html`. Ele embute **todas** as pastas desta pasta. Para trocar uma pose ou um personagem, substitua o PNG (192 × 256, fundo transparente) na pasta correspondente e rode o script de novo.

Poses usadas: `idle`, `talk`, `cheer0`, `back` e `walk0` a `walk7`.

- O Pixel usa também `cheer1`, `show` e `think`.
- A professora usa `idle`, `talk` e `seria`; o diretor não tem `back`.
- Para as cenas de consequência:
  - `triste.png` (alunos e colegas) é a pose *behindBack* do pacote, com as mãos para trás e a cara preocupada;
  - `seria.png` (professora e diretor) é a pose *hold*, com a cara séria.
- As versões recoloridas de `triste` são geradas pelo `recolorir-personagens.mjs`.

## Ajuste no rosto do diretor (obra derivada)

Desde 08/12/2026, as cenas de erro usam a pose `talk` em vez de `seria`, para não mostrar cara fechada. No `diretor/talk.png`, o bigode e as sobrancelhas foram redesenhados para o rosto ficar mais simpático; o resto da imagem é o original da Kenney.

- O original fica em `fontes/originais/diretor-talk.png`, fora da pasta que é embutida no app.
- O ajuste é feito pelo script abaixo, sempre a partir do original. Depois, rode o `embutir-personagens.mjs`.

```
node ferramentas/suavizar-rosto-diretor.mjs           (grava o diretor/talk.png)
node ferramentas/suavizar-rosto-diretor.mjs --previa  (só gera uma comparação, sem gravar)
```
