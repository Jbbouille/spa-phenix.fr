# Site du Spa Phénix

Site vitrine du Spa Phénix, 7 place du Villers, 29400 Lampaul-Guimiliau. Adresse prévue : https://spa-phenix.fr

Site statique (HTML, CSS, un peu de JS), sans build : le dossier `site/` est publié tel quel
sur GitHub Pages à chaque push sur `main` (`.github/workflows/site.yml`). Voir « Avant la mise en ligne ».
Le site de l'Espace Phénix est dans un dépôt séparé : https://github.com/Jbbouille/espace-phenix.fr

## Page d'attente (depuis le 29 décembre 2026)

À la demande de Marie-Aude, c'est le dossier `attente/` qui est publié, et non `site/`.
Le site complet reste intact dans `site/`. Pour le remettre en ligne : dans `.github/workflows/site.yml`,
remplacer `path: attente` par `path: site`.

## Voir en local

```
python -m http.server 8081 --directory site
```

puis http://localhost:8081

## Organisation

- `site/*.html` : les 14 pages (+ `404.html`). Les styles de la maquette (version ordinateur) sont restés en ligne dans chaque page.
- `site/assets/site.css` : polices, focus, en-tête, menu téléphone, pied de page.
- `site/assets/telephone.css` : réglages de la maquette téléphone (760 px et moins), une classe `t1`, `t2`… par réglage.
- Sur l'accueil, `vue-ordi` et `vue-tel` marquent les textes et photos propres à une version : modifier les deux textes ensemble.
- `site/assets/site.js` : ouverture / fermeture du menu téléphone.
- `site/assets/fonts/` : Butler (CC BY-SA 4.0) et Montserrat (SIL Open Font License), hébergées ici pour ne rien charger chez Google.
- `site/images/` : photos en WebP ; `*-800.webp` pour les petits écrans.

## Règles de contenu

Ne pas modifier les textes sans l'accord de Marie-Aude. Aucune promesse de guérison, aucun avis ou chiffre inventé.

## Avant la mise en ligne

- Remplacer le calendrier de `reserver.html` et le formulaire de `offrir.html`, qui sont factices, par le module aslot.
- Faire disparaître les étiquettes jaunes `[À FOURNIR]`, `[À CONFIRMER]`, `[À VÉRIFIER]` et `[BROUILLON]`.
- Faire relire les pages légales par un juriste.
