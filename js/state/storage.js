const CHAVE = "bdo-harmonia-1000";
const CHAVE_BACKUP_V1 = "bdo-harmonia-1000-backup-v1";
const VERSAO_ATUAL = 2;

/*
 * Formato 1 (antigo): { "i0": { c: true, o: 0 }, "i1": ... }
 *   A chave era a posição do material na lista; c = marcado, o = quantidade.
 * Formato 2 (atual): { versao: 2, itens: { "agua-purificada": { marcado, quantidade } } }
 */

/** Ordem dos materiais no formato 1. É histórica: nunca altere, nem se a lista mudar. */
const ORDEM_FORMATO_1 = [
  "agua-purificada",
  "azaleia-real-prata",
  "caroco-de-arvore-vermelha",
  "casca-de-arvore-velha",
  "catalisador-magico",
  "cogumelo-amanita",
  "cogumelo-anao",
  "cogumelo-ancestral",
  "cogumelo-blefista",
  "cogumelo-ceu",
  "cogumelo-corcunda",
  "cogumelo-fantasma",
  "cogumelo-flecha",
  "cogumelo-imperador",
  "cogumelo-nuvem",
  "cogumelo-tigre",
  "cogumelo-vidente",
  "flor-de-escama-de-fogo",
  "folha-de-espirito",
  "galho-de-monge",
  "grama-selvagem",
  "laco-de-arvore-sangrenta",
  "oleo-da-corrupcao",
  "oleo-da-tempestade",
  "oleo-de-coragem",
  "oleo-de-regeneracao",
  "oleo-de-tranquilidade",
  "po-de-chama",
  "po-de-escuridao",
  "po-do-tempo",
  "pocao-de-hp-p",
  "reagente-em-po-puro",
  "reagente-liquido-limpo",
  "sangue-da-fera-lendaria",
  "sangue-de-cervo",
  "sangue-de-dinossauro",
  "sangue-de-homem-sabio",
  "sangue-de-palhaco",
  "sangue-de-raposa",
  "sangue-do-tirano",
  "seiva-de-betula",
  "seiva-de-bordo",
  "seiva-de-cedro",
  "seiva-de-cedro-nevado",
  "seiva-de-freixo",
  "seiva-de-pinheiro",
  "seiva-de-tuia",
  "trufa",
  "vestigio-da-natureza",
];

/** Lê o progresso salvo, convertendo o formato antigo quando necessário. */
export function carregarProgresso() {
  const dados = lerDados();
  if (dados.versao === VERSAO_ATUAL) return limparItens(dados.itens);

  const itens = converterFormato1(dados);
  if (Object.keys(itens).length > 0) {
    guardar(CHAVE_BACKUP_V1, dados);
    salvarProgresso(itens);
  }
  return itens;
}

export function salvarProgresso(itens) {
  guardar(CHAVE, { versao: VERSAO_ATUAL, itens });
}

function lerDados() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE)) ?? {};
  } catch {
    return {};
  }
}

/** O navegador pode bloquear o localStorage; o site segue funcionando sem salvar. */
function guardar(chave, valor) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
  } catch {
    // Sem armazenamento disponível.
  }
}

function converterFormato1(dados) {
  const itens = {};
  ORDEM_FORMATO_1.forEach((id, posicao) => {
    const antigo = dados[`i${posicao}`];
    if (antigo) itens[id] = criarItem(antigo.c, antigo.o);
  });
  return itens;
}

function limparItens(itens) {
  return Object.fromEntries(
    Object.entries(itens ?? {}).map(([id, item]) => [id, criarItem(item?.marcado, item?.quantidade)]),
  );
}

function criarItem(marcado, quantidade) {
  return { marcado: Boolean(marcado), quantidade: Math.max(0, Number(quantidade) || 0) };
}
