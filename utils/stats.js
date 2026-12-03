/**
 * Calcule les statistiques d'une liste de livres.
 * @param {Array} livres
 * @returns {{total:number, disponibles:number, prixMoyen:number,
 *            parCategorie:Object, plusAncien:Object|null}}
 */
export function calculerStatistiques(livres) {
  if (livres.length === 0) {
    return {
      total: 0,
      disponibles: 0,
      prixMoyen: 0,
      parCategorie: {},
      plusAncien: null,
    };
  }

  const avecPrix = livres.filter((l) => typeof l.prix === "number");
  const sommePrix = avecPrix.reduce((somme, l) => somme + l.prix, 0);
  return {
    total: livres.length,
    disponibles: livres.filter((l) => l.disponible).length,
    prixMoyen:
      avecPrix.length > 0 ? Math.round(sommePrix / avecPrix.length) : 0,
    parCategorie: livres.reduce(
      (acc, { categorie }) => ({
        ...acc,
        [categorie]: (acc[categorie] ?? 0) + 1,
      }),
      {},
    ),
    plusAncien: livres.reduce((min, l) => (l.annee < min.annee ? l : min)),
  };
}
