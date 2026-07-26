---
name: limpeza
description: >
  Check-up geral e limpeza do workspace: inventaria a estrutura, classifica
  o que já foi usado (conteúdo publicado, rascunhos substituídos, cópias de
  hospedagem, drop zone processada), verifica consistência dos documentos
  (referências quebradas, READMEs desatualizados) e propõe uma tabela de
  descartes — nada se move sem aprovação. Use quando o usuário pedir
  "limpeza", "check-up", "organizar o workspace" ou /limpeza.
---

# /limpeza — Check-up geral e limpeza do workspace

Varredura completa do workspace com proposta de limpeza. O fluxo é sempre:
**inventariar → classificar → verificar documentos → propor → executar só
o aprovado**. Nada é apagado diretamente — descarte vai para `lixeira/`.

---

## Regras de segurança (invioláveis)

1. **Nunca apagar direto.** Todo descarte vai para `lixeira/` primeiro.
2. **Esvaziar a `lixeira/` só com pedido/aprovação explícita do usuário**
   — e a pergunta deve listar o que será apagado em definitivo.
3. **Qualquer remoção de arquivo versionado exige commit → aprovação
   caso a caso** (regra git do CLAUDE.md: commit só via `/salvar` ou
   pedido explícito, sem exceção instrumental).
4. **Nunca tocar:** credenciais (`scripts/.env` e similares), `_memoria/`
   (só sinalizar desatualização, nunca descartar), `identidade/` e
   `templates/`. Conteúdo já publicado/entregue PODE ser limpo, mas **só
   com decisão explícita do usuário, caso a caso** (o registro externo —
   post no ar, relatório enviado, entrega aceita — passa a ser a fonte).
5. **Mostrar a tabela de achados e esperar o ok antes de mover qualquer
   coisa.** Se houver decisões independentes (descartar X? esvaziar
   lixeira? commit?), perguntar cada uma separadamente (AskUserQuestion).
6. **Todo movimento para `lixeira/` registra entrada no
   `lixeira/_manifesto.md`** (caminho original, data, motivo, rodada).
   Sem entrada no manifesto, não há movimento — é o manifesto que
   garante restauração. Ver formato na seção "Manifesto da lixeira".
7. **Quarentena de 14 dias:** ao esvaziar a lixeira, só são elegíveis
   itens com 14+ dias de manifesto. Itens mais novos permanecem mesmo
   com aprovação genérica de "esvaziar" — apagar antes do prazo exige
   pedido nominal do usuário citando o arquivo específico.
8. **Guarda de recência:** nunca propor descarte de arquivo modificado
   nos últimos 7 dias (trabalho quente). No máximo aparece na tabela
   como "verificado, mantido — recente".
9. **Guarda de referência:** antes de entrar na proposta de descarte,
   todo candidato passa por `grep` no workspace (documentos, skills,
   READMEs, scripts, páginas). Se algo ainda aponta para o arquivo,
   ele sai da proposta — ou a referência é tratada primeiro, com o
   usuário ciente.

---

## Fase 1 — Inventário

1. Listagem completa de arquivos, excluindo `node_modules/`, `.git/` e
   o conteúdo atual de `lixeira/` (listar a lixeira à parte, conferindo
   o conteúdo real contra o `lixeira/_manifesto.md` — arquivo na
   lixeira sem entrada no manifesto é anomalia a reportar).
2. Tamanho por pasta de primeiro nível (para achar peso escondido).
3. `git status --short` — separar: modificados não commitados (trabalho
   legítimo, NÃO é lixo), untracked (avaliar um a um).
4. Conferir `_memoria/` e registros do sistema para saber o que já foi
   publicado/entregue (posts no ar, relatórios enviados, entregas aceitas).

## Fase 2 — Classificação do material

Para cada item encontrado, aplicar estas categorias:

| Categoria | Critério | Destino |
|---|---|---|
| **Arquivo permanente** | Memória (`_memoria/`), marca (`identidade/`), templates do sistema (`templates/`), referências citadas no CLAUDE.md | Manter intacto |
| **Conteúdo publicado/entregue** | Peça com registro externo confirmado (post no ar, relatório enviado, entrega aceita pelo cliente) — o registro externo é a fonte | Perguntar caso a caso se limpa |
| **Rascunho substituído** | Peça nunca publicada cuja função foi cumprida por outra versão | Propor lixeira |
| **Cópia de hospedagem consumida** | Arquivo duplicado que só existiu para servir URL pública e cujo destino já consumiu a cópia | Propor remoção (se versionada: commit com aprovação) |
| **Drop zone processada** | Arquivo em `dados/` que já foi analisado e cujo valor já virou artefato em `_memoria/`, `marketing/` ou `saidas/` | Propor lixeira |
| **Duplicata** | Mesmo arquivo em dois lugares sem função distinta (atenção: assets replicados por dependência de caminho relativo NÃO são duplicata) | Propor consolidar |
| **Temporário esquecido** | `*.tmp`, `*.log`, saídas de teste, arquivos `teste-*` | Propor lixeira |
| **Em dúvida** | Não dá para saber se ainda serve | Perguntar, nunca presumir |

## Fase 3 — Check-up de documentos

Entrar nos documentos e verificar consistência com a realidade:

1. **Referências quebradas:** todo caminho de arquivo/script citado em
   `CLAUDE.md`, READMEs e skills existe de verdade? (`grep` por
   `scripts/`, `dados/`, caminhos `.md`/`.js` e conferir com Glob)
2. **Estrutura declarada vs. real:** a lista de pastas do `CLAUDE.md` e
   do `README.md` bate com o `ls` da raiz? Pasta nova sem registro?
   Pasta registrada que não existe mais?
3. **READMEs por pasta:** o que cada README promete ainda é verdade?
   (ex.: scripts listados, formatos de saída, nomes de arquivos padrão)
4. **Skills vs. prática:** as skills descrevem os artefatos com os nomes
   realmente usados?
5. **`_memoria/` desatualizada:** datas relativas vencidas, pendências
   já resolvidas, fase do negócio que mudou — **sinalizar** para o
   usuário (a atualização segue o fluxo do CLAUDE.md, não é descarte).
6. **`.gitignore`:** algo importante sendo ignorado sem intenção? Algo
   pesado/sensível escapando para o repo?

## Fase 4 — Proposta e execução

1. Apresentar **uma tabela única de achados**: item · situação ·
   categoria · ação proposta. Incluir também o que foi verificado e está
   OK (dá confiança de que o check-up foi completo).
2. Perguntar as decisões pendentes (uma pergunta por decisão independente).
3. Executar só o aprovado, nesta ordem:
   1. Correções de documentos (edits livres, sem commit)
   2. Movimentos para `lixeira/` — **cada um registrado no
      `lixeira/_manifesto.md` no mesmo passo** (mover sem registrar
      é violação da regra 6)
   3. Remoções versionadas (commit isolado, mensagem clara, push) —
      **só com a aprovação da Fase 4 cobrindo explicitamente o commit**
   4. Esvaziar lixeira **apenas se o usuário aprovou nesta rodada** e
      **só itens com 14+ dias de quarentena** (regra 7); ao apagar,
      marcar a entrada no manifesto como `apagado em <data>`
4. Relatório final: o que foi movido, o que foi apagado, o que foi
   corrigido, o que ficou aguardando na lixeira, espaço liberado.
5. Se a limpeza mudou estrutura ou regras → oferecer atualização de
   memória/CLAUDE.md (fluxo "Manter contexto atualizado").

---

## Manifesto da lixeira

O `lixeira/_manifesto.md` é o registro que torna a limpeza reversível.
Formato — uma tabela, uma linha por item movido:

```markdown
# Manifesto da lixeira

| Data | Arquivo | Origem (caminho completo) | Motivo | Status |
|---|---|---|---|---|
| 2026-07-18 | rascunho-v1.html | marketing/tema-x/rascunho-v1.html | Substituído pela v2 publicada | na lixeira |
```

Regras do manifesto:

- **Mover → registrar no mesmo passo.** Nunca em lote no final.
- **Restaurar** = mover de volta para `Origem` e atualizar `Status`
  para `restaurado em <data>`.
- **Apagar** (após quarentena + aprovação) = atualizar `Status` para
  `apagado em <data>` — a linha permanece como histórico.
- Se o manifesto não existir na primeira rodada, criar; itens já
  presentes na lixeira sem registro entram com data estimada e
  motivo `(pré-manifesto)`.

---

## Checklist rápido (o mínimo de toda rodada)

- [ ] `lixeira/` listada e reportada (conteúdo + idade)
- [ ] `lixeira/_manifesto.md` conferido: todo item da lixeira tem entrada
- [ ] Conteúdo publicado/entregue identificado por registro externo; não publicado questionado
- [ ] `dados/` drop zone: processados vs. referências permanentes
- [ ] Referências de `CLAUDE.md`/READMEs/skills conferidas contra o disco
- [ ] `git status` explicado (nada pendente virou "lixo" por engano)
- [ ] Candidatos a descarte passaram pelo `grep` de referências (regra 9)
- [ ] Nenhum arquivo com menos de 7 dias na proposta de descarte (regra 8)
- [ ] Esvaziamento (se houve) respeitou a quarentena de 14 dias (regra 7)
- [ ] Nenhuma ação executada sem aprovação da tabela
