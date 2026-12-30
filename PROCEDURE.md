# Installer l'application EDL Sillage

## 1. Mettre en ligne (une seule fois)
1. Décompressez le zip.
2. Créez un compte sur https://app.netlify.com, puis allez sur https://app.netlify.com/drop.
3. Glissez le dossier `edl` sur la page. Vous obtenez une adresse en https://.
L'adresse est publique : elle contient la liste des numéros de logements, mais aucune donnée de résident. GitHub Pages ou le serveur web de Sillage conviennent aussi.

## 2. Installer sur la tablette
- Android (Chrome) : ouvrir l'adresse, menu ⋮, « Installer l'application » ou « Ajouter à l'écran d'accueil ».
- iPad (Safari) : ouvrir l'adresse, bouton Partager, « Sur l'écran d'accueil ».
Ouvrez-la une première fois avec internet ; elle fonctionne ensuite hors connexion.

## 3. Utiliser
Lieu, logement, constats, signatures d'arrivée. Au départ, rouvrir le même logement.
« Envoyer par e-mail » ouvre le partage de la tablette avec le PDF joint : choisir la messagerie.

## 4. Sauvegardes et données personnelles
Les données restent uniquement sur la tablette. Effacer les données du navigateur les supprime :
enregistrez ou envoyez chaque PDF signé. Protégez la tablette par un code.

## 5. Modifier
Lieux et logements : `const L` dans index.html. Surfaces : `const S`. Grille : ENT, CH, SDB...
Après une modification, changez `edl-v1` en `edl-v2` dans sw.js, puis redéposez le dossier.
Fermez et rouvrez l'application (deux fois si besoin).

## 6. Option : fichier APK ou Play Store
Allez sur https://www.pwabuilder.com, collez votre adresse, choisissez « Package for stores » puis Android.
Pour l'App Store d'Apple, il faut un compte développeur payant et un Mac ; l'installation via Safari suffit en interne.
