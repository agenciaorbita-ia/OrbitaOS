# entradas/ — caixa de entrada

Deposite aqui o material bruto da marca a ser extraída e avise no chat. **Não
há entrevista prévia**: o material fala por si.

## O que aceitar

| Entrada | Como é tratada |
|---|---|
| URL do site | busca da home + 2-4 páginas-chave, com o CSS |
| Salvamento do Chrome (`.html` + `_files/`) | **a fonte mais confiável** — traz o CSS de produção |
| Prints / screenshots | análise visual: layout, hierarquia, cores aproximadas |
| Vídeo de scroll | fatiado em frames para ler animação e interação |
| PDF de manual de marca | fonte canônica de brand, sobrepõe o inferido do site |
| Link de Figma | lido via integração Figma MCP |

Quando as fontes conflitam, a prioridade é:
**manual de marca > CSS/HTML > Figma > estimativa visual de print**.

## Como organizar antes de largar aqui

Ideal, mas não obrigatório — uma pasta por página, com o trio:

```
entradas/
└── <marca-ou-pagina>/
    ├── codigo/    salvamento do Chrome
    ├── prints/    capturas em ordem de scroll
    └── video/     a rolagem gravada
```

Se vier de outro jeito, tudo bem: a organização acontece na extração.

## Uma linha de contexto ajuda

Se disser algo como "gostei das animações" ou "referência pro cliente X", isso
vira ênfase na seção 6 do brief (*o que aproveitar*). Sem contexto, a extração
sai completa e neutra.

## O que acontece depois

O material usado é **movido** daqui para `extracoes/<slug-da-marca>/assets/`.
Esta pasta volta a ficar vazia — é caixa de entrada, não arquivo.

O fluxo completo está no `../SKILL.md`.
