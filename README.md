###### README.md >> markdown
<a id="top"></a>

<div align="center">

# 🧶 SG@Art
[![Super-Linter (qualité du code)](https://github.com/teremuhamblin/SG-Art/actions/workflows/lint.yml/badge.svg)](https://github.com/teremuhamblin/SG-Art/actions/workflows/lint.yml)
[![Déploiement GitHub Pages](https://github.com/teremuhamblin/SG-Art/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/teremuhamblin/SG-Art/actions/workflows/deploy-pages.yml)
[![CI](https://github.com/teremuhamblin/SG-Art/actions/workflows/ci.yml/badge.svg)](https://github.com/teremuhamblin/SG-Art/actions/workflows/ci.yml)

### Portfolio créatif & atelier paramétrique de macramé

[![Version](https://img.shields.io/badge/version-1.4.1-15803d?style=for-the-badge)](https://github.com/teremuhamblin/SG-Art/releases)
[![Statut](https://img.shields.io/badge/statut-stable-15803d?style=for-the-badge)](#-périmètre-et-limites)


---

[![HTML](https://img.shields.io/badge/HTML-5-8b5cf6?style=for-the-badge&logo=html5&logoColor=white)](#-technologies)
[![CSS](https://img.shields.io/badge/CSS-responsive-8b5cf6?style=for-the-badge&logo=css3&logoColor=white)](#-technologies)
[![JavaScript](https://img.shields.io/badge/JavaScript-natif-8b5cf6?style=for-the-badge&logo=javascript&logoColor=white)](#-technologies)

---

**Site statique · Zéro dépendance · Aucun backend · Exports générés localement**

</div>

---

## 📑 Sommaire

- [Présentation](#-présentation)
- [Fonctionnalités](#-fonctionnalités)
- [Technologies](#-technologies)
- [Démarrage rapide](#-démarrage-rapide)
- [Utilisation](#-utilisation)
- [Architecture](#-architecture)
- [Accessibilité et confidentialité](#-accessibilité-et-confidentialité)
- [Périmètre et limites](#-périmètre-et-limites)
- [Contribution](#-contribution)
- [Licence](#-licence)

## 🎨 Présentation

**SG@Art** est un portfolio créatif consacré au macramé et un petit atelier interactif de visualisation. Dans l’atelier, choisissez une graine, un type de nœud et une densité pour générer un aperçu reproductible, puis exportez une représentation SVG ou les paramètres au format JSON.

La version **1.4.1 stable** met à jour le site et sa documentation, améliore la cohérence de la navigation et des contrôles, et clarifie les limites des rendus et des estimations. Les exports sont créés dans le navigateur ; aucun service applicatif n’est requis.

## ✨ Fonctionnalités

| Fonction | Description |
|---|---|
| Navigation | Accueil, Atelier, Parcours, Collection et Contact, avec prise en charge des liens directs par fragment d’URL. |
| Motif paramétrique | Graine, densité et trois styles visuels : nœud plat, spirale et feston. |
| Aperçu | Dessin sur Canvas 2D, actualisé avec les paramètres choisis. |
| Estimation | Indication approximative du nombre de brins et de la longueur de corde. |
| Export SVG | Téléchargement local d’une représentation vectorielle du motif. |
| Export JSON | Téléchargement local des paramètres et des estimations. |
| Contact | Préparation d’un courriel dans l’application de messagerie configurée sur l’appareil. |
| Adaptation | Mise en page responsive, commandes utilisables au clavier et respect de la préférence de réduction des animations. |

## 🧱 Technologies

Le projet utilise **HTML, CSS et JavaScript natifs**. Il n’a pas de dépendance applicative ni de processus de compilation. L’aperçu utilise Canvas 2D ; le site ne prétend pas fournir de rendu WebGPU/WebGL ni de simulation physique.

## 🚀 Démarrage rapide

```bash
git clone https://github.com/teremuhamblin/SG-Art.git
cd SG-Art
python3 -m http.server 8080
```

Ouvrez <http://localhost:8080> dans un navigateur récent. Il est également possible d’héberger les fichiers sur un serveur statique compatible HTTPS.

> **Conseil :** utilisez `localhost` ou HTTPS plutôt que `file://` pour une expérience plus cohérente entre navigateurs.

## 🛠️ Utilisation

1. Accédez à **Atelier** depuis la navigation.
2. Saisissez une graine, choisissez le type de nœud et réglez la densité.
3. Consultez le dessin et l’estimation indicative.
4. Exportez le motif en SVG ou les paramètres en JSON.

Les liens d’export de la Collection appliquent un jeu de paramètres prédéfini avant de générer le SVG.

## 🏗️ Architecture

```text
SG-Art/
├── index.html             # contenu et structure de la page
├── style.css              # présentation responsive et états accessibles
├── script.js              # navigation, aperçu, estimations et exports
├── images/                # logo et visuels
├── docs/                  # guides, architecture et historique
├── scripts/               # utilitaires du dépôt
├── .github/               # gouvernance et workflows GitHub
├── ABOUT.md
└── LICENSE
```

Documentation complémentaire : [guide d’utilisation](./docs/usage.md) · [architecture](./docs/structure.md) · [historique](./docs/CHANGELOG.md) · [contribution](./.github/CONTRIBUTING.md).

## ♿ Accessibilité et confidentialité

- Un lien d’évitement permet d’aller directement au contenu principal.
- Les sections et contrôles sont nommés ; les retours d’état sont annoncés aux technologies d’assistance.
- Les exports et le calcul du motif s’effectuent dans le navigateur. Le site ne comporte pas de backend ni d’envoi de formulaire.
- Le formulaire ouvre un client de messagerie via `mailto:` : il ne transmet pas le message lui-même.
- Les paramètres ne sont pas envoyés à un serveur. Évitez toutefois d’utiliser des informations sensibles dans les champs ou les noms de fichiers exportés.

## ⚠️ Périmètre et limites

- L’aperçu et le SVG sont des **visualisations graphiques**, pas des patrons certifiés ni un simulateur de tressage ou de fibres.
- Le métrage et le nombre de brins sont des estimations indicatives ; vérifiez les besoins avant toute fabrication.
- Le contrôle WebXR, s’il est affiché, vérifie uniquement la disponibilité annoncée de l’API ; aucune expérience immersive n’est fournie.
- L’application de messagerie doit être configurée pour utiliser le formulaire de contact.
- Les fonctions mentionnées dans d’anciens textes mais absentes du code ne sont pas considérées comme disponibles.

## 🤝 Contribution

Consultez [les consignes de contribution](./.github/CONTRIBUTING.md) avant de proposer un changement. Pour signaler une vulnérabilité, suivez la procédure privée indiquée dans [`.github/SECURITY.md`](./.github/SECURITY.md).

## 📜 Licence

Consultez le fichier [`LICENSE`](./LICENSE) pour connaître les conditions applicables.

---

<div align="center">

**SG@Art · création, motif et macramé**

`v1.4.1` · Stable

[↑ Retour en haut](#top)

</div>

## 🖼️ Optimisation des images du portfolio

- Exporter les photographies en WebP ou AVIF avec repli JPEG, à la taille d'affichage réelle plutôt qu'en pleine résolution.
- Déclarer `width` et `height` (ou `aspect-ratio`) sur chaque image pour éviter les décalages de mise en page (CLS).
- Charger en `loading="lazy"` les images hors écran initial, et en priorité l'image principale de la page.
- Renseigner un texte alternatif descriptif de l'ouvrage (matière, technique, dimensions) plutôt qu'un nom de fichier.
