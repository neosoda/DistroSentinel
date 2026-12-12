# Changelog

## Non publié — qualification 2026-12-12

- Mise à jour Vite 8.4.2, PostCSS 8.5.35, nanoid 3.3.20 et source-map-js 1.3.0 (lock généré par npm après constat de trois vulnérabilités hautes sur le premier candidat). Playwright 1.66.0 verrouillé; actions CI référencées par SHA.
- Protection des cellules CSV contre les formules et échappement CR/LF.
- Sonde Docker/Nginx, réponse 404 pour assets manquants, contrôle npm audit et recette conteneur dans la CI.
- Extension du smoke navigateur aux téléchargements JSON/CSV et documentation de qualification.

La présence ici ne signifie pas que le changement est déployé ou validé.

### Second incrément (candidat)

- Tests d'intégration sur les données réelles, export filtré, persistance des favoris et limite du comparateur.
- Suppression du délai de chargement artificiel du catalogue local.
- Budget de taille gzip (50 kB JS, 20 kB CSS), images de base verrouillées, mises à jour suivies et scan Trivy du runtime.
- Matrice complète des critères du moteur SentinelCommander actuel; réserves explicites.

- Correction des familles Debian/Arch/RPM et de certains dérivés; exclusion du conseiller des quatre entrées déjà signalées comme arrêtées/inactives. Conservation dans le catalogue historique et export de l'information.

- Remédiation ciblée Alpine CVE-2026-140044 (busybox, busybox-binsh, ssl_client) après détection par Trivy.

### Troisième incrément

- Recherche par termes avec priorité au nom exact, tolérance limitée aux fautes; conseiller limité aux usages correspondants et niveau débutant compatible.
- Fiche complète accessible depuis les cartes et listes, maintenance visible, archives distinguées, liens DistroSea directs vérifiés pour six distributions.
- Corrections documentaires sourcées ThinLinc, AlmaLinux, OpenIndiana, NixOS et Endless OS; tests de non-régression.

### Quatrième incrément

- Corrections du cycle Fedora/Alpine/Debian/Ubuntu, des paquets OpenWrt, de LMDE 7 et de six destinations externes à partir des sources officielles.
- Difficulté déclarée privilégiée sur les heuristiques de public; tests supplémentaires sur les données réelles.
