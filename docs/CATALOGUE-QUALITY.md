# Qualité du catalogue — 12/12/2026

102 fiches structurellement valides lors de la CI initiale et du premier lot (un lien HTTP Tiny Core Linux). Ce contrôle ne prouve pas la fraîcheur ni la disponibilité des sources.

## Corrections fonctionnelles
- Les racines Debian, Arch Linux, Fedora, openSUSE et PCLinuxOS sont indépendantes au sens de leur base mais appartiennent aux familles utilisées par le filtre (Debian, Arch ou RPM). Les dérivés Manjaro et openSUSE rejoignent leur famille. Les règles sont dans src/domain/enrichment.ts; les tests utilisent le catalogue réel.
- Le conseiller classait toutes les entrées, y compris quatre fiches déjà marquées arrêtées/inactives. Le champ maintenanceStatus est désormais explicite pour ArcoLinux, HoloISO, Clear Linux et LXLE, d'après les fiches existantes. Ces entrées restent consultables et exportables, mais ne peuvent plus être conseillées. Absence du champ = statut non vérifié, jamais garantie de support.
- Sources primaires consultées le 12/12/2026 : [annonce Intel Clear Linux](https://github.com/clearlinux/distribution) ; [dépôt historique HoloISO archivé](https://github.com/holoiso-eol/holoiso). Pour ArcoLinux et LXLE, statut repris de la fiche existante, source primaire récente non vérifiée. Le statut du projet HoloISO historique ne préjuge pas de ses reprises/forks.

## À terminer
Revoir chaque fiche et ses liens sur les sites des mainteneurs, enregistrer URL et date de consultation, distinguer disponibilité du lien et exactitude du contenu. Identifier les EOL et ne pas assimiler l'absence d'indicateur à un projet actif. Pour Tiny Core Linux, l'accès HTTPS n'a pas pu être confirmé; ne pas substituer une URL non vérifiée. Aucun audit exhaustif des 102 fiches n'est revendiqué.
