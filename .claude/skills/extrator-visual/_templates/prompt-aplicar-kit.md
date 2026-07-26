# Prompt de instalação — levar um kit extraído para um projeto novo

Molde de prompt para colar numa sessão **dentro do projeto de destino**, quando
você quer que o kit de uma extração seja instalado lá.

**Como usar**

1. Copie a pasta `extracoes/<slug>/design-identidade-visual/` para o projeto de destino
   (ou deixe o caminho da biblioteca no campo "Origem" e peça para ele copiar).
2. Copie o bloco abaixo da linha de corte, preencha o campo **ALTERAÇÕES** e cole.
3. O que você não preencher **fica como está** — é assim que se pede "muda só a
   cor" ou "muda só a tipografia".

Levar junto o `EXTRACAO.md` da mesma pasta ajuda: é dele que sai a justificativa
de cada valor, e é o que impede o agente de inventar quando faltar informação.

---8<--- copie daqui pra baixo ---8<---

## Tarefa: instalar um kit de carrossel 4:5 neste projeto

**Origem:** `<caminho da pasta design-identidade-visual/ ou da extração>`
**Destino:** `<pasta neste projeto, ex.: design-identidade-visual/>`
**Brief de referência:** `<caminho do EXTRACAO.md, se veio junto — senão: não há>`

O kit são 6 arquivos e é um sistema fechado:

| Arquivo | Papel |
|---|---|
| `tokens.css` | paleta em canais RGB, tipografia, escala e medidas — **a fonte única de cor e fonte** |
| `componentes.css` | todos os componentes, 100% via `var()`, escopados sob `.slide` |
| `catalogo.html` | catálogo visual dos componentes + editor de paleta ao vivo |
| `modelo-carrossel.html` | esqueleto de peça nova (5 slides) |
| `render.js` | HTML → PNG 2160×2700 via Playwright |
| `README.md` | como usar, componentes, regras de composição e tabela de deltas |

### ALTERAÇÕES A FAZER

> Preencha só o que muda. Campo em branco ou "manter" = **não tocar**.
> Se um campo pedir algo que o kit não sustenta, diga antes de fazer.

```
1. PALETA
   [ ] manter como está
   [ ] trocar:
       — cor de marca / destaque .......
       — fundo claro ..................
       — fundo escuro .................
       — texto corrido ................
       — demais canais ................
       origem dos valores (CSS, manual de marca, print, hex solto):

2. TIPOGRAFIA
   [ ] manter como está
   [ ] trocar:
       — família dos títulos ..........  (peso e estilo:            )
       — família de corpo e UI ........  (pesos:                    )
       — família mono (se houver) .....
       origem (Google Fonts, arquivo local, sistema):

3. FORMA E MEDIDA
   [ ] manter como está
   [ ] ajustar: raio / espessura de borda / escala tipográfica / paddings
       o quê:

4. COMPONENTES
   [ ] manter os que existem
   [ ] remover:
   [ ] acrescentar:
   [ ] reescrever (qual e por quê):

5. MARCA NO HTML
   — selo/lockup (`.tag`): ........
   — handle (`@`): ................
   — título das páginas: ..........
   [ ] manter os atuais

6. CONTEÚDO
   [ ] só instalar o kit — nenhuma peça agora
   [ ] montar também uma peça com este conteúdo:
```

### O que preservar — inegociável

- **Os 6 nomes de arquivo** e a estrutura da pasta.
- **Todos os nomes de classe**, os `data-edit-id` e os `data-slide-label`. São a
  API: quem plugar um painel de edição por cima depende deles.
- **Canvas 4:5** — 1080×1350, render em 2× (2160×2700). Conferir a **proporção**,
  nunca o valor literal.
- **`tokens.css` como fonte única.** Nenhum valor de cor fixo em
  `componentes.css`: tudo sai de `var()`. O teste é o editor de paleta do
  catálogo — se mexer nele não muda tudo, escapou valor.
- **Cores como canais RGB soltos** (`201,100,66`), nunca hex, porque a mesma cor
  precisa servir de fundo sólido `rgb(var(--x))` e de transparência
  `rgba(var(--x),.25)`.

### Regras de execução

- **A marca de destino vence o kit.** Quando um componente contradiz a
  identidade nova, implementar o jeito da marca e **registrar a troca na tabela
  de deltas do `README.md`**.
- **Nunca inventar cor, fonte ou forma.** Se um slot não tem equivalente na
  marca nova, reescrever o slot no vocabulário que ela *tem* — e dizer isso no
  README. Se faltar material para decidir, marcar como `[não identificado —
  pedir material]` em vez de chutar.
- **Sem token morto nem órfão.** Token definido e nunca usado sai do arquivo (ou
  ganha um comentário dizendo por que fica); token usado sem definição é bug.
- **Escalar as espessuras.** Um site vive em bordas de 1–1.5px; o canvas tem
  tipografia muito maior. Bordas e réguas costumam precisar de ~1.4× pra não
  sumirem no render 2×.
- Se a tipografia mudar, atualizar também o `<link>` do Google Fonts no
  `catalogo.html` e no `modelo-carrossel.html`.

### Verificação — não pular

Renderizar e **olhar**, não só ler o CSS:

```bash
node render.js modelo-carrossel.html      # se Playwright estiver instalado
```

Sem Playwright, Chromium headless resolve (o caminho do arquivo vai
URL-encoded — espaço vira `%20`):

```bash
chrome --headless --disable-gpu --hide-scrollbars --virtual-time-budget=8000 \
       --window-size=1080,6750 --screenshot=saida.png "file:///<caminho>/modelo-carrossel.html"
```

Depois fatiar a imagem em slides de 1350px e conferir um a um.

Checar também:

- [ ] `<pre>` abre e fecha na mesma contagem no `catalogo.html`
- [ ] nenhum resíduo da marca de origem (selo, handle, token, nome de cor)
- [ ] nenhum token órfão ou morto
- [ ] o catálogo abre inteiro e o editor de paleta muda tudo
- [ ] proporção 4:5 conferida nos PNGs

### Entrega

Ao terminar, responder com: o que mudou, o que ficou igual, o que faltou
material para decidir, e onde estão os arquivos. A tabela de deltas do
`README.md` precisa refletir exatamente o que foi feito.
