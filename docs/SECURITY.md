# Sécurité

Application statique publique; aucune authentification, API ou base de données n'est déclarée. Ne jamais ajouter de secret dans Vite (les assets sont publics). Ne pas exposer le port interne hors proxy en production.

Contrôles prévus : CSP, nosniff, anti-framing, politique de référent et permissions Nginx; liens externes avec noopener/noreferrer; échappement HTML; protection CSV; audit npm y compris dépendances de build. La CSP autorise les styles inline et les sources de fonts/logos externes requises par le design. TLS et politique HSTS dépendent du proxy, à vérifier sur la production réelle.

Le lock initial contient Vite 8.0.8, PostCSS 8.5.9, nanoid 3.3.11, source-map-js 1.2.1; launch-editor n'est pas présent. Le premier candidat (Vite 8.0.16, PostCSS 8.5.25, nanoid 3.3.16) échouait encore à l'audit: nanoid, source-map-js et Vite. Le lock régénéré par npm audit fix contient Vite 8.4.2, PostCSS 8.5.35, nanoid 3.3.20 et source-map-js 1.3.0; la génération a rapporté zéro vulnérabilité (run 48973670528, job 150630009645). Vérifier sur le commit final. Cela ne prouve pas la clôture des 13 alertes déclarées: consulter le détail et le statut des alertes GitHub, ainsi que l'audit CI.

Signaler les vulnérabilités via un canal privé au mainteneur. Ne pas publier de secrets dans les issues. Audit de l'historique, des permissions, du conteneur et des services externes à compléter. Playwright 1.66.0 est désormais verrouillé dans package-lock.json; les actions CI sont référencées par SHA et checkout ne conserve pas les identifiants Git.

## Qualification complémentaire

La CI main [48973923618](https://github.com/neosoda/DistroSentinel/actions/runs/48973923618) a confirmé zéro vulnérabilité npm. Le candidat suivant ajoute un scan Trivy bloquant sur les vulnérabilités HIGH/CRITICAL de l'image runtime (y compris non corrigées), sans exception, et un suivi des mises à jour npm, Docker, Actions. Résultat du scan à valider avant fusion.

Données : favoris, thème et vue sont conservés dans le navigateur (dg_favs, dg_theme, dg_view). Aucune API de collecte applicative n'est déclarée. Les CDN et le proxy peuvent traiter des données techniques (IP, logs); vérifier les politiques et la rétention réelles, les mentions et l'applicabilité réglementaire avec le responsable de publication. Les liens externes ne constituent pas une garantie de sécurité du logiciel téléchargé.

Le premier scan image [48974479058](https://github.com/neosoda/DistroSentinel/actions/runs/48974479058) a détecté CVE-2026-140044 (HIGH) dans busybox, busybox-binsh et ssl_client (1.37.0-r31). Trivy indique la version corrigée 1.37.0-r32. Le Dockerfile impose cette version minimale dans le runtime; aucun ignore ni VEX artificiel. Recontrôler le scan sur le candidat final.
