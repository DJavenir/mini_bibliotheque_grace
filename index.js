/**
 * Mini-bibliothèque ISTILE - Leçon 2 : JavaScript moderne pour React
 * Lancement : npm start   (ou : node index.js)
 */
import {
  getLivres,
  getLivreParId,
  rechercherLivres,
  filtrerParCategorie,
  ajouterLivre,
  modifierLivre,
  supprimerLivre,
} from "./services/livreService.js";
import { calculerStatistiques } from "./utils/stats.js";
import { formaterLivre } from "./utils/format.js";
import { validerLivre } from "./utils/validation.js";

const section = (texte) => console.log(`\n=== ${texte} ===`);

/** Charge les livres en affichant les trois états : chargement, succès, erreur. */
async function chargerAvecEtats(options) {
  console.log("[CHARGEMENT] Récupération du catalogue...");
  try {
    const livres = await getLivres(options);
    console.log(`[SUCCÈS] ${livres.length} livres chargés`);
    return livres;
  } catch (erreur) {
    console.log(`[ERREUR] ${erreur.message}`);
    return [];
  }
}

async function main() {
  section("1. Chargement : échec simulé, puis nouvel essai");
  await chargerAvecEtats({ echec: true });
  let livres = await chargerAvecEtats();

  section("2. Recherche et filtre");
  console.log(
    "Recherche 'kourouma' :",
    rechercherLivres(livres, "kourouma").map((l) => l.titre),
  );
  console.log(
    "Recherche 'ambigue'  :",
    rechercherLivres(livres, "ambigue").map((l) => l.titre),
  );
  console.log(
    "Catégorie Poésie     :",
    filtrerParCategorie(livres, "Poésie").map((l) => l.titre),
  );

  section("3. Détail d'un livre (succès puis erreur 404)");
  try {
    console.log(formaterLivre(await getLivreParId(4)));
    await getLivreParId(99);
  } catch (erreur) {
    console.log(`[ERREUR] ${erreur.message}`);
  }

  section("4. Ajout avec validation");
  const brouillon = {
    titre: "  ",
    auteur: "Bernard Dadié",
    annee: 1955,
    prix: -10,
  };
  console.log("Brouillon invalide :", validerLivre(brouillon));
  const valide = {
    titre: "Le Pagne noir",
    auteur: "Bernard Dadié",
    annee: 1955,
    categorie: "Conte",
    prix: 2900,
  };
  console.log("Livre valide       :", validerLivre(valide).length === 0);

  const avant = livres;
  livres = ajouterLivre(livres, valide);
  livres = modifierLivre(livres, 3, { disponible: true });
  livres = supprimerLivre(livres, 2);
  console.log(
    `Avant : ${avant.length} livres | Après : ${livres.length} livres`,
  );
  console.log(
    "Liste d'origine non modifiée :",
    avant.length === 8 && avant[2].disponible === false,
  );

  section("5. Statistiques");
  const stats = calculerStatistiques(livres);
  console.log(`Total ${stats.total} | Disponibles ${stats.disponibles} | Prix moyen 
${stats.prixMoyen} FCFA`);
  console.log("Par catégorie :", stats.parCategorie);
  console.log("Le plus ancien :", formaterLivre(stats.plusAncien));
}

main();
