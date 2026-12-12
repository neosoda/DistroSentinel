# Qualité du catalogue — 12/12/2026

102 fiches structurellement valides lors de la CI initiale et du premier lot (un lien HTTP Tiny Core Linux). Ce contrôle ne prouve pas la fraîcheur ni la disponibilité des sources.

## Corrections fonctionnelles
- Les racines Debian, Arch Linux, Fedora, openSUSE et PCLinuxOS sont indépendantes au sens de leur base mais appartiennent aux familles utilisées par le filtre (Debian, Arch ou RPM). Les dérivés Manjaro et openSUSE rejoignent leur famille. Les règles sont dans src/domain/enrichment.ts; les tests utilisent le catalogue réel.
- Le conseiller classait toutes les entrées, y compris quatre fiches déjà marquées arrêtées/inactives. Le champ maintenanceStatus est désormais explicite pour ArcoLinux, HoloISO, Clear Linux et LXLE, d'après les fiches existantes. Ces entrées restent consultables et exportables, mais ne peuvent plus être conseillées. Absence du champ = statut non vérifié, jamais garantie de support.
- Sources primaires consultées le 12/12/2026 : [annonce Intel Clear Linux](https://github.com/clearlinux/distribution) ; [dépôt historique HoloISO archivé](https://github.com/holoiso-eol/holoiso). Pour ArcoLinux et LXLE, statut repris de la fiche existante, source primaire récente non vérifiée. Le statut du projet HoloISO historique ne préjuge pas de ses reprises/forks.

## À terminer
Revoir chaque fiche et ses liens sur les sites des mainteneurs, enregistrer URL et date de consultation, distinguer disponibilité du lien et exactitude du contenu. Identifier les EOL et ne pas assimiler l'absence d'indicateur à un projet actif. Pour Tiny Core Linux, l'accès HTTPS n'a pas pu être confirmé; ne pas substituer une URL non vérifiée. Aucun audit exhaustif des 102 fiches n'est revendiqué.

## Revue ciblée — 12/12/2026
Sources consultées : [Cendio](https://www.cendio.com/thinlinc/buy-pricing/free-usage/) (licence communautaire), [AlmaLinux](https://wiki.almalinux.org/FAQ) (compatibilité ABI), [OpenIndiana](https://docs.openindiana.org/misc/openindiana/) (illumos, pas BSD), [NixOS](https://wiki.nixos.org/wiki/NixOS/en) (générations conservées), [Endless OS](https://support.endlessos.org/en/endless-os/tech-intro) (racine en lecture seule), [ArcoLinux](https://github.com/arcolinux/arcolinux-pkgbuild-calamares) (arrêt annoncé), [LXLE](https://sourceforge.net/projects/lxle/files/) (image Focal toujours indiquée comme dernière), [DistroSea](https://distrosea.com/) (six destinations directes ouvertes : Ubuntu, Debian, Linux Mint, Fedora, Arch, Bazzite). HoloISO n'a pas pu être revalidé cette fois. Pas de garantie de session DistroSea; les autres fiches renvoient à son catalogue, pas à une recherche présumée. Les entrées historiques et les outils ThinLinc/Buildroot n'ont pas de bouton d'essai et ces outils ne sont pas conseillés comme OS.

Les 102 fiches restent à revoir individuellement pour le contenu; les contrôles HTTP ne constituent pas une preuve de fraîcheur. Exécuter `npm run audit:links` pour relever les réponses et erreurs de tous les liens sans bloquer la CI sur un incident tiers.

## Deuxième revue ciblée — 12/12/2026
[CI PR #15](https://github.com/neosoda/DistroSentinel/actions/runs/48975923443) : 102 liens sondés, 90 réponses HTTP 2xx, 9 refus 403, 2 réponses 404 (HoloISO, Proton OS), une erreur de nom TLS Ubuntu Studio. Les résultats HTTP ne valident pas le contenu. Les 403 ne sont pas assimilés à des liens morts. Les ressources d'origine sont conservées si une meilleure source n'est pas confirmée.

Corrections et sources primaires consultées :
- [OpenWrt 25.12](https://lists.openwrt.org/pipermail/openwrt-announce/2026-March/000081.html) : passage opkg vers apk.
- [Alpine](https://www.alpinelinux.org/releases/) : distinction support main/community.
- [Fedora](https://fedoraproject.org/wiki/Fedora_myths) : support moyen 13 mois, pas 9.
- [Debian](https://www.debian.org/releases/index.fr.html), [Ubuntu](https://ubuntu.com/about/release-cycle), [LMDE](https://www.linuxmint.com/rel_gigi.php) : cycle de publication et base de LMDE 7 ; [téléchargement LMDE](https://www.linuxmint.com/download_lmde.php).
- [Archives HoloISO](https://github.com/holoiso-eol) : organisation archivée en mars 2024 ; ne pas confondre avec ses reprises.
- [Proton OS](https://www.protonos.org/) : page officielle proposant l'ISO via SourceForge, remplace le chemin 404.
- [BigLinux](https://www.biglinux.com.br/en/download/) : nouvelle page de téléchargement.
- [Ubuntu Studio](https://cdimage.ubuntu.com/ubuntustudio/releases/) : index officiel Ubuntu, sans contourner la validation TLS; choisir une version supportée.
- [Nitrux](https://nxos.org/) : lien de téléchargement de la page officielle vers [SourceForge](https://sourceforge.net/projects/nitruxos/files/Release/ISO/).

La difficulté utilise le niveau déclaré lorsqu'il est reconnu (Avancé et Expert regroupés en Expert), puis l'heuristique de public si manquant. Ce n'est pas une certification de la difficulté. Le contenu exhaustif des 102 fiches reste à revoir; aucun statut actif ni version courante n'est inventé.
