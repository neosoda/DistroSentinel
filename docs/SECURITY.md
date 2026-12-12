# Sécurité

Application statique publique; aucune authentification, API ou base de données n'est déclarée. Ne jamais ajouter de secret dans Vite (les assets sont publics). Ne pas exposer le port interne hors proxy en production.

Contrôles prévus : CSP, nosniff, anti-framing, politique de référent et permissions Nginx; liens externes avec noopener/noreferrer; échappement HTML; protection CSV; audit npm y compris dépendances de build. La CSP autorise les styles inline et les sources de fonts/logos externes requises par le design. TLS et politique HSTS dépendent du proxy, à vérifier sur la production réelle.

Le lock initial contient Vite 8.0.8, PostCSS 8.5.9, nanoid 3.3.11, source-map-js 1.2.1; launch-editor n'est pas présent. Le premier candidat (Vite 8.0.16, PostCSS 8.5.25, nanoid 3.3.16) échouait encore à l'audit: nanoid, source-map-js et Vite. Le lock régénéré par npm audit fix contient Vite 8.4.2, PostCSS 8.5.35, nanoid 3.3.20 et source-map-js 1.3.0; la génération a rapporté zéro vulnérabilité (run 48973670528, job 150630009645). Vérifier sur le commit final. Cela ne prouve pas la clôture des 13 alertes déclarées: consulter le détail et le statut des alertes GitHub, ainsi que l'audit CI.

Signaler les vulnérabilités via un canal privé au mainteneur. Ne pas publier de secrets dans les issues. Audit de l'historique, des permissions, du conteneur et des services externes à compléter. Playwright 1.66.0 est désormais verrouillé dans package-lock.json; les actions CI sont référencées par SHA et checkout ne conserve pas les identifiants Git.
