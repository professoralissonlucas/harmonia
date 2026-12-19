import { formatarNumero, formatarPrataCurta } from "../utils/format.js";

/** Atualiza os contadores e a barra de progresso do cabeçalho. */
export function atualizarResumo({ prontos, total, custoTotal, custoFaltando, fracaoCoberta }) {
  const porcentagem = fracaoCoberta * 100;

  escrever("resumo-prontos", `${prontos} / ${total}`);
  escrever("resumo-faltando", formatarPrataCurta(custoFaltando));
  escrever("resumo-total", formatarPrataCurta(custoTotal));
  escrever(
    "progresso-texto",
    `${formatarNumero(porcentagem, 1)}% do valor já coberto · falta ${formatarNumero(custoFaltando)} de prata`,
  );
  document.getElementById("progresso").setAttribute("aria-valuenow", porcentagem.toFixed(1));
  document.getElementById("progresso-barra").style.width = `${porcentagem.toFixed(1)}%`;
}

function escrever(id, texto) {
  document.getElementById(id).textContent = texto;
}
