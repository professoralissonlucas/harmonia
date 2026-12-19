const UM_MILHAO = 1e6;
const UM_BILHAO = 1e9;

/** 1234567 → "1.234.567" */
export function formatarNumero(valor, casasDecimais) {
  return valor.toLocaleString("pt-BR", { maximumFractionDigits: casasDecimais });
}

/** 1234567 → "1,2 mi"; 19083188152 → "19,08 bi" */
export function formatarPrataCurta(valor) {
  if (valor >= UM_BILHAO) return `${formatarNumero(valor / UM_BILHAO, 2)} bi`;
  if (valor >= UM_MILHAO) return `${formatarNumero(valor / UM_MILHAO, 1)} mi`;
  return formatarNumero(valor);
}

/** Remove acentos e maiúsculas, para que "oleo" encontre "Óleo". */
export function normalizarTexto(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}
