# Qualification production — 2026-12-12

Verdict de départ déclaré: NO_GO, maturité 27,41 %, couverture 42,11 %, santé AT_RISK, 13 alertes Dependabot, Coolify running:unknown. Ne pas recalculer ces scores manuellement.

Base observée: [59475af](https://github.com/neosoda/DistroSentinel/commit/59475af91532275f66ff428b0e767d20d0fac2f6). [CI initiale réussie](https://github.com/neosoda/DistroSentinel/actions/runs/45435606951), job quality, npm ci/check et smoke Chromium réussis. Une PR ouverte ([#2](https://github.com/neosoda/DistroSentinel/pull/2)), sans run associé à son SHA a340aa0 lors du contrôle; main non marqué protected. Rapport SentinelCommander intégral non accessible lors de cette session; les lignes ci-dessous sont une matrice de travail et non l'intégralité des critères moteur.

| Domaine | État au 12/12 | Preuve / tâche |
|---|---|---|
| Architecture documentée | Proposé | docs/ARCHITECTURE.md, README |
| Frontières | Partiel | composants identifiés; revue complète restante |
| Spécifications | Proposé | specs/SPECIFICATIONS.md |
| Dépendances | Proposé | package-lock; premier audit [48973593263](https://github.com/neosoda/DistroSentinel/actions/runs/48973593263) : 3 high; régénération npm [48973670528](https://github.com/neosoda/DistroSentinel/actions/runs/48973670528) : 0 vulnérabilité annoncée, arrêt intentionnel avant validation; recontrôler le SHA final et les alertes GitHub |
| CI | Vérifié sur base uniquement | run 45435606951; vérifier le candidat |
| Tests fonctionnels | Partiel | smoke et tests existants; exports et CSV ajoutés à vérifier |
| Healthcheck | Proposé | Dockerfile et nginx.conf, test CI; Coolify à contrôler |
| Déploiement / rollback | Non vérifié | docs/DEPLOYMENT.md, accès exploitation nécessaire |
| Fraîcheur catalogue | Non vérifié | validation structurelle seule, sources/liens réels à revoir |
| Sauvegarde serveur | Non applicable au code statique sans volume | Dockerfile; vérifier configuration réelle Coolify |
| Secrets / permissions | Non vérifié | audit historique, accès et configuration à terminer |
| Performances / accessibilité | Partiel | smoke responsive/clavier; mesures à effectuer |
| DEV01 | Non qualifié | workflow actuel ubuntu-latest; ne pas basculer sans preuve d'isolation/compatibilité |

## Mesures initiales (CI du 24/11/2026)

102 entrées, 0 erreur structurelle, 1 lien HTTP (Tiny Core Linux); 12 tests unitaires réussis; bundle JS 114,48 kB (31,05 kB gzip), CSS 40,60 kB (9,24 kB gzip). Source: run 45435606951. Mesurer à nouveau sur le candidat; ces mesures ne sont pas un test de fraîcheur du catalogue.

## Backlog restant

P0: obtenir les 13 avis et le rapport intégral; valider audit et CI du candidat, puis confirmer SHA déployé, logs et sonde Coolify. P0: relever les risques réels restants et ne fusionner qu'après gates verts.
P1: vérifier fraîcheur du catalogue sur les sources officielles, tests des filtres/exports et persistance, comparaison limite, accessibilité et performance, audit secrets et image, procédure de rollback testée, validation de la version Playwright verrouillée. P2: nettoyer branches/code mort après revue et qualifier DEV01 si utile.

NO_GO conservé tant que les preuves manquantes ne sont pas obtenues. Ne pas déclarer une alerte résolue sur la seule présence d'une mise à jour.

## Incrément 1 — fusion et preuves main

PR #9 fusionnée au commit [fd86b90](https://github.com/neosoda/DistroSentinel/commit/fd86b90df7a6f97d8aa7215a33ec37658794a3af), CI [48973923618](https://github.com/neosoda/DistroSentinel/actions/runs/48973923618) intégralement verte, audit npm zéro vulnérabilité, 14 tests, smoke et conteneur validés. Ce résultat ne prouve ni le statut des alertes GitHub ni le déploiement de ce SHA. Voir [matrice détaillée des 42 critères](SENTINELCOMMANDER-EVIDENCE.md) et les réserves de qualification.

## Qualité du catalogue

Deux anomalies fonctionnelles constatées et corrigées dans le candidat : familles des distributions fondatrices et dérivées, inclusion de systèmes déjà décrits comme arrêtés/inactifs dans le classement. Voir [CATALOGUE-QUALITY.md](CATALOGUE-QUALITY.md). L'actualisation des 102 fiches reste non vérifiée.

## Scan runtime

Premier scan [48974479058](https://github.com/neosoda/DistroSentinel/actions/runs/48974479058) : 3 occurrences HIGH, 0 CRITICAL, toutes pour CVE-2026-140044 dans le runtime Alpine. Correctif ciblé proposé; scan bloquant conservé. Ne pas déclarer la sécurité image validée avant résultat.

## Incrément 2 — preuves vérifiées

[CI candidat 48974773374](https://github.com/neosoda/DistroSentinel/actions/runs/48974773374), commit `fb0568b` : CI complète réussie, 14/14 tests unitaires et 5/5 intégration; smoke Playwright réussi, 102 entrées et aucune erreur structurelle (1 avertissement HTTP maintenu), budgets gzip JS 31 015/50 000 et CSS 9 190/20 000 octets. Conteneur construit et sain. CVE-2026-140044 corrigée par mise à jour des trois paquets busybox, busybox-binsh et ssl_client vers 1.37.0-r32, scan Trivy runtime 0 HIGH/CRITICAL sans exception. Audit npm 0. La preuve concerne le candidat et non un déploiement Coolify observé.

Backlog actualisé : tests d'intégration, persistance, exports, limite de comparaison, budget bundle, scan image et correction CVE validés. Restent notamment accès aux alertes GitHub, rapport initial complet, secrets/historique, protection de branche, lint dédié, audit accessibilité et fraîcheur des 102 fiches, mesures de production et rollback réel. NO_GO pour qualification production complète.

## Incrément 3 — périmètre applicatif

CI de main après PR #10 : [48975165486](https://github.com/neosoda/DistroSentinel/actions/runs/48975165486), succès. Le candidat suivant se concentre sur recherche, conseiller, affichage des fiches, clavier et revue ciblée du catalogue. Voir changelog, tests et PR pour la validation; ne pas assimiler cette revue à une qualification exhaustive.

## Incrément 4 — données et liens

PR #15 fusionnée : [48975923443](https://github.com/neosoda/DistroSentinel/actions/runs/48975923443), 16 tests unitaires, 7 tests intégration, Playwright et Docker/Trivy réussis, budgets JS 32 001/50 000 et CSS 9 315/20 000 octets gzip, npm audit zéro. Audit des 102 liens : 90 réponses 2xx, 12 non confirmées. Corrections ciblées proposées dans le lot suivant (sources et limites : CATALOGUE-QUALITY.md).
