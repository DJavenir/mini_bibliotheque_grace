import { livres as donneesInitiales } from "../data/livres.js";

const attendre = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// ---------- Partie asynchrone : simulation d'une API ----------

/**
 * Simule GET /livres : renvoie une copie des livres après un délai.
 * @param {{delai?:number, echec?:boolean}} options
 */
export async function getLivres({ delai = 150, echec = false } = {}) {
  await attendre(delai);
  if (echec) {
    throw new Error("Service indisponible (erreur 503 simulée)");
  }
  return donneesInitiales.map((livre) => ({ ...livre }));
}

/** Simule GET /livres/:id ; rejette la promesse si le livre n'existe pas. */
export async function getLivreParId(id, options = {}) {
  const liste = await getLivres(options);
  const livre = liste.find((l) => l.id === id);
  if (!livre) {
    throw new Error(`Livre #${id} introuvable (erreur 404 simulée)`);
  }
  return livre;
}

// ---------- Partie synchrone : fonctions pures (ne modifient jamais l'entrée) ----------

const normaliser = (texte) =>
  texte
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

/** Recherche insensible à la casse et aux accents (titre ou auteur). */
export function rechercherLivres(liste, terme) {
  const t = normaliser(terme.trim());
  if (t === "") return liste;
  return liste.filter(
    (l) => normaliser(l.titre).includes(t) || normaliser(l.auteur).includes(t),
  );
}

export const filtrerParCategorie = (liste, categorie) =>
  categorie === "Toutes"
    ? liste
    : liste.filter((l) => l.categorie === categorie);

/** Ajoute un livre : id automatique, valeurs par défaut, nouvelle liste. */
export function ajouterLivre(liste, nouveau) {
  const prochainId = liste.reduce((max, l) => Math.max(max, l.id), 0) + 1;
  return [
    ...liste,
    { disponible: true, prix: null, ...nouveau, id: prochainId },
  ];
}

export const modifierLivre = (liste, id, changements) =>
  liste.map((l) => (l.id === id ? { ...l, ...changements, id } : l));

export const supprimerLivre = (liste, id) => liste.filter((l) => l.id !== id);
