# JUSTICE.CA

Clic.JUSTICE.CA — Sources juridiques fédérales et provinciales du Canada : sous construction.

Application Windows : un panneau collé au-dessus de la barre des tâches, ouvert par l'icône du palais de justice.
Lois fédérales et provinciales, droits, accès à l'information, preuve, sécurité routière, plaintes,
traités internationaux, accords économiques et protection des renseignements.
Tapez votre question : les sujets s'allument, un clic ouvre la source officielle.

Un clic sur l'icône montre le panneau, un 2e clic (ou un clic ailleurs) le cache ; le bouton ⏻ quitte l'application.
Faite avec [Tauri 2](https://tauri.app) : petite, rapide, rien d'autre à installer.

## Installer

Onglet **Actions** → dernière exécution → *Artifacts* → `justice-ca-installateur` : ouvrir le `.zip`, lancer l'installateur.
Puis menu Démarrer → clic droit sur JUSTICE.CA → *Épingler à la barre des tâches*.

## Modifier

- Contenu : `src/data.js` ; apparence : `src/style.css` ; comportement : `src/app.js`.
- Fenêtre (position, cacher/montrer) : `src-tauri/src/main.rs`.
- Chaque envoi sur `main` refabrique l'installateur (GitHub Actions). Une étiquette `v1.0.1` le publie dans Releases.

Les liens mènent aux textes officiels ; ce n'est pas un avis juridique.
