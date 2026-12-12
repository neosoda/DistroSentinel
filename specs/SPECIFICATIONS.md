# Exigences existantes et traçabilité

Périmètre observé dans le dépôt au 12/12/2026. Aucune exigence métier nouvelle. Les références indiquent les tests existants ou proposés; la réussite doit être attestée sur le commit candidat.

| ID | Exigence / critère d'acceptation | Implémentation | Validation |
|---|---|---|---|
| DS-01 | Catalogue: noms uniques, champs requis et liens valides syntaxiquement | data, enrichment | validate-catalogue, catalogue.test |
| DS-02 | Recherche tolérante à la casse/accents, filtre combiné, tri et pagination | filter, helpers, render | quality.test, ui-smoke; combinaisons restantes à couvrir |
| DS-03 | Afficher fiches, forces et limites sans fabriquer de valeurs | enrichment, UI | catalogue.test, ui-smoke |
| DS-04 | Favoris et thème enregistrés localement | store, events | ui-smoke; persistance favoris à compléter |
| DS-05 | Comparer 2–4 systèmes sélectionnés | decision | ui-smoke; limite haute à compléter |
| DS-06 | Recommandation déterministe selon profil | recommend, decision | recommend.test, ui-smoke |
| DS-07 | Export JSON/CSV avec périmètre choisi et données échappées | export, csv | csv.test, ui-smoke; filtré à compléter |
| DS-08 | Interface tablette/mobile sans débordement, navigation clavier et reduced motion | UI, CSS | ui-smoke; accessibilité exhaustive non mesurée |
| DS-09 | Téléchargement et essai via liens externes | constants, Card, main | validation syntaxique; disponibilité/source à vérifier |
| DS-10 | Build reproductible depuis le lock, service statique et sonde Docker | Dockerfile, nginx, quality.yml | recette CI conteneur; Coolify/rollback à vérifier |
