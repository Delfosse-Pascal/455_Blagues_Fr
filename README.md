# Le Diner des Blagues

Site local de blagues courtes en français, créé dans une ambiance diner rétro :
banquettes rouge cerise, néons turquoise, chrome, milkshakes et damier au sol.

Le site est conçu pour fonctionner en local. Les ressources externes ajoutées
dans l'accueil, le menu social et la page des sources sont optionnelles : sans
connexion Internet, les pages locales, les blagues, les images et le tiroir
musique continuent de fonctionner.

## Contenu du site

- `index.html` : page d'accueil principale et point d'entrée du site.
- `pages/blagues.html` : liste de 455 blagues courtes avec recherche, filtres et tirage au hasard.
- `pages/categories.html` : présentation des catégories de blagues.
- `pages/galerie.html` : galerie d'images locales avec affichage agrandi au clic.
- `pages/jukebox.html` : page de contrôle qui ouvre le lecteur musique.
- `pages/sources.html` : liens externes optionnels vers des ressources sur les blagues.
- `Musique/index.html` : lecteur popup local pour les fichiers MP3 du tiroir musique, conservé localement mais ignoré dans le dépôt Git.

## Fonctionnalités

- Navigation locale entre toutes les pages HTML.
- Mode clair / sombre.
- Police de style calligraphique.
- Bouton "Retour à l'accueil" sur les pages internes.
- Accueil avec miniatures amusantes dans des formes différentes.
- Menu social centré au-dessus de l'accueil.
- Bouton rectangulaire multicolore "Musique".
- Ouverture du tiroir musique dans une fenêtre séparée.
- Lecteur popup avec boutons `Préc`, `▶/II`, `Suiv`.
- 7 pistes MP3 locales : `00.mp3` à `06.mp3`.
- Galerie responsive avec miniatures.
- Images affichées en grand au clic.
- Fermeture de l'affichage agrandi avec la touche `Echap`.
- Informations de taille et dimensions sous chaque image.

## Musique

Le bouton **Musique** de l'accueil ouvre :

```text
Musique/index.html
```

Le lecteur est une page locale autonome. Il utilise les fichiers présents dans le
dossier `Musique` :

```text
00.mp3
01.mp3
02.mp3
03.mp3
04.mp3
05.mp3
06.mp3
```

Le lecteur ne démarre pas automatiquement. L'utilisateur doit cliquer sur lecture
ou choisir une piste. La touche `Echap` ferme la fenêtre popup du lecteur.

## Utilisation

Ouvrir simplement le fichier suivant dans un navigateur :

```text
index.html
```

Le site peut aussi être servi avec un petit serveur local, par exemple :

```powershell
python -m http.server 8765
```

Puis ouvrir :

```text
http://127.0.0.1:8765/index.html
```

## Organisation des fichiers

```text
.
├── index.html
├── README.md
├── README.re
├── css
│   └── styles.css
├── js
│   ├── home.js
│   ├── jokes-data.js
│   └── page.js
└── pages
    ├── blagues.html
    ├── categories.html
    ├── galerie.html
    ├── jukebox.html
    └── sources.html
```

## Notes importantes

Les liens externes fournis par Pascal sont intégrés, notamment le menu principal,
les favicons, le menu social et les liens vers Pinterest, Flickr, Tumblr, X et
YouTube. Ces liens ne sont pas nécessaires pour consulter le site local.

La musique du tiroir utilise les MP3 locaux du dossier `Musique`. Elle ne dépend
pas d'un service externe.

Pour le dépôt GitHub, les images, PDF, vidéos, archives, musiques et ebooks sont
ignorés volontairement. Les dossiers imbriqués au-delà du premier niveau sont
également exclus afin de conserver une structure simple.

## Vérifications effectuées

- Toutes les pages HTML sont accessibles depuis au moins une autre page.
- Aucune page locale n'est isolée.
- Les 455 blagues sont chargées depuis `assets/js/jokes-data.js`.
- Les 7 pistes MP3 locales sont présentes dans `Musique`.
- Les liens locaux vers les fichiers CSS, JavaScript, images et musique ont été vérifiés.
- La galerie fonctionne avec agrandissement au clic et fermeture par `Echap`.
- Le bouton `Musique` ouvre le lecteur popup local.
