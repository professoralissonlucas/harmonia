import { CATEGORIAS, MATERIAIS } from "./data/materials.js";
import { criarProgresso } from "./state/progress.js";
import { carregarProgresso, salvarProgresso } from "./state/storage.js";
import { iniciarBotaoLimpar, iniciarFiltros } from "./ui/filters.js";
import { criarLista } from "./ui/render.js";
import { atualizarResumo } from "./ui/summary.js";

const progresso = criarProgresso(MATERIAIS, {
  carregar: carregarProgresso,
  salvar: salvarProgresso,
});

const estaVisivel = iniciarFiltros({
  estaPronto: progresso.estaPronto,
  aoMudar: () => lista.renderizar(),
});

const lista = criarLista({
  categorias: CATEGORIAS,
  materiais: MATERIAIS,
  progresso,
  estaVisivel,
  aoAlterar: () => atualizarResumo(progresso.resumir()),
});

iniciarBotaoLimpar({
  aoConfirmar() {
    progresso.limpar();
    lista.renderizar();
    atualizarResumo(progresso.resumir());
  },
});

lista.renderizar();
atualizarResumo(progresso.resumir());
