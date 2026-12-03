/** Affiche un prix en FCFA, ou un texte de repli si le prix est absent. */
export const formaterPrix = (prix) =>
  typeof prix === "number" ? `${prix} FCFA` : "Prix non communiqué";

/** Résume un livre sur une ligne. */
export const formaterLivre = ({ id, titre, auteur, annee, prix, disponible }) =>
  `#${id} ${titre} - ${auteur} (${annee}) | ${formaterPrix(prix)} | ${
    disponible ? "Disponible" : "Emprunté"
  }`;
