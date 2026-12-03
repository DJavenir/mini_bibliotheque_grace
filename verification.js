/** Contrôles automatiques minimalistes (avant de découvrir Vitest, semaine 14). */
import assert from "node:assert/strict";
import { livres } from "./data/livres.js";
import {
  getLivreParId,
  rechercherLivres,
  ajouterLivre,
  modifierLivre,
  supprimerLivre,
} from "./services/livreService.js";
import { calculerStatistiques } from "./utils/stats.js";
import { validerLivre } from "./utils/validation.js";

let reussis = 0;
async function controle(nom, fn) {
  try {
    await fn();
    reussis++;
    console.log(`OK     ${nom}`);
  } catch (erreur) {
    console.log(`ECHEC  ${nom} -> ${erreur.message}`);
    process.exitCode = 1;
  }
}

await controle("recherche insensible aux accents", () => {
  assert.equal(rechercherLivres(livres, "AMBIGUE").length, 1);
});
await controle("recherche vide renvoie tout", () => {
  assert.equal(rechercherLivres(livres, "  ").length, livres.length);
});
await controle("ajout : id suivant et liste d'origine intacte", () => {
  const nv = ajouterLivre(livres, { titre: "T", auteur: "A", annee: 2000 });
  assert.equal(nv.at(-1).id, 9);
  assert.equal(livres.length, 8);
});
await controle("modification : seule la cible change", () => {
  const nv = modifierLivre(livres, 3, { disponible: true });
  assert.equal(nv[2].disponible, true);
  assert.equal(livres[2].disponible, false);
});
await controle("suppression", () => {
  assert.equal(
    supprimerLivre(livres, 2).some((l) => l.id === 2),
    false,
  );
});
await controle("statistiques : prix moyen sans les prix absents", () => {
  assert.equal(calculerStatistiques(livres).prixMoyen, 3457);
});
await controle("validation : champs obligatoires", () => {
  assert.equal(validerLivre({}).length, 3);
});
await controle("livre introuvable : promesse rejetée", async () => {
  await assert.rejects(() => getLivreParId(99, { delai: 0 }), /introuvable/);
});

console.log(`\n${reussis} contrôles réussis sur 8`);
