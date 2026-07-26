# Extração de Marca — [Nome da Marca]

> **Data da extração:** AAAA-MM-DD
> **Fontes utilizadas:** [URL / prints / CSS / manual de marca / Figma]
> **Segmento:** [ex.: fintech, educação, SaaS, moda]
> **Confiabilidade dos dados:** [alta = CSS/manual | média = mista | baixa = só estimativa visual]

---

## 1. Briefing

- **O que a marca faz:** [1-2 frases]
- **Público-alvo aparente:** [quem o site fala com, tom etário/social]
- **Proposta de valor central:** [a promessa principal, geralmente no hero]
- **Mensagens-chave:** [3-5 frases/argumentos que o site repete]
- **CTAs principais:** [textos exatos dos botões de conversão e para onde levam]
- **Diferenciais comunicados:** [o que a marca destaca contra concorrentes]

## 2. Brand & Identidade Verbal

- **Personalidade da marca:** [ex.: técnica e confiável / jovem e irreverente]
- **Tom de voz:** [formal/informal, 1ª ou 3ª pessoa, usa humor?, trata o leitor como "você"?]
- **Vocabulário característico:** [palavras e expressões recorrentes]
- **Tagline/slogan:** [se houver]
- **Storytelling:** [como a marca conta sua história — origem, missão, prova social]

## 3. Identidade Visual

### 3.1 Paleta de cores

| Papel | Cor | HEX | % de uso estimada | Onde é utilizada (mapa de uso) |
|---|---|---|---|---|
| Primária | | `#______` | __% | [ex.: CTAs, links, ícones do hero, hover de menu] |
| Secundária | | `#______` | __% | |
| Fundo claro | | `#______` | __% | |
| Fundo escuro | | `#______` | __% | |
| Texto principal | | `#______` | __% | |
| Texto secundário | | `#______` | __% | |
| Acento/feedback | | `#______` | __% | [sucesso, erro, avisos] |

- **Proporção geral:** [ex.: ~60% neutro claro / ~30% escuro / ~10% cor de marca — regra 60-30-10 ou outra lógica]
- **Como as cores se mesclam:** [gradientes exatos com HEX e direção (ex.: `linear-gradient(135deg, #X → #Y)`), sobreposições com transparência, duotones, glow/blur colorido]
- **Cor nos títulos:** [títulos são monocromáticos? usam palavra destacada em cor de marca? gradiente aplicado no texto? sublinhado/marca-texto colorido?]
- **Lógica de aplicação:** [a regra implícita — ex.: "cor primária aparece só em elementos clicáveis; seções alternam fundo branco/cinza; escuro reservado para footer e CTAs finais"]

### 3.2 Tipografia

| Papel | Fonte | Pesos | Tamanhos observados | Origem |
|---|---|---|---|---|
| Títulos | | | | [Google Fonts / Adobe / própria] |
| Corpo | | | | |
| Destaques/mono | | | | |

- **Escala tipográfica:** [ex.: h1 ~56px, h2 ~40px, corpo 16-18px]
- **Características:** [serifada?, geométrica?, line-height generoso?]
- **Como cada fonte é usada (mapa de uso):** [ex.: "Fonte A só em h1/h2 e números de destaque; Fonte B em corpo, menu e botões; itálico nunca aparece"]
- **Tratamento dos títulos:** [caixa alta ou sentence case? letter-spacing? peso? quebra de linha proposital? largura máxima? alinhamento predominante? eyebrow/kicker acima do título?]
- **Estrutura de texto típica:** [padrão recorrente de bloco de texto — ex.: "eyebrow em caps colorido → h2 grande escuro → parágrafo cinza de 2-3 linhas → link com seta"]

### 3.3 Botões

| Variante | Fundo | Texto | Borda/raio | Padding aproximado | Hover/interação |
|---|---|---|---|---|---|
| Primário | `#______` | `#______` | | | [ex.: escurece 10%, sobe 2px, sombra] |
| Secundário/ghost | | | | | |
| Terciário/link | | | | | |

- **Formato:** [pill? cantos levemente arredondados? com ícone/seta? tamanho consistente?]
- **Onde cada variante aparece:** [ex.: primário só 1x por seção; ghost no header; link em cards]

### 3.4 Estilo visual

- **Logo:** [descrição, variações vistas, área de respiro]
- **Iconografia:** [linha fina/preenchida, cantos, biblioteca aparente]
- **Fotografia/ilustração:** [fotos reais? ilustração flat? 3D? tratamento de cor?]
- **Formas e cantos:** [border-radius típico, uso de blobs/gradientes/glassmorphism]
- **Sombras e profundidade:** [flat? sombras suaves? bordas visíveis?]

### 3.5 Cards

| Tipo de card | Anatomia (de cima pra baixo) | Fundo/borda/raio/sombra | Onde aparece |
|---|---|---|---|
| [ex.: card de feature] | [ícone → título h3 → parágrafo → link] | | [grid 3 col na seção X] |
| [ex.: card de depoimento] | | | |

- **Consistência:** [os cards seguem um sistema único ou cada seção inventa o seu?]
- **Animações dos cards:** [hover: elevação? escala? borda acende? conteúdo revela? | entrada: fade-up em cascata/stagger?]

### 3.6 Mapa de animações (por posicionamento)

| Elemento/posição | Gatilho | Animação | Duração/easing (do CSS se disponível) |
|---|---|---|---|
| Hero (título/imagem) | load | [ex.: fade-up sequencial] | |
| Seções ao rolar | scroll | [ex.: fade-in + translateY 20px] | |
| Botões | hover | | |
| Cards | hover / scroll | | |
| Menu/header | scroll / hover | [ex.: header encolhe e ganha fundo] | |
| Outros | | [marquee de logos, contadores, parallax, cursor custom] | |

- **Personalidade do movimento:** [sutil e rápido? teatral e lento? spring/bounce? — e o que isso comunica]

## 4. Estrutura do Site

### 4.1 Sitemap observado

```
Home
├── [Página]
├── [Página]
└── [Página]
```

### 4.2 Anatomia da Home (seção por seção)

| # | Seção | Padrão de layout | Conteúdo/função |
|---|---|---|---|
| 1 | Header | [ex.: logo à esquerda, menu central, CTA à direita, sticky] | |
| 2 | Hero | [ex.: split 50/50 com imagem à direita] | |
| 3 | | | |
| n | Footer | | |

### 4.3 Páginas internas relevantes

- **[Página]:** [estrutura e o que a torna interessante]

### 4.4 Componentes reutilizáveis identificados

- [ex.: card de depoimento com foto circular; pricing table 3 colunas com destaque central; FAQ accordion]

## 5. Padrões de UX e Conversão

- **Estratégia de conversão:** [onde ficam os CTAs, quantos passos até converter]
- **Prova social:** [logos de clientes, números, depoimentos — onde e como]
- **Responsividade:** [comportamento mobile observado, se analisado]

## 6. O que aproveitar (insights para novos projetos)

- [3-6 bullets: o que vale a pena replicar/adaptar desta referência]

## 7. Design Tokens

```css
:root {
  /* Cores */
  --color-primary: #______;
  --color-secondary: #______;
  --color-bg: #______;
  --color-bg-dark: #______;
  --color-text: #______;
  --color-text-muted: #______;

  /* Tipografia */
  --font-heading: '______', sans-serif;
  --font-body: '______', sans-serif;
  --text-h1: __px;
  --text-h2: __px;
  --text-body: __px;

  /* Forma */
  --radius: __px;
  --shadow: ______;
  --container-max: ____px;
  --section-padding: __px;
}
```

## 8. Pendências

- [O que não foi possível extrair e que material resolveria — ex.: "cores exatas dependem do CSS; enviar arquivo ou link público"]
