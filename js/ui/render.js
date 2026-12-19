import { urlDeColeta, urlDoItem } from "../utils/codex.js";
import { formatarNumero, formatarPrataCurta } from "../utils/format.js";
import { criarIcone } from "./icons.js";

/**
 * Lista de materiais agrupada por categoria.
 *
 * Filtros e busca redesenham a lista inteira. Marcar um item ou mudar a
 * quantidade atualiza só o card afetado, para não perder o foco do teclado.
 */
export function criarLista({ categorias, materiais, progresso, estaVisivel, aoAlterar }) {
  const raiz = document.getElementById("lista");
  const mensagemVazia = document.getElementById("lista-vazia");
  const modeloCategoria = document.getElementById("modelo-categoria");
  const modeloCard = document.getElementById("modelo-card");
  const materiaisPorId = new Map(materiais.map((material) => [material.id, material]));
  let gesto = null;

  function renderizar() {
    raiz.replaceChildren(...categorias.map(criarCategoria).filter(Boolean));
    atualizarMensagemVazia();
  }

  function criarCategoria(categoria) {
    const visiveis = materiais.filter((m) => m.categoria === categoria.id && estaVisivel(m));
    if (visiveis.length === 0) return null;

    const secao = clonar(modeloCategoria);
    const titulo = secao.querySelector(".category__title");
    titulo.id = `categoria-${categoria.id}`;
    secao.setAttribute("aria-labelledby", titulo.id);
    secao.dataset.categoria = categoria.id;
    secao.querySelector(".category__name").textContent = categoria.nome;
    secao.querySelector(".category__list").append(...visiveis.map(criarCard));
    atualizarContagem(secao);
    return secao;
  }

  function criarCard(material) {
    const card = clonar(modeloCard);
    const campo = card.querySelector(".quantity-input");
    const rotulo = card.querySelector(".card__controls label");

    card.dataset.id = material.id;
    card.querySelector(".card__icon").append(criarIcone(material));
    card.querySelector(".card__name").textContent = material.nome;
    card.querySelector(".card__needed").textContent = `${formatarNumero(material.quantidade)} un.`;
    card.querySelector(".card__price").textContent = material.preco
      ? `${formatarNumero(material.preco)} cada`
      : "sem preço";
    card.querySelector(".card__total").textContent =
      `total ${formatarPrataCurta(material.quantidade * material.preco)}`;

    preencherOrigem(card, material);

    campo.id = `quantidade-${material.id}`;
    rotulo.htmlFor = campo.id;
    rotulo.textContent = `Quantidade que tenho de ${material.nome}`;
    card.querySelector(".check-button").setAttribute("aria-label", `Marcar ${material.nome} como pronto`);

    atualizarCard(card, material);
    return card;
  }

  /** Atualiza só o que muda com o progresso. */
  function atualizarCard(card, material) {
    const pronto = progresso.estaPronto(material);
    const quantidade = progresso.quantidadeDe(material);
    const faltando = card.querySelector(".card__missing");

    card.classList.toggle("is-done", pronto);
    card.querySelector(".check-button").setAttribute("aria-pressed", String(pronto));
    card.querySelector(".quantity-input").value = quantidade || "";
    faltando.hidden = pronto || quantidade === 0;
    faltando.textContent = `faltam ${formatarNumero(progresso.quantidadeFaltando(material))}`;
  }

  function atualizarContagem(secao) {
    const daCategoria = materiais.filter((m) => m.categoria === secao.dataset.categoria);
    const prontos = daCategoria.filter(progresso.estaPronto).length;
    secao.querySelector(".category__count").textContent = `${prontos}/${daCategoria.length}`;
  }

  function atualizarMensagemVazia() {
    mensagemVazia.hidden = raiz.childElementCount > 0;
  }

  function aposAlterar(card, material) {
    const secao = card.closest(".category");
    atualizarCard(card, material);
    atualizarContagem(secao);
    if (!estaVisivel(material)) removerCard(card, secao);
    aoAlterar();
  }

  /**
   * O item saiu do filtro atual: tira o card e leva o foco ao vizinho.
   * O foco só é devolvido depois do evento atual, porque o "change" acontece
   * no meio da troca de foco feita pela tecla Tab.
   */
  function removerCard(card, secao) {
    const cards = [...raiz.querySelectorAll(".card")];
    const posicao = cards.indexOf(card);
    const vizinho = cards[posicao + 1] ?? cards[posicao - 1];

    card.remove();
    if (!secao.querySelector(".card")) secao.remove();
    atualizarMensagemVazia();
    setTimeout(() => {
      const perdeuFoco = document.activeElement === document.body;
      if (perdeuFoco) vizinho?.querySelector(".check-button").focus();
    });
  }

  function materialDoCard(card) {
    return materiaisPorId.get(card.dataset.id);
  }

  /*
   * Clicar no botão logo após digitar dispara, nesta ordem: pointerdown, change
   * do campo e click. Se o change já marcou o item, o click não pode desmarcá-lo.
   * Por isso guardamos como o item estava quando o gesto começou.
   */
  raiz.addEventListener("pointerdown", (evento) => {
    const card = evento.target.closest(".check-button")?.closest(".card");
    gesto = card && { id: card.dataset.id, estavaPronto: progresso.estaPronto(materialDoCard(card)) };
  });

  raiz.addEventListener("click", (evento) => {
    const card = evento.target.closest(".check-button")?.closest(".card");
    if (!card) return;

    const material = materialDoCard(card);
    const jaMudou = gesto?.id === material.id && gesto.estavaPronto !== progresso.estaPronto(material);
    gesto = null;
    if (jaMudou) return;

    progresso.alternar(material);
    aposAlterar(card, material);
  });

  raiz.addEventListener("change", (evento) => {
    if (!evento.target.matches(".quantity-input")) return;
    const card = evento.target.closest(".card");
    const material = materialDoCard(card);
    progresso.definirQuantidade(material, evento.target.value);
    aposAlterar(card, material);
  });

  return { renderizar };
}

/** Origem e links só aparecem quando o dado existe em materials.js. */
function preencherOrigem(card, material) {
  const origem = card.querySelector(".card__origin");
  origem.textContent = `Coletado de: ${material.origem}`;
  origem.hidden = !material.origem;

  preencherLink(card.querySelector(".card__link--item"), urlDoItem(material), material);
  preencherLink(card.querySelector(".card__link--gather"), urlDeColeta(material), material);

  const linha = card.querySelector(".card__source");
  linha.hidden = [...linha.children].every((elemento) => elemento.hidden);
}

function preencherLink(link, url, material) {
  link.hidden = !url;
  if (!url) return;
  link.href = url;
  link.setAttribute("aria-label", `${link.textContent}: ${material.nome} (abre em nova aba)`);
}

function clonar(modelo) {
  return modelo.content.firstElementChild.cloneNode(true);
}
