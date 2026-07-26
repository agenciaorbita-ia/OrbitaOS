---
name: extrator-visual
description: >
  Extrai briefing, brand, identidade visual e estrutura de um site/marca e gera
  dois entregáveis padronizados: o brief (EXTRACAO.md) e o kit visual de
  carrossel 4:5 na identidade da marca (design-identidade-visual/). O material
  bruto entra em entradas/ e o resultado sai em extracoes/, ambos dentro desta
  pasta. Use quando o usuário pedir "extrator visual", "extrai esse site",
  "extração de design", "rouba o visual desse site", mandar URL/prints/vídeo
  pedindo extração, avisar que jogou material na entrada, ou /extrator-visual.
---

# /extrator-visual — Extração de design e identidade

Operação de **extração de briefing, brand, identidade visual e estrutura de
sites/marcas**. O objetivo é gerar material padronizado que sirva para
(1) recriar e inspirar novos sites, (2) eliminar retrabalho com um formato único
e (3) alimentar uma biblioteca de referências.

Cada extração produz **dois entregáveis**: o brief, que descreve a marca, e o
kit visual, que a torna executável.

<!-- ================================================================
     MAPA DA SKILL

     As pastas de trabalho moram DENTRO da pasta da skill:
       entradas/   ← caixa de entrada do material bruto
       extracoes/  ← biblioteca de extrações (o resultado)
     ================================================================ -->

## Ao ser invocada

**Sempre começar informando as duas pastas**, com caminho completo:

> Material bruto → `<base-da-skill>/entradas/`
> Resultado → `<base-da-skill>/extracoes/<slug-da-marca>/`

Depois, verificar `entradas/`:

- **Tem material** (ou o usuário mandou URL/arquivos no chat) → executar o fluxo.
- **Vazia e sem URL no pedido** → avisar que está aguardando material na pasta
  de entrada e parar.

## Estrutura da pasta da skill

```
extrator-visual/
├── SKILL.md                        ← este manual de operação
├── INDEX.md                        ← índice da biblioteca (atualizar a cada extração)
│
├── _templates/                     ← os moldes; nunca preencher aqui, sempre copiar
│   ├── LEIA-ME.md                      quando (e quando não) alterar um molde
│   ├── extracao-template.md            molde do brief
│   ├── design-identidade-visual/       esqueleto neutro do kit visual (6 arquivos)
│   └── prompt-aplicar-kit.md           prompt pra instalar um kit extraído em outro projeto
│
├── entradas/                       ← caixa de entrada: material bruto do usuário
│   └── LEIA-ME.md                      o protocolo de depósito
│
└── extracoes/
    └── <slug-da-marca>/            ← uma pasta por marca, slug em kebab-case
        ├── EXTRACAO.md                 entregável 1: o brief
        ├── design-identidade-visual/   entregável 2: o kit portado pra marca
        └── assets/                     materiais de origem
            ├── LEIA-ME.md                  o que é cada pasta e onde está a verdade
            ├── <pagina>/codigo|prints|video
            └── video-frames/               quadros úteis extraídos dos vídeos
```

Todos os caminhos deste manual são relativos à pasta da skill.

**`entradas/` e `extracoes/` são locais — não sobem pro Git** (regra no
`.gitignore` da raiz). Motivo: material pesado (vídeos, salvamentos do Chrome)
e descartável — extrações são removidas com frequência. O que versiona é o
método: `SKILL.md`, `_templates/`, `INDEX.md` e o `LEIA-ME.md` da entrada.
Consequência: o `INDEX.md` reflete só o que existe em `extracoes/` agora —
quando uma extração for removida, remover também a linha dela no índice.

## Fluxo de trabalho (executar sempre nesta ordem)

Quando o usuário enviar uma marca/site (URL, prints, arquivos ou combinação):

1. **Coletar** — Se for URL, buscar o HTML das páginas principais (home + 2-4
   páginas-chave) e o CSS. Se forem arquivos/prints, ler tudo que estiver em
   `entradas/` relacionado à marca.
2. **Criar a pasta** `extracoes/<slug-da-marca>/` (slug em kebab-case, ex.:
   `banco-neon`).
3. **Preencher o template** — Copiar `_templates/extracao-template.md` para
   `extracoes/<slug>/EXTRACAO.md` e preencher TODAS as seções. Nunca inventar
   dados: o que não for extraível do material recebido, marcar como
   `[não identificado — pedir material]`.
4. **Extrair valores exatos** — Cores sempre em HEX (do CSS quando disponível;
   estimadas de imagem quando não, marcando `~aproximado`). Fontes com nome
   exato (verificar `font-family` no CSS, imports do Google Fonts, etc.).
5. **Mover materiais** — Mover arquivos usados de `entradas/` para
   `extracoes/<slug>/assets/`, normalizar nomes e escrever o `assets/LEIA-ME.md`.
6. **Montar o kit visual** — Portar `_templates/design-identidade-visual/` para
   `extracoes/<slug>/design-identidade-visual/` na identidade extraída.
   **Entregável obrigatório, não opcional.**
7. **Atualizar o INDEX.md** — Adicionar uma linha na tabela com marca, segmento,
   data e destaques.
8. **Resumir para o usuário** — Resumo curto: o que foi extraído, o que ficou
   faltando e onde estão os arquivos.

## Protocolo de entrada (sem entrevista)

O usuário só precisa jogar a pasta em `entradas/` e avisar. **Não fazer
entrevista prévia.** Se ele incluir uma linha de contexto (ex.: "gostei das
animações", "referência pro cliente X"), usar isso para dar ênfase —
especialmente na seção 6 do template. Sem contexto, extrair completo e neutro.

Perguntar antes de começar SOMENTE se o material tiver ambiguidade real (marcas
misturadas, arquivos corrompidos, material claramente incompleto) — no máximo
2-3 perguntas, e a iniciativa é do Claude, nunca exigida do usuário.

### Entradas aceitas e como tratá-las

| Entrada | Tratamento |
|---|---|
| URL do site | WebFetch da home + páginas-chave; extrair conteúdo, estrutura e CSS |
| Salvamento do Chrome (`.html` + `_files/`) | Fonte mais confiável: traz o CSS de produção |
| Prints/screenshots | Análise visual: layout, cores aproximadas, hierarquia, componentes |
| Vídeo de scroll | Fatiar em frames (ver Ferramentas locais) para ler animação e interação |
| PDF de manual de marca | Fonte canônica de brand — sobrepõe o que foi inferido do site |
| Link de Figma | Ler via integração Figma MCP (get_design_context / get_screenshot) |

Quando houver conflito entre fontes, a prioridade é:
**manual de marca > CSS/HTML > Figma > estimativa visual de print**.

## Entregável 1 — `EXTRACAO.md`

- Idioma: **português brasileiro** em todos os documentos.
- Um `EXTRACAO.md` por marca — nunca fragmentar em vários arquivos.
- Datas em formato `AAAA-MM-DD`.
- Seções do template são obrigatórias; nunca remover seções, apenas marcar como
  não identificadas.
- Design tokens sempre no bloco de código da seção 7, prontos para copiar em CSS.
- Ao citar padrões de layout, usar nomes descritivos (ex.: "hero split com
  imagem à direita", "grid de cards 3 colunas") para que o brief seja utilizável
  sem ver o site original.
- Declarar a **confiabilidade** no cabeçalho (alta = CSS/manual · média = mista ·
  baixa = só estimativa visual) e ser coerente com ela no corpo do documento.

## Entregável 2 — `design-identidade-visual/`

Kit de **carrossel e post 4:5** na identidade da marca. Canvas 1080×1350, render
em 2× (2160×2700). Conferir sempre a **proporção**, nunca o valor literal.

### Os 6 arquivos (sempre os mesmos, sempre com estes nomes)

| Arquivo | O que faz |
|---|---|
| `tokens.css` | paleta em canais RGB, tipografia, escala e medidas — **o único arquivo que muda numa marca nova** |
| `componentes.css` | todos os componentes, 100% via `var()`, escopados sob `.slide` |
| `catalogo.html` | catálogo visual das 16 seções + editor de paleta ao vivo |
| `modelo-carrossel.html` | esqueleto de peça nova (5 slides), com `data-edit-id` e `data-slide-label` |
| `render.js` | HTML → PNG 2160×2700 via Playwright (copiar sem alterar) |
| `README.md` | como usar, componentes, regras de composição e a tabela de deltas |

### Como portar

1. Copiar `_templates/design-identidade-visual/` inteiro para a pasta da extração.
2. Reescrever `tokens.css` com os valores extraídos — cores como canais RGB
   soltos (`17,17,17`), nunca hex, porque a mesma cor precisa servir de fundo
   sólido `rgb(var(--x))` e de transparência `rgba(var(--x),.13)`.
3. Ajustar `componentes.css` **só onde a identidade da marca contradiz o
   kit-base**. Manter todos os nomes de classe, a marcação editável e a
   estrutura de seções.
4. Trocar no HTML: o link do Google Fonts, o selo de marca (`.tag`) e o `@handle`.
5. Reescrever o `README.md` no formato do kit-base, incluindo a tabela
   **"O que mudou em relação ao kit-base"**.

### As regras de porte

- **A marca vence o kit.** Quando um componente do kit-base contradiz o que foi
  extraído (o kit pede serif itálica e a marca não tem serif; o kit pede
  gradiente e a marca é chapada), implementar o jeito da marca e **registrar a
  troca na tabela de deltas do README**. Kit bonito que não parece a marca é
  retrabalho.
- **Nunca inventar cor, fonte ou forma que não esteja no material.** Se um slot
  do kit não tem equivalente na marca (decoração, acento raro, cor de sucesso),
  reescrever o slot no vocabulário que a marca *tem* — e dizer isso no README.
  Slot vazio inventado é o começo de uma marca falsa.
- **Preservar a API.** Nomes de classe, `data-edit-id`, `data-slide-label` e a
  lista de arquivos são estruturais: quem pluga um painel de edição por cima
  depende deles.
- **Nada de valor fixo em `componentes.css`.** Toda cor sai de `var()`. O teste
  é o editor de paleta do catálogo: se mexer nele não muda tudo, escapou valor.
- **Escalar as espessuras.** O site vive num container de ~1080px com bordas de
  1.5px; o canvas tem a mesma largura mas tipografia muito maior. Bordas e
  réguas costumam precisar de ~1.4× pra não sumirem.
- **Sem token morto.** Token definido e nunca usado sai do arquivo — ou ganha um
  comentário dizendo por que fica.

### Verificação (não pular)

Antes de entregar, **renderizar e olhar**. Os slides do modelo e o catálogo
precisam abrir corretos — não basta o CSS parecer certo. Ver Ferramentas locais
para o comando.

Checar também:

- `<pre>` abre e fecha na mesma contagem no `catalogo.html`;
- não sobrou `[ MARCA ]`, `@handle` nem token do kit-base em nenhum arquivo;
- nenhum token órfão (usado sem definição) nem morto (definido sem uso).

### Quando o material não sustenta o kit

Se a extração veio só de prints (confiabilidade baixa), montar o kit mesmo
assim, mas marcar no `README.md` quais valores são aproximados e o que
resolveria — mesma lógica do `[não identificado — pedir material]` do brief.
Nunca apresentar valor estimado como se fosse do CSS.

## Convenções de nomenclatura

- **Pastas criadas por nós:** kebab-case, sem acento e sem espaço
  (`ratos-de-ia-site`, `design-identidade-visual`, `codigo`, `prints`, `video`).
  Caminho com espaço obriga aspas em todo comando e quebra script cedo ou tarde.
- **Arquivos de material:** nome descritivo com zero à esquerda (`print-01.png`,
  `scroll-home-2026-07-20.mp4`). Nunca `1.png` nem o nome que o gravador deu.
- **Exceção — salvamento do Chrome:** o `.html` e sua pasta `…_files/` têm nomes
  pareados pelo próprio navegador. **Não renomear nenhum dos dois**, mesmo com
  acento e espaço: renomear um quebra o outro.
- **Arquivos de anotação:** `LEIA-ME.md` (não `README.md`, que fica reservado ao
  kit).

## Regras de comunicação e estilo

- **Cada extração é independente.** Nunca comparar uma marca extraída com outra
  da biblioteca — nem nos documentos, nem nas respostas ao usuário. Cada
  `EXTRACAO.md` descreve o site em seus próprios termos.
- **Sem emojis** nos documentos de extração (exceto quando o emoji for parte da
  identidade da marca extraída — aí ele é documentado como fato no brief e
  reproduzido no kit, porque lá ele é o material da marca, não decoração).
- **Sem ambientalização/tematização**: não adotar mascotes, bordões ou clima da
  marca extraída na conversa. Tom sóbrio e direto.

## Ferramentas locais

### ffmpeg / ffprobe — fatiar vídeo de scroll em frames

Só é necessário quando o material de entrada inclui vídeo. **Nunca fixar caminho
absoluto** — localizar na sessão:

```bash
command -v ffmpeg          # macOS / Linux / Git Bash
```
```powershell
(Get-Command ffmpeg -ErrorAction SilentlyContinue).Source   # Windows
```

Se não retornar nada, instalar e reabrir o terminal:

| Sistema | Comando |
|---|---|
| Windows | `winget install Gyan.FFmpeg` |
| macOS | `brew install ffmpeg` |
| Linux (Debian/Ubuntu) | `sudo apt install ffmpeg` |

Se o binário existir mas não estiver no PATH da sessão (comum no Windows logo
após o `winget`), descobrir o caminho em vez de adivinhar:

```powershell
Get-ChildItem "$env:LOCALAPPDATA\Microsoft\WinGet\Packages" -Recurse -Filter ffmpeg.exe -ErrorAction SilentlyContinue | Select-Object -First 1 -ExpandProperty FullName
```

Sem ffmpeg disponível, avisar o usuário e seguir com prints e HTML — o vídeo é
insumo opcional, não bloqueia a extração.

Receita padrão (1 frame a cada 4s, largura 960px):

```bash
ffmpeg -v error -i <video> -vf "fps=1/4,scale=960:-1" <scratchpad>/frame-%02d.png
```

Depois copiar **só os frames úteis** para `extracoes/<slug>/assets/video-frames/`,
com nome descritivo do que o frame prova.

### Chromium headless — renderizar o kit para conferir

O caminho **varia por máquina e por versão do Chromium** — sempre descobrir, nunca
fixar. Duas fontes possíveis, nesta ordem:

**1. Cache do Playwright** (existe mesmo sem o pacote node instalado):

```bash
# macOS / Linux / Git Bash — pega a primeira versão encontrada
CH=$(ls -d ~/AppData/Local/ms-playwright/chromium-*/chrome-win64/chrome.exe \
        ~/.cache/ms-playwright/chromium-*/chrome-linux/chrome \
        ~/Library/Caches/ms-playwright/chromium-*/chrome-mac/Chromium.app/Contents/MacOS/Chromium \
        2>/dev/null | head -1)
```
```powershell
# Windows
$CH = Get-ChildItem "$env:LOCALAPPDATA\ms-playwright" -Recurse -Include chrome.exe,headless_shell.exe -ErrorAction SilentlyContinue | Select-Object -First 1 -ExpandProperty FullName
```

**2. Chrome/Edge do sistema**, se o cache não existir: `command -v google-chrome`,
`command -v chromium`, ou no Windows
`(Get-Command chrome.exe -ErrorAction SilentlyContinue).Source`.

Com o caminho em mãos:

```bash
"$CH" --headless --disable-gpu --hide-scrollbars --virtual-time-budget=5000 \
      --window-size=1080,6750 --screenshot=saida.png "file:///<caminho>/modelo-carrossel.html"
```

O caminho do arquivo precisa ir **URL-encoded** (espaço vira `%20`). Depois
fatiar a imagem em slides de 1350px e conferir um a um.

Se nenhum navegador for encontrado, instalar com `npx playwright install chromium`
ou avisar o usuário — sem render, entregar o HTML e dizer que a conferência
visual ficou pendente.

> Esse render é local (fora do MCP) e não gasta token de imagem. Vale o
> princípio geral: conferir no fim, não a cada ajuste.

### System.Drawing (PowerShell) — recortar imagem

Para dois usos: fatiar o screenshot do kit em slides, e croppar trechos de print
full-page para analisar em resolução real (prints de 10k+ px de altura perdem
detalhe quando lidos inteiros).

```powershell
Add-Type -AssemblyName System.Drawing
$src=[System.Drawing.Bitmap]::FromFile("entrada.png")
$r=New-Object System.Drawing.Rectangle(0,$y,$largura,$altura)
$c=$src.Clone($r,$src.PixelFormat); $c.Save("saida.png"); $c.Dispose(); $src.Dispose()
```

### Node

Disponível na máquina (v24). Útil para varreduras precisas em arquivo — conferir
tokens órfãos, contar tags, aplicar substituições verificadas em lote.

## Checklist de conclusão

Antes de dizer que a extração está pronta:

- [ ] `EXTRACAO.md` com todas as seções preenchidas ou marcadas como não identificadas
- [ ] Confiabilidade declarada e coerente com o que o material sustenta
- [ ] `entradas/` esvaziada; materiais movidos, renomeados e com `assets/LEIA-ME.md`
- [ ] `design-identidade-visual/` com os 6 arquivos, tabela de deltas escrita
- [ ] Kit renderizado e conferido visualmente
- [ ] Sem token órfão ou morto, sem resíduo do kit-base
- [ ] Linha nova no `INDEX.md`
- [ ] Resumo entregue dizendo também **o que faltou**
