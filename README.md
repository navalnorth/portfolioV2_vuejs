# Portfolio NavalNorth

Source du site [navalnorth.com](https://navalnorth.com) : portfolio de développeur web et mobile full-stack.

**Stack :** Vue 3, Vite, Tailwind CSS 4. Aucune dépendance d'exécution autre que Vue, aucun traceur ni publicité.

## Modifier le contenu

Tout le texte (projets, services, compétences, contact) est dans [`src/data.js`](src/data.js).
Pour ajouter une capture : la déposer en PNG dans `images-sources/`, puis lancer `npm run images`
(elle est convertie en WebP dans `src/assets/projets/`), et référencer son nom dans `src/data.js`.

## Commandes

```sh
npm install
npm run dev      # développement
npm run build    # version de production dans dist/
```

## Mise en ligne

Le contenu de `dist/` est copié dans `/var/www/navalnorth` sur le serveur (Apache).
Les dossiers `front/quiz_front_vuejs`, `front/planify_front_vuejs` et le fichier `app-ads.txt` de ce dossier
ne viennent pas de ce dépôt : ne pas les supprimer lors d'une mise en ligne.
