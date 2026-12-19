const ITEM_VAZIO = Object.freeze({ marcado: false, quantidade: 0 });

/**
 * Regras do checklist: o que está pronto, o que falta e quanto custa.
 * Não conhece a tela nem o localStorage; recebe o armazenamento pronto.
 */
export function criarProgresso(materiais, { carregar, salvar }) {
  let itens = carregar();

  const itemDe = (material) => itens[material.id] ?? ITEM_VAZIO;

  function atualizar(material, mudancas) {
    itens = { ...itens, [material.id]: { ...itemDe(material), ...mudancas } };
    salvar(itens);
  }

  function quantidadeDe(material) {
    return itemDe(material).quantidade;
  }

  function estaPronto(material) {
    const { marcado, quantidade } = itemDe(material);
    return marcado || quantidade >= material.quantidade;
  }

  function quantidadeFaltando(material) {
    return estaPronto(material) ? 0 : material.quantidade - quantidadeDe(material);
  }

  /** Ao atingir o necessário, o item fica pronto sozinho (ver estaPronto). */
  function definirQuantidade(material, valor) {
    const quantidade = Math.max(0, Number.parseInt(valor, 10) || 0);
    const atingiu = quantidade >= material.quantidade;
    atualizar(material, { quantidade, marcado: atingiu && itemDe(material).marcado });
  }

  /** Desmarcar também zera uma quantidade completa, senão o item continuaria pronto. */
  function alternar(material) {
    if (!estaPronto(material)) {
      atualizar(material, { marcado: true });
      return;
    }
    const quantidade = quantidadeDe(material);
    const completa = quantidade >= material.quantidade;
    atualizar(material, { marcado: false, quantidade: completa ? 0 : quantidade });
  }

  function limpar() {
    itens = {};
    salvar(itens);
  }

  function resumir() {
    const custoTotal = somar(materiais, (m) => m.quantidade * m.preco);
    const custoFaltando = somar(materiais, (m) => quantidadeFaltando(m) * m.preco);
    return {
      prontos: materiais.filter(estaPronto).length,
      total: materiais.length,
      custoTotal,
      custoFaltando,
      fracaoCoberta: custoTotal ? 1 - custoFaltando / custoTotal : 0,
    };
  }

  return { quantidadeDe, estaPronto, quantidadeFaltando, definirQuantidade, alternar, limpar, resumir };
}

function somar(lista, valorDe) {
  return lista.reduce((total, item) => total + valorDe(item), 0);
}
