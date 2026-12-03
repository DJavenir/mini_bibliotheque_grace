# Mini-bibliothèque - Module de données (ISTILE, Leçon 2)

## Objectif

Module JavaScript (ES modules) qui simule une API de livres : chargement
asynchrone, recherche, filtre, CRUD immuable, validation, statistiques.

## Prérequis

Node.js LTS (verifier : node -v).

## Installation et lancement

    npm start           # démonstration complète
    npm run verify      # 8 contrôles automatiques

## Architecture - data/ : jeu de données initial - services/ : API simulée (getLivres, getLivreParId) et fonctions pures - utils/ : format, statistiques, validation - index.js : scénario de démonstration

## Choix techniques - Fonctions pures : jamais de mutation (spread, map, filter). - Erreurs : promesses rejetées + try/catch ; états CHARGEMENT / SUCCES /

ERREUR identiques à ceux d'une interface React. - Recherche insensible aux accents (normalize NFD).

## Limites connues - Données en mémoire : aucune persistance. - Réseau simulé par setTimeout (pas de vrai fetch). - Validation limitée à 4 champs.

## Suite

Semaine 10 : remplacer la simulation par un vrai fetch vers une API.
