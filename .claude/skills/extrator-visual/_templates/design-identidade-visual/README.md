# Kit de carrossel — estrutura portável

> **Este é o kit-base neutro do projeto.** Não editar aqui: copiar a pasta para
> `extracoes/<slug>/design-identidade-visual/` e portar lá. O protocolo de porte — o que
> editar, o que preservar e como verificar — está no `SKILL.md` da skill,
> seção "Entregável 2". Este README descreve o sistema como ele nasce; o
> README da extração descreve como ele ficou naquela marca.

Estrutura de criação de carrossel e post 4:5, isolada de marca e de conteúdo.
Nada aqui é de marca nem de nicho nenhum: só o sistema.

**A promessa:** numa marca nova, você edita **um bloco de 11 cores e 3 fontes**.
Nenhum outro arquivo precisa ser tocado pra peça sair na identidade certa.

---

## Arquivos

| Arquivo | O que faz | Editar? |
|---|---|---|
| `tokens.css` | paleta, tipografia, escala, medidas | **sim — é o único** |
| `componentes.css` | todos os componentes, 100% via `var()` | não |
| `catalogo.html` | catálogo visual + editor de paleta ao vivo | não |
| `modelo-carrossel.html` | esqueleto de peça nova (5 slides) | duplicar por peça |
| `render.js` | HTML → PNG 2160×2700 via Playwright | não |

O kit **não traz logo**. Coloque um `logo.png` na pasta da peça.

---

## Como levar pra uma marca nova

### 1. Copie a pasta

Leve os cinco arquivos. Nada mais é necessário.

### 2. Troque a paleta em `tokens.css`

Só o **bloco 1**. As cores são canais RGB soltos, não hex:

```css
--c-dark:      0,31,53;      /* fundo escuro principal   */
--c-light:     245,244,243;  /* fundo claro (off-white)  */
--c-accent:    185,145,91;   /* destaque, CTA, régua     */
--c-support-1: 24,69,96;     /* apoio 1                  */
--c-support-2: 232,238,242;  /* apoio 2                  */
--c-rare:      68,27,27;     /* acento raro (máx. 8%)    */
```

**Por que RGB solto e não hex?** Porque a mesma cor precisa servir de fundo
sólido (`rgb(var(--c-dark))`) e de transparência (`rgba(var(--c-dark),.13)`).
Sem isso, cada borda, sombra e véu vira um valor fixo que escapa da troca de
paleta — e a marca antiga vaza em dezenas de pontos.

Os outros cinco canais (`--c-abyss`, `--c-accent-soft`, `--c-cta-mid`,
`--c-cta-end`, `--c-ok`) são derivados de composição. Ajuste se a paleta nova
pedir, mas eles funcionam com quase qualquer combinação.

**Teste antes de decidir:** abra `catalogo.html` e use o editor de paleta no
topo. Ele reescreve os mesmos tokens ao vivo — se a marca nova ficar boa lá,
vai ficar boa na peça.

### 3. Troque a tipografia em `tokens.css`

Bloco 2 — três papéis:

```css
--f-display: 'Bricolage Grotesque', Arial, sans-serif;  /* headline, corpo   */
--f-serif:   'Instrument Serif', Georgia, serif;        /* só o destaque     */
--f-mono:    'JetBrains Mono', Consolas, monospace;     /* tag, terminal     */
```

Atualize também o `<link>` do Google Fonts no HTML da peça.

**A regra que sustenta o estilo:** headline pesada na display + **um** trecho
curto na serif itálica, na cor de destaque. Nunca a serif em bold, nunca dois
destaques no mesmo título. É esse contraste que dá o ar editorial — trocar a
serif por outra sans desmonta o sistema inteiro.

Se a marca nova não tiver serif, use uma display de contraste alto em itálico.
O que não pode é o destaque ter a mesma textura da headline.

### 4. Troque os dois textos de marca

No HTML: `[ MARCA ]` (selo, topo esquerdo) e `@handle` (topo direito).

---

## Criar uma peça

```
peca/
  tokens.css
  componentes.css
  render.js
  logo.png
  carrossel.html      ← cópia do modelo-carrossel.html
  instagram/          ← criado pelo render
    slide-01.png …
```

```bash
node render.js carrossel.html
```

Playwright é a única dependência. Dá pra reaproveitar o `node_modules` de outra
pasta em vez de instalar por peça:

```bash
NODE_PATH="../caminho/node_modules" node render.js carrossel.html
```

Saída em **2160×2700** (2× sobre o canvas 1080×1350). Conferir sempre a
**proporção 4:5**, nunca o valor literal.

---

## Componentes

Elementos fixos (todo slide): cabeçalho com selo e handle · rodapé com barra de
progresso, contador e seta.

| Componente | Classe | Quando usar |
|---|---|---|
| Kicker | `.kick` | abre o slide: diz o assunto antes do título |
| Título + destaque | `h1` / `h2` + `em` | um destaque serif por título |
| Corpo | `.sub` / `.lead` | apoio de capa / parágrafo interno |
| Lista | `ul.list` | até 4 itens |
| Terminal | `.term` | processo, checklist — **máx. 1 por peça** |
| Cards | `.cards` / `.cards.full` | comparação, 2 a 3 colunas |
| Número | `.num` | estatística — sempre com contexto abaixo |
| Chips | `.chips` | especificações curtas |
| Ficha | `.ficha` | 3 campos comparáveis, ancorada no rodapé |
| Decoração | `.ring` / `.ring.alt` / `.glow` | ambiente — máx. 1 por peça |
| Frame de mídia | `.frame` | mockup de player |
| Nota lateral | `.aside` | citação, sem card em volta |
| Card tracejado | `.dashed` | aviso ou condição |
| Alerta | `.alert` | acento raro, máx. 1 por peça |
| Timeline | `.steps` | processo de até 4–5 etapas |
| Fluxo | `.flow` | 3 a 5 nós, relações reais |
| Palavra grande | `.shift` | mudança de mentalidade |
| CTA | `.slide.cta` | fecho, uma ação primária |

Variantes de fundo, no próprio `.slide`: `.dark` · `.light` · `.cta` ·
`.post` (padding uniforme) · `.photo` (imagem de fundo com véu).

**O pai decide a cor do filho** — é a variante do `.slide` que resolve
`.sub`, `.chip`, `.bar` e companhia pra clara ou escura. Por isso nenhum
componente precisa saber em que fundo está.

---

## Regras de composição

- Mínimo **dois componentes diferentes** por peça; nunca o mesmo em slides seguidos
- Alternar claro/escuro com intenção — sem virar alternância mecânica
- Margens laterais iguais na sequência inteira
- A cor de destaque **nunca** domina o fundo de um slide
- Acento raro no máximo ~8% da peça, nunca competindo com o destaque no mesmo elemento
- Capa enxuta comunica mais que lista de tópicos
- Logo na capa **ou** no CTA — não nos dois
- Máx. **um** terminal e **um** elemento decorativo por peça
- Último slide: progresso em 100%, sem seta
- Não repetir o mesmo molde de layout entre peças

**Grade do feed** (sequência de capas): claro → foto/escuro → destaque → claro.
Nunca duas capas iguais seguidas.

**Estrutura padrão:** slide 1 capa · internos variando componentes · último CTA
com logo. Entre 5 e 10 slides (peça única: 1).

---

## Marcação editável

Todo texto ajustável leva `data-edit-id="slide{N}-{role}"`, com `role` em:
`tag`, `headline`, `headline-destaque`, `subhead`, `body`, `quote`, `cta`,
`item-{i}`, `step-{i}`, `terminal-{i}`.

- O `<em>` dentro do título recebe id **próprio** — nunca marcar pai e filho juntos
- Cada `.slide` recebe `data-slide-label` com o papel (`Capa`, `Tese`, `CTA`…)

É essa marcação que permite plugar um painel de edição ao vivo por cima do HTML
sem tocar no CSS dos slides.

---

## Checklist antes de renderizar

- [ ] Dois componentes diferentes, sem repetir em slides seguidos
- [ ] No máximo um terminal e um elemento decorativo
- [ ] Um destaque serif por título
- [ ] Progresso proporcional; último slide em 100% e sem seta
- [ ] Margens laterais idênticas em todos os slides
- [ ] Cor de destaque em acento, nunca em fundo dominante
- [ ] Logo em um lugar só
- [ ] Proporção 4:5 conferida nos PNGs
