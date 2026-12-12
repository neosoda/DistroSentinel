# Exigences existantes et traçabilité

Périmètre observé dans le dépôt au 12/12/2026. Aucune exigence métier nouvelle. Les références indiquent les tests existants ou proposés; la réussite doit être attestée sur le commit candidat.

| ID | Exigence / critère d'acceptation | Implémentation | Validation |
|---|---|---|---|
| DS-01 | Catalogue: noms uniques, champs requis et liens valides syntaxiquement | data, enrichment | validate-catalogue, catalogue.test |
| DS-02 | Recherche tolérante à la casse/accents, filtre combiné, tri et pagination | filter, helpers, render | quality.test, integration/catalogue-flow.test, ui-smoke; couverture exhaustive non revendiquée |
| DS-03 | Afficher fiches, forces et limites sans fabriquer de valeurs | enrichment, UI | catalogue.test, ui-smoke |
| DS-04 | Favoris et thème enregistrés localement | store, events | ui-smoke, y compris rechargement et persistance |
| DS-05 | Comparer 2–4 systèmes sélectionnés | decision | ui-smoke, y compris sélection maximale de quatre |
| DS-06 | Recommandation déterministe selon profil, sans projet identifié arrêté/inactif | recommend, decision | recommend.test, ui-smoke |
| DS-07 | Export JSON/CSV avec périmètre choisi et données échappées | export, csv | csv.test, ui-smoke, exports complet et filtré |
| DS-08 | Interface tablette/mobile sans débordement, navigation clavier et reduced motion | UI, CSS | ui-smoke; accessibilité exhaustive non mesurée |
| DS-09 | Téléchargement et essai via liens externes | constants, Card, main | validation syntaxique; disponibilité/source à vérifier |
| DS-10 | Build reproductible depuis le lock, service statique et sonde Docker | Dockerfile, nginx, quality.yml | recette CI conteneur, scan image et budget bundle; Coolify/rollback à vérifier |

Les extensions de tests du second lot doivent être validées sur son SHA, indépendamment de la CI verte du premier lot.

- DS-02 : recherche multi-termes, nom exact prioritaire, pas de rapprochement de lettres éparses (quality.test, integration).
- DS-03 : fiche complète depuis liste et cartes, maintenance visible (ui-smoke).
- DS-06 : usage correspondant obligatoire, aucun niveau Expert proposé à un débutant, exclusion outils et entrées historiques (recommend.test, integration).

- DS-02/DS-06 : priorité au niveau de difficulté déclaré lorsque reconnu; tests d’intégration sur les systèmes avancés, les filtres et le conseiller.
