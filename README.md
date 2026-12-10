# Portfolio de Jules Guillaume

Site perso, déployé sur [slzr.alwaysdata.net](https://slzr.alwaysdata.net).
Site statique fait avec [Astro](https://astro.build), animations avec GSAP et Lenis, polices Archivo et IBM Plex Mono hébergées avec le site.

## Lancer en local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # génère le site dans dist/
```

Il faut Node 22.23.4 ou plus récent (exigence d'Astro). Avec nvm : `nvm install 22 && nvm use`.

## Où modifier quoi

| Je veux changer… | Fichier |
| --- | --- |
| Un projet (texte, chiffres, images, ordre) | `src/data/projects.ts` |
| La page About, le parcours, les compétences, l'e-mail | `src/data/profile.ts` |
| Le CV téléchargeable | `public/cv/Jules_Guillaume_CV.pdf` |
| Les images | `public/img/<projet>/` (format WebP conseillé) |
| Les couleurs et la typo | `src/styles/global.css` (variables en haut du fichier) |
| Les schémas d'architecture | `src/components/diagrams/` |

- Un projet avec `featured: true` apparaît dans la vitrine animée de l'accueil (6 maximum pour la barre d'index). Les autres vont dans « More work ».
- Chaque projet a sa page `/work/<slug>/`, générée automatiquement.
- Logos du parcours : dépose `airbus.svg`, `imt.svg`, `schneider.svg` et `inp.svg` dans `public/img/logos/` (SVG ou PNG transparent, idéalement version monochrome). Ils s'affichent en gris automatiquement ; tant qu'il n'y en a aucun, la colonne n'apparaît pas.
- Pour ajouter ta photo : mets-la dans `public/img/portrait.webp`, puis passe `portrait` à `'/img/portrait.webp'` dans `src/data/profile.ts`.
- `scripts/prep_images.py` est le script qui a converti les images d'origine (dépôts GitHub, rapport PDF) en WebP. Il sert de référence, il n'est pas nécessaire au build.

## Déployer sur alwaysdata

### À la main (le plus simple)

```bash
npm run build
rsync -avz --delete dist/ slzr@ssh-slzr.alwaysdata.net:www/
```

Ou envoie le contenu de `dist/` dans `www/` avec un client SFTP (FileZilla : hôte `ssh-slzr.alwaysdata.net`, port 22).
Vérifie dans l'admin alwaysdata (Web > Sites) que le site `slzr.alwaysdata.net` est de type « Fichiers statiques » ou « PHP » et pointe sur `/www/`.

### Automatiquement à chaque push sur `main`

Le workflow `.github/workflows/deploy.yml` construit le site et l'envoie sur alwaysdata.

1. Crée une paire de clés : `ssh-keygen -t ed25519 -f alwaysdata_deploy -N ""`.
2. Ajoute `alwaysdata_deploy.pub` dans l'admin alwaysdata, rubrique SSH (et active l'accès SSH par clé).
3. Dans GitHub : Settings > Secrets and variables > Actions, crée le secret `ALWAYSDATA_SSH_KEY` avec le contenu de `alwaysdata_deploy`.
4. Si ton compte ou ton dossier n'est pas `slzr` / `www/`, crée les variables `ALWAYSDATA_USER` et `ALWAYSDATA_PATH`.

Tant que le secret n'existe pas, le workflow construit le site sans rien envoyer.

## Accessibilité

Le bouton « Motion » en haut à droite coupe toutes les animations (et le choix est retenu). Si le système demande moins d'animations, le site démarre sans.
