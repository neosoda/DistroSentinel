# Qualification par critère — 12 décembre 2026

Référentiel : [criteria.ts](https://github.com/neosoda/SentinelCommander/blob/d0c51f7b9f7c9dfdac95070b231b433e7291d20d/src/lib/maturity/criteria.ts), 42 identifiants récupérés du code réel SentinelCommander au commit `d0c51f7`. Évaluation indépendante du rapport initial déclaré (27,41 %, 42,11 %, AT_RISK, NO_GO). Export intégral du 12 décembre inaccessible : impossible de garantir que toutes les évaluations historiques et pondérations du projet correspondent à cette version. Il ne s'agit pas d'une réécriture du score moteur.

Preuve commune : [CI main 48973923618](https://github.com/neosoda/DistroSentinel/actions/runs/48973923618), commit [fd86b90](https://github.com/neosoda/DistroSentinel/commit/fd86b90df7a6f97d8aa7215a33ec37658794a3af). Preuve complémentaire du second lot : [CI candidat 48974773374](https://github.com/neosoda/DistroSentinel/actions/runs/48974773374), commit `fb0568b` (14 tests unitaires, 5 intégration, Playwright, build et healthcheck Docker, audit npm 0 et Trivy runtime 0 HIGH/CRITICAL). Les fichiers cités sont ceux du dépôt; les preuves portent sur les SHA indiqués. Statuts: VALIDATED = preuve disponible dans le périmètre indiqué; PARTIAL = preuves incomplètes; UNVERIFIED = absence de preuve; NOT_IMPLEMENTED = contrôle absent; NOT_APPLICABLE = justification liée à l'architecture réelle, sous réserve de configuration externe. Verdict opérationnel: NO_GO pour qualification production complète, non pour indisponibilité affirmée.

| Critère exact | Statut | Preuve et limite | Date |
|---|---|---|---|
| `spec_coverage.spec_exists` | VALIDATED | specs/SPECIFICATIONS.md : 10 exigences et critères. | 2026-12-12 |
| `spec_coverage.requirements_traced` | VALIDATED | specs/SPECIFICATIONS.md : traçabilité code/tests; couverture d'exécution partielle signalée. | 2026-12-12 |
| `spec_coverage.doc_impl_consistency` | PARTIAL | README, guides, architecture et code des parcours essentiels; revue exhaustive et Coolify manquants. | 2026-12-12 |
| `features.core_working` | VALIDATED | CI main : catalogue, recherche, favoris, comparaison, conseiller, exports, thèmes. | 2026-12-12 |
| `features.no_mocked_essentials` | PARTIAL | src/main.ts, domain, data : fonctions locales effectives; catalogue et liens tiers non vérifiés intégralement; délai cosmétique retiré et smoke candidat réussi. | 2026-12-12 |
| `features.acceptance_met` | PARTIAL | specs/SPECIFICATIONS.md et CI main; données, accessibilité et exploitation à compléter. | 2026-12-12 |
| `code_quality.lint_clean` | NOT_IMPLEMENTED | tsconfig strict/noUnused et typecheck passent; aucun lint dédié. | 2026-12-12 |
| `code_quality.no_critical_dead_code` | PARTIAL | tsconfig noUnusedLocals/noUnusedParameters; audit branches et enrich.py non terminé. | 2026-12-12 |
| `code_quality.typed_strict` | PARTIAL | tsconfig strict et CI typecheck verts; revues systématiques non prouvées. | 2026-12-12 |
| `architecture.documented` | VALIDATED | docs/ARCHITECTURE.md et README. | 2026-12-12 |
| `architecture.boundaries` | PARTIAL | src/data, domain, store, ui, utils; séparation observée, couplages DOM/store et audit complet restant. | 2026-12-12 |
| `maintainability.debt_controlled` | PARTIAL | AGENTS.md, CHANGELOG, backlog qualification; inventaire exhaustif non établi. | 2026-12-12 |
| `maintainability.deps_fresh` | VALIDATED | package-lock : Vite 8.4.2, PostCSS 8.5.35, nanoid 3.3.20, source-map-js 1.3.0, Playwright 1.66.0; audit 0. Fraîcheur absolue non garantie. | 2026-12-12 |
| `tests.ci_green` | VALIDATED | CI main 48973923618 réussie sur fd86b90. | 2026-12-12 |
| `tests.unit` | VALIDATED | CI main : 14 tests réussis. | 2026-12-12 |
| `tests.integration` | VALIDATED | 5/5 tests réels dans tests/integration, CI 48974773374; filtres, familles et exclusion des projets arrêtés du conseiller. | 2026-12-12 |
| `tests.e2e` | VALIDATED | CI 48974773374, scripts/ui-smoke.mjs : exports, persistance, comparaison limitée, responsive, conseiller. | 2026-12-12 |
| `security.no_critical_open_alerts` | UNVERIFIED | 13 alertes déclarées; détails et scanners GitHub non accessibles. | 2026-12-12 |
| `security.deps_not_vulnerable` | VALIDATED | npm ci et audit sur main : 0 vulnérabilité npm; limite au lock et aux avis npm. Image et alertes GitHub séparées. | 2026-12-12 |
| `security.secrets_handled` | UNVERIFIED | Aucun secret runtime nécessaire; secret scanning/historique Git et paramètres Coolify non accessibles. | 2026-12-12 |
| `security.authz` | NOT_APPLICABLE | Application publique statique sans comptes, API ou ressources privées; contrôle proxy distinct. | 2026-12-12 |
| `ux.responsive` | VALIDATED | Smoke main 1440, 768, 390 px, débordements cartes/liste. | 2026-12-12 |
| `ux.accessible` | PARTIAL | Clavier, Escape, reduced motion, ARIA testés; contraste, lecteurs d'écran et WCAG complets non prouvés. | 2026-12-12 |
| `ux.states_handled` | PARTIAL | Smoke recherche vide/aucun résultat et ressources externes bloquées; erreurs complètes non testées. | 2026-12-12 |
| `performance.acceptable` | PARTIAL | CI 48974773374 : JS 31 015 / 50 000 octets gzip, CSS 9 190 / 20 000; budgets bloquants verts. Métriques navigateur/prod à mesurer. | 2026-12-12 |
| `performance.observability` | PARTIAL | Logs Nginx et healthcheck éprouvé en CI; métriques/alertes et logs Coolify non vérifiés. | 2026-12-12 |
| `documentation.readme` | VALIDATED | README actualisé, commandes et liens docs. | 2026-12-12 |
| `documentation.changelog` | VALIDATED | CHANGELOG créé, historique chantier; pas de reconstruction fictive. | 2026-12-12 |
| `documentation.user_admin_docs` | VALIDATED | docs/USER-GUIDE.md, DEPLOYMENT.md, SECURITY.md. | 2026-12-12 |
| `cicd.pipeline_full` | PARTIAL | CI 48974773374 : typecheck, unitaires, intégration, build, budgets, audit npm, navigateur, conteneur et Trivy; lint dédié absent. | 2026-12-12 |
| `cicd.security_scan` | VALIDATED | CI 48974773374 : audit npm 0 et scan Trivy du runtime 0 HIGH/CRITICAL, bloquants; secret scan et SAST distincts non vérifiés. | 2026-12-12 |
| `cicd.self_hosted_runners` | NOT_APPLICABLE | Dépôt public, build léger, runner GitHub hébergé fonctionnel; DEV01 non nécessaire/non qualifié. | 2026-12-12 |
| `deployment.reproducible` | PARTIAL | Docker multi-stage, lock npm et conteneur testés; digests épinglés, correctif APK minimum vérifié, CI 48974773374; dépôt APK évolutif et Coolify non vérifié. | 2026-12-12 |
| `deployment.prod_observed` | UNVERIFIED | Coolify running:unknown déclaré; requête externe non concluante; SHA/état/logs production manquants. | 2026-12-12 |
| `deployment.rollback` | PARTIAL | Procédure docs/DEPLOYMENT.md; aucun rollback Coolify exécuté. | 2026-12-12 |
| `backup_restore.tested` | NOT_APPLICABLE | Aucune base ni volume dans Dockerfile. Vérifier volumes/proxy réellement configurés; paramètres d'exploitation sauvegardables. | 2026-12-12 |
| `compliance.license` | VALIDATED | LICENSE ISC et package.json cohérents. | 2026-12-12 |
| `compliance.privacy` | PARTIAL | Stockage navigateur, CDN, liens tiers et logs potentiels; conformité/mentions et traitement réel des logs non audités. | 2026-12-12 |
| `commercial.onboarding` | NOT_APPLICABLE | Pas de modèle commercial observé; confirmer réglage de profil. | 2026-12-12 |
| `commercial.billing` | NOT_APPLICABLE | Aucun paiement ni abonnement déclaré. | 2026-12-12 |
| `commercial.legal_docs` | NOT_APPLICABLE | Critère commercial non applicable; privacy et mentions restent distinctes. | 2026-12-12 |
| `commercial.support` | NOT_APPLICABLE | Projet non commercial observé; issues GitHub, pas de SLA déclaré. | 2026-12-12 |

## Points d'amélioration du moteur (ne pas modifier SentinelCommander)

- [profile.ts](https://github.com/neosoda/SentinelCommander/blob/d0c51f7b9f7c9dfdac95070b231b433e7291d20d/src/lib/qualification/profile.ts) exclut authz et backup pour WEBSITE sans auth, mais pas pour WEB_APP statique sans backend ni persistance serveur. DistroSentinel est une application interactive publique; la catégorie WEB_APP peut être légitime sans auth/base. Applicabilité à déterminer par les capacités réelles plutôt que par une catégorie seule.
- [readiness/engine.ts](https://github.com/neosoda/SentinelCommander/blob/d0c51f7b9f7c9dfdac95070b231b433e7291d20d/src/lib/readiness/engine.ts) rend auth obligatoire pour WEB_APP. Cela peut générer un blocage de preuve artificiel; ne pas ajouter de compte uniquement pour satisfaire le moteur.
- [maturity/engine.ts](https://github.com/neosoda/SentinelCommander/blob/d0c51f7b9f7c9dfdac95070b231b433e7291d20d/src/lib/maturity/engine.ts) (cicd.pipeline_full) assimile CI verte + présence de workflow à pipeline complet; le workflow initial n'avait aucun audit bloquant, ni lint. Risque de faux positif. Examiner chaque gate.
- [inventory.ts](https://github.com/neosoda/SentinelCommander/blob/d0c51f7b9f7c9dfdac95070b231b433e7291d20d/src/lib/qualification/inventory.ts) détecte E2E à partir des noms de fichiers et scripts; l'ancien smoke Playwright était exécuté en CI sous scripts/ui-smoke.mjs. Un faux négatif est possible. Les scripts test:e2e et test:integration sont des commandes réelles, pas des marqueurs factices.
- L'audit npm zéro vulnérabilité ne doit pas être confondu avec la synchronisation des 13 alertes GitHub ni la couverture de Code/Secret scanning.

## Complément catalogue

Voir [CATALOGUE-QUALITY.md](CATALOGUE-QUALITY.md) pour les corrections fonctionnelles et les sources consultées. Les preuves de fraîcheur exhaustive restent absentes.
