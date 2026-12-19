# Dados pendentes

O BDOCodex não permite acesso automático de ferramentas de IA (`robots.txt`),
então o que falta precisa ser preenchido à mão em `js/data/materials.js`.
Nenhum ID foi inventado: o que não se sabe está como `null`, e o site
simplesmente não mostra o link ou a origem correspondente.

| Dado | Preenchidos | Faltam |
| --- | --- | --- |
| `codexItemId` | 26 | 23 |
| `codexGatherableId` | 1 | ver coluna "Onde coletar" |
| `origem` | 9 | ver coluna "Origem" |
| `icone` | 0 | 49 |

## Como preencher

1. **ID do item:** pesquise o nome em <https://bdocodex.com/pt/> e copie o número
   da URL. Exemplo: em `/pt/item/5001/`, o ID é `5001`.
2. **Onde coletar:** abra a página do coletável (árvore, planta, animal) e copie
   o número de `/pt/gatherable/NÚMERO/`. Materiais que não são coletados ficam
   com `null`.
3. **Ícone:** na página do item, salve a imagem em `assets/icons/` com o nome
   indicado na tabela e troque `icone: null` por
   `icone: "assets/icons/NOME.webp"`.

> O coletável 10558 é o **Pinheiro**, não o Freixo, e por isso está na Seiva de
> Pinheiro. Falta o ID do coletável do Freixo.

## Falta o ID do item e o ícone (23)

| Material | ID do item | Onde coletar | Origem | Arquivo do ícone |
| --- | --- | --- | --- | --- |
| Catalisador Mágico | |  |  | `catalisador-magico.webp` |
| Cogumelo Amanita | |  |  | `cogumelo-amanita.webp` |
| Cogumelo Ancestral | |  |  | `cogumelo-ancestral.webp` |
| Cogumelo Blefista | |  |  | `cogumelo-blefista.webp` |
| Cogumelo Corcunda | |  |  | `cogumelo-corcunda.webp` |
| Flor de Escama de Fogo | |  |  | `flor-de-escama-de-fogo.webp` |
| Grama Selvagem | |  |  | `grama-selvagem.webp` |
| Óleo da Corrupção | |  |  | `oleo-da-corrupcao.webp` |
| Óleo da Tempestade | |  |  | `oleo-da-tempestade.webp` |
| Óleo de Coragem | |  |  | `oleo-de-coragem.webp` |
| Óleo de Regeneração | |  |  | `oleo-de-regeneracao.webp` |
| Óleo de Tranquilidade | |  |  | `oleo-de-tranquilidade.webp` |
| Poção de HP (P) | |  |  | `pocao-de-hp-p.webp` |
| Reagente em pó Puro | |  |  | `reagente-em-po-puro.webp` |
| Reagente Líquido Limpo | |  |  | `reagente-liquido-limpo.webp` |
| Sangue da Fera Lendária | |  |  | `sangue-da-fera-lendaria.webp` |
| Sangue de Cervo | |  | Cervo | `sangue-de-cervo.webp` |
| Sangue de Dinossauro | |  |  | `sangue-de-dinossauro.webp` |
| Sangue de Homem Sábio | |  |  | `sangue-de-homem-sabio.webp` |
| Sangue de Palhaço | |  |  | `sangue-de-palhaco.webp` |
| Sangue de Raposa | |  | Raposa | `sangue-de-raposa.webp` |
| Sangue do Tirano | |  |  | `sangue-do-tirano.webp` |
| Trufa | |  |  | `trufa.webp` |

## Falta só o ícone, e o coletável se houver (26)

| Material | ID do item | Onde coletar | Origem | Arquivo do ícone |
| --- | --- | --- | --- | --- |
| Água Purificada | [6656](https://bdocodex.com/pt/item/6656/) |  |  | `agua-purificada.webp` |
| Azaleia Real Prata | [5402](https://bdocodex.com/pt/item/5402/) |  |  | `azaleia-real-prata.webp` |
| Caroço de Árvore Vermelha | [5011](https://bdocodex.com/pt/item/5011/) |  |  | `caroco-de-arvore-vermelha.webp` |
| Casca de Árvore Velha | [5008](https://bdocodex.com/pt/item/5008/) |  |  | `casca-de-arvore-velha.webp` |
| Cogumelo Anão | [5409](https://bdocodex.com/pt/item/5409/) |  |  | `cogumelo-anao.webp` |
| Cogumelo Céu | [5411](https://bdocodex.com/pt/item/5411/) |  |  | `cogumelo-ceu.webp` |
| Cogumelo Fantasma | [5414](https://bdocodex.com/pt/item/5414/) |  |  | `cogumelo-fantasma.webp` |
| Cogumelo Flecha | [5408](https://bdocodex.com/pt/item/5408/) |  |  | `cogumelo-flecha.webp` |
| Cogumelo Imperador | [5413](https://bdocodex.com/pt/item/5413/) |  |  | `cogumelo-imperador.webp` |
| Cogumelo Nuvem | [5410](https://bdocodex.com/pt/item/5410/) |  |  | `cogumelo-nuvem.webp` |
| Cogumelo Tigre | [5412](https://bdocodex.com/pt/item/5412/) |  |  | `cogumelo-tigre.webp` |
| Cogumelo Vidente | [5407](https://bdocodex.com/pt/item/5407/) |  |  | `cogumelo-vidente.webp` |
| Folha de Espírito | [5006](https://bdocodex.com/pt/item/5006/) |  |  | `folha-de-espirito.webp` |
| Galho de Monge | [5007](https://bdocodex.com/pt/item/5007/) |  |  | `galho-de-monge.webp` |
| Laço de Árvore Sangrenta | [5005](https://bdocodex.com/pt/item/5005/) |  |  | `laco-de-arvore-sangrenta.webp` |
| Pó de Chama | [4802](https://bdocodex.com/pt/item/4802/) |  |  | `po-de-chama.webp` |
| Pó de Escuridão | [4801](https://bdocodex.com/pt/item/4801/) |  |  | `po-de-escuridao.webp` |
| Pó do Tempo | [4805](https://bdocodex.com/pt/item/4805/) |  |  | `po-do-tempo.webp` |
| Seiva de Bétula | [5004](https://bdocodex.com/pt/item/5004/) |  | Bétula | `seiva-de-betula.webp` |
| Seiva de Bordo | [5002](https://bdocodex.com/pt/item/5002/) |  | Bordo | `seiva-de-bordo.webp` |
| Seiva de Cedro | [5010](https://bdocodex.com/pt/item/5010/) |  | Cedro | `seiva-de-cedro.webp` |
| Seiva de Cedro Nevado | [5024](https://bdocodex.com/pt/item/5024/) |  | Cedro Nevado | `seiva-de-cedro-nevado.webp` |
| Seiva de Freixo | [5001](https://bdocodex.com/pt/item/5001/) |  | Freixo | `seiva-de-freixo.webp` |
| Seiva de Pinheiro | [5003](https://bdocodex.com/pt/item/5003/) | 10558 | Pinheiro | `seiva-de-pinheiro.webp` |
| Seiva de Tuia | [5020](https://bdocodex.com/pt/item/5020/) |  | Tuia | `seiva-de-tuia.webp` |
| Vestígio da Natureza | [5960](https://bdocodex.com/pt/item/5960/) |  |  | `vestigio-da-natureza.webp` |
