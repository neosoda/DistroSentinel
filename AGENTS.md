# DistroSentinel — consignes de contribution

Application statique TypeScript/Vite, sans API ni base de données. Lire README, docs/ARCHITECTURE.md, specs/SPECIFICATIONS.md et docs/PRODUCTION-READINESS.md avant modification.

- Préserver l'identité visuelle, les fonctionnalités et les données vérifiées.
- Utiliser Node 22 (>=22.13), `npm ci`, `npm run check`, `npm audit --audit-level=high`. Exécuter le smoke Playwright et la recette Docker de quality.yml.
- Pour toute modification du catalogue, citer la source officielle et sa date de consultation dans la PR. Ne pas inventer d'informations.
- Ne pas exposer secrets, tokens ou données personnelles. Ne jamais fermer une alerte sans preuve.
- Boucle : analyser, modifier par petit lot, tester, corriger, documenter, soumettre en PR. Fusionner seulement après réussite des contrôles sur le SHA exact.
- Mettre à jour la matrice des exigences et les preuves de qualification; distinguer vérifié, non vérifié et non applicable.

<!-- local-first:start -->
## Mode Local First (sur demande uniquement)
Si l'opérateur demande explicitement « Local First » ou « Local First complet », lire [LOCAL-FIRST.md](LOCAL-FIRST.md) et appliquer ce mode de validation, sans déroger aux règles de sécurité et aux gates du projet. Sinon, conserver le fonctionnement habituel.
<!-- local-first:end -->
