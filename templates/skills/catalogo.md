# Catálogo de Skills

Skills externas prontas para instalar. Use como referência ao criar skills novas com `/mapear-rotinas` ou instale diretamente as que fizerem sentido para o seu negócio.

> Skills locais ficam em `.claude/skills/` e funcionam apenas neste projeto.
> Skills globais ficam em `~/.claude/skills/` e funcionam em qualquer projeto.

Cada item abaixo traz um campo **Disponibilidade**, que diz o que você já tem:

- **Incluída** — vem junto no ÓrbitaOS, é só chamar
- **Nativa do Claude Code** — vem com a ferramenta, é só chamar
- **Precisa instalar** — não vem junto; peça ao Claude para buscar e instalar

---

## Já incluídas no ÓrbitaOS

Estas quatro acompanham o repositório em `.claude/skills/`. São de apoio técnico
— úteis quando o trabalho envolver site, interface ou texto longo. Se você não
for mexer com código, pode apagar as pastas sem quebrar nada.

### UI/UX Pro Max
**O que faz:** Base consultável de 84 estilos visuais, 192 paletas, 74 pares de fontes e 98 diretrizes de UX, com recomendações por tipo de produto.
**Bom para:** Decidir cor, tipografia e layout de uma página antes de escrever o código
**Disponibilidade:** Incluída · chamar com `/ui-ux-pro-max`
**Precisa de:** Python 3.x (sem dependências externas)

### Responsive Design
**O que faz:** Layouts que se adaptam a qualquer tela — container queries, tipografia fluida, CSS Grid.
**Bom para:** Garantir que a landing page funcione bem no celular
**Disponibilidade:** Incluída · chamar com `/responsive-design`

### React Best Practices
**O que faz:** Regras de performance para React e Next.js, compiladas pela engenharia da Vercel.
**Bom para:** Revisar ou escrever código React sem armadilhas de performance
**Disponibilidade:** Incluída · chamar com `/react-best-practices`
**Licença:** MIT (Vercel) — manter o aviso de licença ao redistribuir

### Humanizer
**O que faz:** Remove marcas típicas de texto gerado por IA (excesso de travessão, regra de três, vocabulário inflado).
**Bom para:** Passar um último pente em artigos e legendas antes de publicar
**Disponibilidade:** Incluída · chamar com `/humanizer`

---

## Escrever copy e textos de venda

### Schwartz Copy (resposta direta)
**O que faz:** Escreve copy de vendas usando a metodologia de Eugene Schwartz (Breakthrough Advertising). Diagnostica o nível de consciência e sofisticação do mercado antes de gerar qualquer texto.
**Bom para:** Landing pages, emails de venda, VSLs, cartas de venda, páginas de captura
**Disponibilidade:** Precisa instalar — peça ao Claude: "instala a skill schwartz-copy"
**Fonte:** Comunidade

### Ogilvy Copy (marca e posicionamento)
**O que faz:** Gera copy institucional usando a metodologia de David Ogilvy. Pesquisa profunda, big idea, headlines informativas.
**Bom para:** Manifestos de marca, campanhas institucionais, taglines, brand voice, posicionamento
**Disponibilidade:** Precisa instalar — peça ao Claude: "instala a skill ogilvy-copy"
**Fonte:** Comunidade

---

## Criar interfaces e páginas web

### Frontend Design
**O que faz:** Cria interfaces web completas com design de alta qualidade. Gera código HTML/CSS/React pronto para usar, com visual profissional que foge da estética genérica de IA.
**Bom para:** Landing pages, dashboards, componentes web, páginas de produto
**Disponibilidade:** Nativa do Claude Code · chamar com `/frontend-design`
**Fonte:** Skill nativa do Claude Code

---

## Criar visuais e arte

### Canvas Design
**O que faz:** Cria arte visual em PNG e PDF usando princípios de design. Pôsteres, capas, peças gráficas.
**Bom para:** Capas de e-book, banners, peças visuais, thumbnails
**Disponibilidade:** Nativa do Claude Code · chamar com `/canvas-design`
**Fonte:** Skill nativa do Claude Code

---

## Trabalhar com documentos

### PDF
**O que faz:** Manipula PDFs: extrai texto e tabelas, cria novos, junta/separa documentos, preenche formulários.
**Bom para:** Extrair dados de contratos, criar relatórios em PDF, preencher formulários
**Disponibilidade:** Nativa do Claude Code · chamar com `/pdf`
**Fonte:** Skill nativa do Claude Code

### DOCX
**O que faz:** Cria e edita documentos Word com formatação, tracked changes e comentários.
**Bom para:** Propostas formais, contratos, documentos para clientes que pedem Word
**Disponibilidade:** Nativa do Claude Code · chamar com `/docx`
**Fonte:** Skill nativa do Claude Code

### PPTX
**O que faz:** Cria e edita apresentações PowerPoint com layouts, speaker notes e formatação.
**Bom para:** Apresentações para clientes, decks de vendas, materiais de treinamento
**Disponibilidade:** Nativa do Claude Code · chamar com `/pptx`
**Fonte:** Skill nativa do Claude Code

### XLSX
**O que faz:** Cria e edita planilhas com fórmulas, formatação e gráficos.
**Bom para:** Relatórios financeiros, dashboards em planilha, análise de dados
**Disponibilidade:** Nativa do Claude Code · chamar com `/xlsx`
**Fonte:** Skill nativa do Claude Code

---

## Escrever documentos e specs

### Doc Co-Authoring
**O que faz:** Fluxo guiado para coescrever documentos. Realiza uma entrevista, itera rascunhos e valida se o documento funciona para o leitor.
**Bom para:** Propostas técnicas, specs, documentos de decisão, SOPs
**Disponibilidade:** Nativa do Claude Code · chamar com `/doc-coauthoring`
**Fonte:** Skill nativa do Claude Code

---

## Extrair transcrição de vídeo

### YT Transcript
**O que faz:** Extrai transcrições de vídeos do YouTube usando yt-dlp. Compatível com múltiplos idiomas.
**Bom para:** Criar conteúdo a partir de vídeos (carrosséis, newsletters, posts)
**Precisa de:** yt-dlp instalado (`brew install yt-dlp` no macOS, `winget install yt-dlp` no Windows)
**Disponibilidade:** Precisa instalar — peça ao Claude: "instala a skill yt-transcript"
**Fonte:** Comunidade

---

## Testar sites e apps

### Webapp Testing
**O que faz:** Testa aplicações web locais usando Playwright. Captura screenshots, verifica funcionalidade e lê logs do navegador.
**Bom para:** Testar landing pages antes de publicar, verificar se tudo funciona em diferentes tamanhos
**Disponibilidade:** Nativa do Claude Code · chamar com `/webapp-testing`
**Fonte:** Skill nativa do Claude Code

---

## Criar skills novas

### Skill Creator
**O que faz:** Guia para criar skills novas do zero. Ajuda a estruturar, definir triggers e testar.
**Bom para:** Quando o `/mapear-rotinas` não cobre o que você precisa e deseja criar algo mais complexo
**Disponibilidade:** Nativa do Claude Code · chamar com `/skill-creator`
**Fonte:** Skill nativa do Claude Code

---

## Como adicionar skills novas a este catálogo

Se você testou uma skill e deseja adicioná-la aqui para referência futura:

```markdown
### Nome da Skill
**O que faz:** [descrição em uma frase]
**Bom para:** [casos de uso práticos]
**Disponibilidade:** [Incluída / Nativa do Claude Code / Precisa instalar — como obter]
**Precisa de:** [dependência externa, se houver — remover a linha se não houver]
**Fonte:** [de onde veio — nativa, criada por você, comunidade]
```
