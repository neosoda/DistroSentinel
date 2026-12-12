# Architecture

## Composants
- `src/data/rawDistros.ts` : catalogue TypeScript statique (RawDistro) ; `constants.ts` : liens, logos, couleurs.
- `src/domain/enrichment.ts` : familles, niveaux, tags et présentation dérivés; `filter.ts` : recherche/filtres/tri; `recommend.ts` : classement déterministe, sans IA.
- `src/store/state.ts` : état et abonnements; favoris et thème dans localStorage.
- `src/ui/` : rendu, événements, détails, comparaison (2–4 entrées), conseiller et animations; `src/main.ts` : assemblage.
- `src/utils/export.ts` : téléchargement local JSON/CSV; `csv.ts` : sérialisation des cellules.
- Vite compile les assets; Nginx les sert sur 3000 dans une image Docker multi-stage.

Flux : catalogue → enrichissement → état et filtrage → rendu/exports. Les préférences du conseiller sont locales. Aucun backend, compte utilisateur ou stockage serveur prévu dans le dépôt. Fonts/logos externes et DistroSea sont des dépendances de disponibilité tierces; l'interface doit rester utilisable sans ces ressources. Les tags et niveaux sont heuristiques et ne constituent pas une certification.

Les frontières sont documentées; leur respect complet reste à vérifier. Ne pas introduire de service supplémentaire sans exigence réelle.
