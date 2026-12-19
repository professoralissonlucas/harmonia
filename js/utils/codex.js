const URL_BASE = "https://bdocodex.com/pt";

/** Página do item, ou null se o ID ainda não for conhecido. */
export function urlDoItem({ codexItemId }) {
  return codexItemId ? `${URL_BASE}/item/${codexItemId}/` : null;
}

/** Página com o mapa de onde coletar, ou null se não houver. */
export function urlDeColeta({ codexGatherableId }) {
  return codexGatherableId ? `${URL_BASE}/gatherable/${codexGatherableId}/` : null;
}
