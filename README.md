# Eportfolio de Mouad Akli

Site statique en HTML, CSS et JavaScript, sans framework, sans dépendance et sans étape de compilation.

## Fichiers

| Fichier | Contenu |
|---|---|
| `index.html` | Tous les textes |
| `style.css` | Couleurs, tailles, mise en page |
| `script.js` | Mode clair/sombre et menu mobile |
| `assets/` | Photo, CV, police, icône, image de partage |

## Modifier le site

| Je veux… | Je fais |
|---|---|
| Changer un texte | Je cherche le texte dans `index.html` et je le remplace |
| Ajouter une expérience | Je copie un bloc `<li>` de la section Expériences, je le colle en premier et je le modifie |
| Ajouter une compétence | J’ajoute `<li>Nom</li>` dans la bonne liste de la section Compétences |
| Changer une couleur | Je modifie la valeur au début de `style.css`, en mode clair et en mode sombre |
| Mettre à jour le CV | Je remplace `assets/cv-mouad-akli.pdf` en gardant ce nom (sans téléphone ni adresse) |
| Changer la photo | Je remplace `assets/portrait.jpg` en gardant ce nom, au format 560 × 709 px |
| Ajouter ou retirer une section | J’ajoute ou je retire le bloc `<section>` et son lien dans le menu |

Si mon poste ou mon employeur change, je mets aussi à jour le haut de `index.html` : `title`, `description`, les lignes `og:` et le bloc `application/ld+json`. L’image `assets/partage.png` contient également le métier.

## Voir le résultat avant de publier

J’ouvre `index.html` dans un navigateur, ou je lance :

```
python3 -m http.server
```

puis j’ouvre http://localhost:8000.

## Publier

```
git add .
git commit -m "Mise à jour du site"
git push
```

GitHub Pages met le site à jour tout seul, en général en quelques minutes.

## Licence de la police

Inter, sous licence SIL Open Font License 1.1 (`assets/inter-licence.txt`).
