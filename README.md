# Portfolio — Jules GUILLAUME

Site portfolio personnel, responsive, disponible en français et en anglais.
Développé en HTML, CSS et JavaScript, sans dépendance ni framework.

![Aperçu desktop](./website-demo-image/desktop.png "Aperçu desktop")
![Aperçu mobile](./website-demo-image/mobile.png "Aperçu mobile")

## Contenu

- **À propos** — présentation et domaines d'intervention
- **CV** — parcours académique, expériences et compétences (CV téléchargeable en PDF)
- **Portfolio** — projets personnels et scolaires
- **Blog**
- **Contact** — formulaire et coordonnées

## Structure

```
index.html          Version anglaise
index_fr.html       Version française
assets/
  css/style.css     Feuille de style
  js/script.js      Navigation, filtres portfolio, modales
  images/           Visuels, icônes et CV PDF
```

Le sélecteur `FR / EN` de la barre latérale bascule entre `index_fr.html` et `index.html`.

## Lancer le site en local

Aucune étape de build. Cloner le dépôt et ouvrir le fichier HTML :

```bash
git clone git@github.com:slzr23/portfolio.git
cd portfolio
xdg-open index_fr.html    # Linux — ou : open index_fr.html (macOS)
```

Pour un rendu identique à la production (chemins relatifs, chargement des polices), servir le dossier via un serveur local :

```bash
python3 -m http.server 8000
```

Puis ouvrir <http://localhost:8000/index_fr.html>.

## Contact

- Email — [slzr.tech@gmail.com](mailto:slzr.tech@gmail.com)
- LinkedIn — [jules-guillaume](https://www.linkedin.com/in/jules-guillaume-5b1b16242/)
- GitHub — [@slzr23](https://github.com/slzr23)

## Crédits

Basé sur le thème [vCard Personal Portfolio](https://github.com/codewithsadee/vcard-personal-portfolio)
de [codewithsadee](https://github.com/codewithsadee), distribué sous licence MIT.

## Licence

Distribué sous licence MIT — voir [LICENSE.txt](./LICENSE.txt).
