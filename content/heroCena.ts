/**
 * Camadas da imagem 3D da Hero (recortadas da ilustração original).
 * x, y, w, h em porcentagem da cena; z = profundidade em px no giro; anim = animação no hover.
 * Para trocar a ilustração é preciso refazer o recorte das camadas.
 */
export type CamadaCena = {
  id: string;
  grupo: "grafico" | "perfil" | "lista" | "pessoas" | "centro" | "alvo";
  papel: string;
  anim: "varrer" | "desenhar" | "crescer" | "respirar" | "digitar" | "marcar" | "pular" | "cair" | "pulsar" | "girarLuz" | "onda";
  ordem: number;
  z: number;
  x: number;
  y: number;
  w: number;
  h: number;
};

export const CENA_PROPORCAO = "1390 / 1265";

export const camadasCena: CamadaCena[] = [
  { id: "alvo", grupo: "alvo", papel: "alvo", anim: "onda", ordem: 0, z: 10, x: 32.302, y: 78.103, w: 35.324, h: 20.395 },
  { id: "centro-funil", grupo: "centro", papel: "funil", anim: "girarLuz", ordem: 0, z: 40, x: 33.237, y: 28.458, w: 33.597, h: 36.364 },
  { id: "centro-pedestal", grupo: "centro", papel: "pedestal", anim: "pulsar", ordem: 0, z: 30, x: 39.353, y: 64.822, w: 21.367, h: 11.462 },
  { id: "grafico-base", grupo: "grafico", papel: "cartao", anim: "varrer", ordem: 0, z: -40, x: 66.978, y: 1.423, w: 31.655, h: 42.688 },
  { id: "perfil-base", grupo: "perfil", papel: "cartao", anim: "varrer", ordem: 0, z: -50, x: 1.367, y: 8.775, w: 27.626, h: 34.15 },
  { id: "lista-base", grupo: "lista", papel: "cartao", anim: "varrer", ordem: 0, z: -10, x: 66.691, y: 43.557, w: 29.712, h: 41.739 },
  { id: "pessoas-base", grupo: "pessoas", papel: "cartao", anim: "varrer", ordem: 0, z: -20, x: 3.813, y: 44.98, w: 29.353, h: 38.893 },
  { id: "grafico-0", grupo: "grafico", papel: "linha", anim: "desenhar", ordem: 0, z: -30, x: 70.36, y: 12.253, w: 24.101, h: 15.336 },
  { id: "grafico-1", grupo: "grafico", papel: "barra", anim: "crescer", ordem: 0, z: -30, x: 71.942, y: 28.696, w: 4.388, h: 7.036 },
  { id: "grafico-2", grupo: "grafico", papel: "barra", anim: "crescer", ordem: 1, z: -30, x: 77.554, y: 25.375, w: 4.676, h: 12.016 },
  { id: "grafico-3", grupo: "grafico", papel: "barra", anim: "crescer", ordem: 2, z: -30, x: 83.741, y: 24.98, w: 4.532, h: 13.992 },
  { id: "grafico-4", grupo: "grafico", papel: "barra", anim: "crescer", ordem: 3, z: -30, x: 89.64, y: 20.0, w: 4.82, h: 20.632 },
  { id: "perfil-0", grupo: "perfil", papel: "cabeça", anim: "respirar", ordem: 0, z: -40, x: 7.986, y: 18.103, w: 7.05, h: 8.458 },
  { id: "perfil-1", grupo: "perfil", papel: "corpo", anim: "respirar", ordem: 1, z: -40, x: 5.827, y: 26.561, w: 11.295, h: 10.119 },
  { id: "perfil-2", grupo: "perfil", papel: "linha", anim: "digitar", ordem: 0, z: -40, x: 17.842, y: 17.233, w: 8.705, h: 4.664 },
  { id: "perfil-3", grupo: "perfil", papel: "linha", anim: "digitar", ordem: 1, z: -40, x: 17.842, y: 22.53, w: 8.921, h: 4.585 },
  { id: "perfil-4", grupo: "perfil", papel: "linha", anim: "digitar", ordem: 2, z: -40, x: 17.842, y: 27.589, w: 8.921, h: 4.664 },
  { id: "lista-0", grupo: "lista", papel: "caixa", anim: "marcar", ordem: 0, z: 0, x: 71.295, y: 50.04, w: 6.978, h: 9.17 },
  { id: "lista-1", grupo: "lista", papel: "caixa", anim: "marcar", ordem: 1, z: 0, x: 71.295, y: 59.13, w: 7.194, h: 8.854 },
  { id: "lista-2", grupo: "lista", papel: "caixa", anim: "marcar", ordem: 2, z: 0, x: 71.295, y: 67.905, w: 6.906, h: 8.775 },
  { id: "lista-3", grupo: "lista", papel: "linha", anim: "digitar", ordem: 0, z: 0, x: 79.209, y: 54.15, w: 12.59, h: 6.324 },
  { id: "lista-4", grupo: "lista", papel: "linha", anim: "digitar", ordem: 1, z: 0, x: 79.209, y: 62.846, w: 12.518, h: 6.403 },
  { id: "lista-5", grupo: "lista", papel: "linha", anim: "digitar", ordem: 2, z: 0, x: 79.209, y: 71.542, w: 12.518, h: 6.403 },
  { id: "pessoas-0", grupo: "pessoas", papel: "cabeça", anim: "pular", ordem: 0, z: -10, x: 9.424, y: 58.893, w: 5.18, h: 6.64 },
  { id: "pessoas-1", grupo: "pessoas", papel: "barra", anim: "crescer", ordem: 0, z: -10, x: 9.209, y: 66.719, w: 5.612, h: 11.937 },
  { id: "pessoas-2", grupo: "pessoas", papel: "barra", anim: "crescer", ordem: 1, z: -10, x: 16.691, y: 62.372, w: 5.54, h: 13.992 },
  { id: "pessoas-3", grupo: "pessoas", papel: "cabeça", anim: "pular", ordem: 1, z: -10, x: 16.906, y: 54.941, w: 5.18, h: 6.482 },
  { id: "pessoas-4", grupo: "pessoas", papel: "cabeça", anim: "pular", ordem: 2, z: -10, x: 24.245, y: 52.332, w: 5.18, h: 6.245 },
  { id: "pessoas-5", grupo: "pessoas", papel: "barra", anim: "crescer", ordem: 2, z: -10, x: 24.173, y: 59.605, w: 5.396, h: 14.545 },
  { id: "centro-moeda", grupo: "centro", papel: "moeda", anim: "cair", ordem: 0, z: 90, x: 41.367, y: 12.727, w: 17.41, h: 20.395 },
];
