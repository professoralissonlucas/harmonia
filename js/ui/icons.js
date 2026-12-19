const COR_PADRAO = "#888";
const CONTORNO = 'stroke="#1a1a1a" stroke-width="1.6" stroke-linejoin="round"';

/** Desenhos de reserva, por tipo de material (campo "desenho" em materials.js). */
const DESENHOS = {
  cogumelo: (cor) => `
    <path d="M6 21c0-8 6-13 14-13s14 5 14 13z" fill="${cor}" ${CONTORNO}/>
    <circle cx="14" cy="16" r="2" fill="#fff" opacity=".75"/>
    <circle cx="23" cy="13" r="1.6" fill="#fff" opacity=".75"/>
    <circle cx="27" cy="18" r="1.4" fill="#fff" opacity=".75"/>
    <path d="M15 21h10l-1.5 12a2 2 0 0 1-2 1.7h-3a2 2 0 0 1-2-1.7z" fill="#f1e6cf" ${CONTORNO}/>`,
  seiva: (cor) => `
    <path d="M20 4C15 13 10 19 10 25a10 10 0 0 0 20 0c0-6-5-12-10-21z" fill="${cor}" ${CONTORNO}/>
    <path d="M15 24a5 5 0 0 0 3 6" stroke="#fff" stroke-width="2" fill="none" opacity=".6" stroke-linecap="round"/>`,
  sangue: (cor) => `
    <rect x="14" y="3" width="12" height="5" rx="1.5" fill="#8b6b45" ${CONTORNO}/>
    <path d="M15 8h10v4c5 3 8 7 8 12a13 13 0 0 1-26 0c0-5 3-9 8-12z" fill="#e9eef0" ${CONTORNO}/>
    <path d="M8.5 24a11.5 11.5 0 0 0 23 0z" fill="${cor}"/>
    <circle cx="15" cy="27" r="1.8" fill="#fff" opacity=".5"/>`,
  oleo: (cor) => `
    <rect x="16" y="3" width="8" height="6" rx="1.5" fill="#8b6b45" ${CONTORNO}/>
    <path d="M16 9h8v5l7 13a6 6 0 0 1-5 9H14a6 6 0 0 1-5-9l7-13z" fill="#e9eef0" ${CONTORNO}/>
    <path d="M11.5 23h17l2.3 4.4A4.5 4.5 0 0 1 26.8 34H13.2a4.5 4.5 0 0 1-4-6.6z" fill="${cor}"/>`,
  po: (cor) => `
    <ellipse cx="20" cy="32" rx="15" ry="4" fill="#6b4f33" ${CONTORNO}/>
    <path d="M7 31c2-9 7-16 13-16s11 7 13 16z" fill="${cor}" ${CONTORNO}/>
    <circle cx="16" cy="23" r="1.3" fill="#fff" opacity=".7"/>
    <circle cx="23" cy="20" r="1" fill="#fff" opacity=".7"/>
    <circle cx="25" cy="26" r="1.2" fill="#fff" opacity=".6"/>`,
  flor: (cor) => `
    <g ${CONTORNO} fill="${cor}">
    <circle cx="20" cy="11" r="6"/>
    <circle cx="29" cy="18" r="6"/>
    <circle cx="26" cy="28" r="6"/>
    <circle cx="14" cy="28" r="6"/>
    <circle cx="11" cy="18" r="6"/>
    </g>
    <circle cx="20" cy="20" r="4.5" fill="#f6d24a" ${CONTORNO}/>`,
  folha: (cor) => `
    <path d="M7 33C7 16 18 6 34 6c0 16-10 27-27 27z" fill="${cor}" ${CONTORNO}/>
    <path d="M8 32L28 12" stroke="#1a1a1a" stroke-width="1.6"/>
    <path d="M15 25l-1-7M21 19l-1-6M18 22l7 0M24 16l6 0" stroke="#1a1a1a" stroke-width="1.2" opacity=".6"/>`,
  madeira: (cor) => `
    <rect x="5" y="13" width="26" height="14" rx="3" fill="${cor}" ${CONTORNO}/>
    <ellipse cx="31" cy="20" rx="5" ry="7" fill="#d9b98a" ${CONTORNO}/>
    <ellipse cx="31" cy="20" rx="2.2" ry="3.2" fill="none" stroke="#8b6b45" stroke-width="1.2"/>
    <path d="M9 17h12M11 23h14" stroke="#1a1a1a" stroke-width="1.2" opacity=".5"/>`,
  agua: () => `
    <path d="M20 4C15 13 10 19 10 25a10 10 0 0 0 20 0c0-6-5-12-10-21z" fill="#6cc3f0" ${CONTORNO}/>
    <path d="M15 24a5 5 0 0 0 3 6" stroke="#fff" stroke-width="2" fill="none" opacity=".8" stroke-linecap="round"/>`,
  frasco: () => `
    <rect x="16" y="3" width="8" height="5" rx="1.5" fill="#8b6b45" ${CONTORNO}/>
    <path d="M15 8h10v26a5 5 0 0 1-10 0z" fill="#e9eef0" ${CONTORNO}/>
    <path d="M16.2 18h7.6v16a3.8 3.8 0 0 1-7.6 0z" fill="#8fd3f4"/>`,
  pocao: () => `
    <rect x="16" y="3" width="8" height="5" rx="1.5" fill="#8b6b45" ${CONTORNO}/>
    <path d="M16 8h8v5a11 11 0 1 1-8 0z" fill="#e9eef0" ${CONTORNO}/>
    <path d="M9.6 24a10.4 10.4 0 0 0 20.8 0z" fill="#e03a3a"/>`,
  gema: () => `
    <path d="M20 4l13 11-13 21L7 15z" fill="#a974f2" ${CONTORNO}/>
    <path d="M7 15h26M20 4l-5 11 5 21 5-21z" fill="none" stroke="#1a1a1a" stroke-width="1.2" opacity=".6"/>
    <path d="M13 13l3-4" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>`,
  orbe: () => `
    <circle cx="20" cy="20" r="14" fill="#3fbf6a" ${CONTORNO}/>
    <path d="M20 10c-5 4-6 10-2 18M20 10c5 4 6 10 2 18" fill="none" stroke="#e8ffe9" stroke-width="1.6" opacity=".8"/>
    <circle cx="14" cy="14" r="3" fill="#fff" opacity=".55"/>`,
};

/**
 * Ícone oficial, quando houver arquivo; senão, o desenho de reserva.
 * Se a imagem falhar ao carregar, ela é trocada pelo desenho.
 */
export function criarIcone(material) {
  if (!material.icone) return criarDesenho(material);

  const imagem = document.createElement("img");
  imagem.width = 44;
  imagem.height = 44;
  imagem.loading = "lazy";
  imagem.alt = `Ícone de ${material.nome}`;
  imagem.onerror = () => imagem.replaceWith(criarDesenho(material));
  imagem.src = material.icone;
  return imagem;
}

function criarDesenho({ desenho, cor }) {
  const modelo = document.createElement("template");
  const formas = DESENHOS[desenho](cor ?? COR_PADRAO);
  modelo.innerHTML = `<svg viewBox="0 0 40 40" aria-hidden="true">${formas}</svg>`;
  return modelo.content.firstElementChild;
}
