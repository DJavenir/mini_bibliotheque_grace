/**
 * Valide les données d'un livre avant ajout.
 * @returns {string[]} la liste des messages d'erreur (vide si tout est valide)
 */
export function validerLivre({ titre, auteur, annee, prix } = {}) {
  const erreurs = [];
  const anneeMax = new Date().getFullYear();

  if (!titre?.trim()) erreurs.push("Le titre est obligatoire.");
  if (!auteur?.trim()) erreurs.push("L'auteur est obligatoire.");
  if (!Number.isInteger(annee) || annee < 1000 || annee > anneeMax) {
    erreurs.push(`L'année doit être un entier entre 1000 et ${anneeMax}.`);
  }
  if (
    prix !== undefined &&
    prix !== null &&
    (typeof prix !== "number" || prix < 0)
  ) {
    erreurs.push("Le prix doit être un nombre positif.");
  }
  return erreurs;
}
