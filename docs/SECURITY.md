# Sécurité

Application statique publique; aucune authentification, API ou base de données n'est déclarée. Ne jamais ajouter de secret dans Vite (les assets sont publics). Ne pas exposer le port interne hors proxy en production.

Contrôles prévus : CSP, nosniff, anti-framing, politique de référent et permissions Nginx; liens externes avec noopener/noreferrer; échappement HTML; protection CSV; audit npm y compris dépendances de build. La CSP autorise les styles inline et les sources de fonts/logos externes requises par le design. TLS et politique HSTS dépendent du proxy, à vérifier sur la production réelle.

Le lock initial contient Vite 8.0.8, PostCSS 8.5.9, nanoid 3.3.11, source-map-js 1.2.1; launch-editor n'est pas présent. Le lock proposé reprend les versions de la PR Dependabot #2: 8.0.16, 8.5.25, 3.3.16; source-map-js inchangé. Cela ne prouve pas la clôture des 13 alertes déclarées: consulter le détail et le statut des alertes GitHub, ainsi que l'audit CI.

Signaler les vulnérabilités via un canal privé au mainteneur. Ne pas publier de secrets dans les issues. Audit de l'historique, des permissions, du conteneur et des services externes à compléter. Le workflow Playwright installe encore une dépendance non verrouillée; le verrouillage reproductible reste une tâche ouverte.
