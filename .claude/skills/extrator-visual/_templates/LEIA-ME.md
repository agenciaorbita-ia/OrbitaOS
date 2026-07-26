# _templates/ — os moldes

**Nunca preencher nada aqui.** Estes arquivos são o ponto de partida de toda
extração: copiar para `extracoes/<slug>/` e preencher lá.

| Molde | Vira | Como usar |
|---|---|---|
| `extracao-template.md` | `extracoes/<slug>/EXTRACAO.md` | copiar e preencher todas as seções |
| `design-identidade-visual/` | `extracoes/<slug>/design-identidade-visual/` | copiar a pasta inteira e portar pra marca |
| `prompt-aplicar-kit.md` | um prompt colado **em outro projeto** | preencher o campo ALTERAÇÕES e colar lá |

O `prompt-aplicar-kit.md` é o caminho de saída da biblioteca: pega um kit já
extraído e instala em um projeto novo, mudando só o que for pedido. Ele não
produz nada aqui dentro.

O `design-identidade-visual/` aqui é a versão **neutra**, sem marca embutida — é o
kit-base. O protocolo de porte (o que editar, o que preservar, como verificar)
está no `../SKILL.md`, seção "Entregável 2".

## Quando alterar um molde

Só quando a mudança valer para **todas** as extrações futuras — um campo novo
no brief, um componente novo no kit. Melhoria específica de uma marca vive na
pasta daquela extração, nunca aqui.

Alterar um molde não muda o que já foi extraído: extrações antigas continuam
com a versão que tinham. Se a mudança for importante o bastante para valer
retroativamente, é trabalho declarado, não efeito colateral.
