# Déploiement et rollback

Préparer avec Node 22.13+ compatible, `npm ci`, `npm run check`, `npm audit --audit-level=high`. La CI exécute aussi le smoke Chromium.

```sh
docker build -t distrosentinel:local .
docker run --rm -d --name distrosentinel -p 127.0.0.1:3000:3000 distrosentinel:local
docker inspect --format '{{.State.Health.Status}}' distrosentinel
curl -fsS http://127.0.0.1:3000/healthz
docker logs distrosentinel
docker stop distrosentinel
```

Coolify : sélectionner le dépôt, Dockerfile, branche main et port 3000. Configurer une sonde HTTP /healthz, TLS via le proxy, puis vérifier le SHA effectivement déployé, l'état healthy, les logs Nginx et le rendu sur https://distro.techsentinel.fr. La sonde vérifie la présence de l'entrée statique; elle ne valide pas les parcours JavaScript.

Rollback : noter SHA et image précédente avant déploiement; redéployer cette image ou reconstruire le SHA précédent, sans reset de main. Vérifier healthcheck, page, assets et parcours essentiels. Conserver les preuves datées. Procédure non encore éprouvée sur Coolify.

Pas de volume applicatif dans le Dockerfile, pas de base serveur; conserver les sources et le lockfile dans Git. Favoris/thème sont propres au navigateur et non sauvegardés par le serveur. Les paramètres réels Coolify et le rollback restent à qualifier. Les images de base du candidat sont verrouillées par digest, issus de la recette CI 48973785793. Dependabot propose leur actualisation; vérifier la recette et les CVE avant fusion. Cela ne garantit pas une image bit-à-bit identique sur chaque architecture.

Le correctif ciblé Alpine exige au minimum busybox/busybox-binsh/ssl_client 1.37.0-r32. Les paquets sont résolus depuis le dépôt Alpine au build: l'image de base est épinglée, mais le build ne garantit pas un digest final identique. Pour rollback exact, conserver l'image finale précédemment validée et son digest, pas seulement le SHA.
