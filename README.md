# JUSTICE.CA

Clic.JUSTICE.CA — Sources juridiques fédérales et provinciales du Canada : sous construction.

Application Windows : un panneau colle au-dessus de la barre des taches, ouvert par l'icone de la balance.
Lois federales et provinciales, droits, acces a l'information, preuve, securite routiere, plaintes,
traites internationaux, accords economiques et protection des renseignements.
Tapez votre question : les sujets s'allument, un clic ouvre la source officielle.

Un clic sur l'icone montre le panneau, un 2e clic (ou un clic ailleurs) le cache ; le bouton ⏻ quitte l'application.
Faite avec [Tauri 2](https://tauri.app) : petite, rapide, rien d'autre a installer.

## Installer

Onglet **Actions** -> derniere execution -> *Artifacts* -> `justice-ca-installateur` : ouvrir le `.zip`, lancer l'installateur.
Puis menu Demarrer -> clic droit sur JUSTICE.CA -> *Epingler a la barre des taches*.

## Modifier

- Contenu : `src/data.js` ; apparence : `src/style.css` ; comportement : `src/app.js`.
- Fenetre (position, cacher/montrer) : `src-tauri/src/main.rs`.
- Chaque envoi sur `main` refabrique l'installateur (GitHub Actions). Une etiquette `v1.0.1` le publie dans Releases.

Les liens menent aux textes officiels ; ce n'est pas un avis juridique.
