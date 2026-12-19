# Checklist Fármaco da Harmonia

Checklist dos 49 materiais para fabricar 1000 fornadas do Fármaco da Harmonia
no Black Desert Online. Mostra quantidades, preços e quanto ainda falta em prata.

**Site:** <https://professoralissonlucas.github.io/harmonia/>

- Marque o item pronto ou digite quanto você já tem; ao atingir o necessário,
  ele é marcado sozinho.
- Filtre por Todos, Faltando ou Tenho, ou busque pelo nome.
- O progresso fica salvo no navegador (`localStorage`).

Feito com HTML, CSS e JavaScript puro, sem framework nem etapa de build.

## Rodar localmente

O site usa ES Modules, que não funcionam abrindo o `index.html` com dois
cliques. Use um servidor local:

```bash
npx serve .
```

Ou, no VS Code, a extensão **Live Server** ("Open with Live Server").

## Estrutura

```
index.html               marcação e modelos (<template>) dos cards
css/
  variables.css          cores, fontes e espaçamentos
  base.css               reset e estilos globais
  layout.css             cabeçalho, barra fixa e rodapé
  components.css         contadores, filtros, botões e cards
js/
  main.js                ponto de entrada: conecta os módulos
  data/materials.js      dados dos materiais e das categorias
  state/progress.js      regras: pronto, faltando, custos
  state/storage.js       leitura, escrita e migração do localStorage
  ui/render.js           lista e cards
  ui/icons.js            ícones oficiais e desenhos de reserva
  ui/filters.js          filtros, busca e "Desmarcar tudo"
  ui/summary.js          contadores e barra de progresso
  utils/format.js        formatação de números e texto
  utils/codex.js         links do BDOCodex a partir dos IDs
assets/icons/            ícones dos materiais
```

## Atualizar os dados

Tudo fica em `js/data/materials.js`.

**Preço ou quantidade:** altere `preco` ou `quantidade` do material. Os totais
são recalculados sozinhos. `preco: 0` aparece como "sem preço".

```js
{
  id: "seiva-de-freixo",
  nome: "Seiva de Freixo",
  quantidade: 14053,
  preco: 46600,
  // ...
}
```

**Ícone:** salve o arquivo em `assets/icons/` e informe o caminho em `icone`,
por exemplo `"assets/icons/seiva-de-freixo.webp"`. Com `null`, ou se a imagem
falhar, aparece o desenho do tipo de material.

**Links:** informe só os números em `codexItemId` e `codexGatherableId`. O que
ainda falta está em [PENDENTES.md](PENDENTES.md).

**Novo material:** adicione um objeto com um `id` único. Se o total de itens
mudar, ajuste também o "49" nos textos do `index.html`.

> Não altere o `id` de um material já publicado: é por ele que o progresso dos
> usuários é salvo.

## Progresso salvo

Fica na chave `bdo-harmonia-1000`. A primeira versão do site salvava pela
posição do item na lista; ao abrir o site, esse formato é convertido, e uma
cópia do original fica em `bdo-harmonia-1000-backup-v1`.

## Créditos

Quantidades e preços: [bdolytics](https://bdolytics.com/), região NA. Links dos
itens: [BDOCodex](https://bdocodex.com/pt/). Projeto de fã, sem vínculo com a
Pearl Abyss.
