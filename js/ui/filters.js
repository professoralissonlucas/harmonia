import { normalizarTexto } from "../utils/format.js";

const TEMPO_PARA_CONFIRMAR_MS = 3000;

/**
 * Liga a busca e os botões Todos / Faltando / Tenho.
 * Devolve a função que diz se um material deve aparecer.
 */
export function iniciarFiltros({ estaPronto, aoMudar }) {
  const campoBusca = document.getElementById("busca");
  const botoes = [...document.querySelectorAll("[data-filtro]")];
  let filtro = "todos";
  let busca = "";

  campoBusca.addEventListener("input", () => {
    busca = normalizarTexto(campoBusca.value);
    aoMudar();
  });

  for (const botao of botoes) {
    botao.addEventListener("click", () => {
      filtro = botao.dataset.filtro;
      for (const outro of botoes) outro.setAttribute("aria-pressed", String(outro === botao));
      aoMudar();
    });
  }

  return function estaVisivel(material) {
    if (!normalizarTexto(material.nome).includes(busca)) return false;
    if (filtro === "todos") return true;
    return (filtro === "tenho") === estaPronto(material);
  };
}

/** "Desmarcar tudo" só age no segundo clique, dentro de 3 segundos. */
export function iniciarBotaoLimpar({ aoConfirmar }) {
  const botao = document.getElementById("limpar");
  const textoOriginal = botao.textContent;
  let temporizador = null;

  function cancelar() {
    clearTimeout(temporizador);
    temporizador = null;
    botao.textContent = textoOriginal;
    botao.classList.remove("is-confirming");
  }

  botao.addEventListener("click", () => {
    if (temporizador !== null) {
      cancelar();
      aoConfirmar();
      return;
    }
    temporizador = setTimeout(cancelar, TEMPO_PARA_CONFIRMAR_MS);
    botao.textContent = "Clique de novo para confirmar";
    botao.classList.add("is-confirming");
  });
}
