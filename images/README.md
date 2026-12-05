<a id="top"></a>

<div align="center">

# 🖼️ Dossier `images/`

### Ressources visuelles de SG@Art

**Version `v1.3.0` · Stable**

[![Version](https://img.shields.io/badge/version-1.3.0-8b5cf6?style=for-the-badge)](https://github.com/teremuhamblin/SG-Art/releases)
[![Formats](https://img.shields.io/badge/formats-SVG_%C2%B7_WEBP_%C2%B7_PNG-8b5cf6?style=for-the-badge)](#-bonnes-pratiques)
[![Sécurité](https://img.shields.io/badge/s%C3%A9curit%C3%A9-SVG_assainis-8b5cf6?style=for-the-badge)](#-sécurité)
[![Retour](https://img.shields.io/badge/%E2%86%90-README_principal-8b5cf6?style=for-the-badge)](../README.md)

</div>

---

## 📑 Sommaire

| # | Section | Contenu |
|---|---------|---------|
| 1 | [Contenu](#-contenu) | Ce que contient le dossier |
| 2 | [Structure](#-structure) | Fichiers présents |
| 3 | [Utilisation](#-utilisation) | Intégrer une image dans la page |
| 4 | [Bonnes pratiques](#-bonnes-pratiques) | Nommage, formats, poids |
| 5 | [Sécurité](#-sécurité) | SVG, métadonnées, CSP |
| 6 | [Accessibilité](#-accessibilité) | Textes alternatifs |
| 7 | [À vérifier](#-à-vérifier) | Points de nettoyage |

**Accès rapide :** [Utilisation](#-utilisation) · [Sécurité](#-sécurité) · [README principal](../README.md)

---

## 🎨 Contenu

Ce dossier regroupe toutes les ressources visuelles du projet **SG@Art**, un site statique en HTML, CSS et JavaScript :

- 🪢 **Logos** du site ;
- 🏷️ **Badges SVG** ;
- 🎞️ **Illustrations et visuels** ;
- 🌐 **Images** utilisées dans les pages HTML, CSS et JS.

```text
   images/ ──► index.html   (balises <img>)
      │
      ├──────► style.css    (arrière-plans, si utilisés)
      │
      └──────► script.js    (visuels chargés dynamiquement, si utilisés)
```

---

## 🗂️ Structure

```text
images/
├── README.md        # ce document
├── SG@Art.jpg       # visuel principal du portfolio
├── logo.svg         # logo du site
├── anime.svg        # visuel animé
├── badge1.svg       # badge SVG
├── badge2.svg       # badge SVG
├── badge3.svg       # badge SVG
└── dedign-guide.md  # guide de design
```

> [!NOTE]
> Les descriptions ci-dessus sont déduites des noms de fichiers. Ajustez-les si leur rôle exact est différent.

---

## 🔧 Utilisation

Depuis `index.html`, référencez une image par son chemin relatif :

```html
<img src="images/logo.svg" alt="Logo SG@Art" width="120" height="120" loading="lazy" decoding="async">
```

Depuis `style.css`, le chemin part du fichier CSS :

```css
.hero {
  background-image: url("images/logo.svg");
}
```

> [!TIP]
> Indiquez `width` et `height` pour éviter les décalages de mise en page au chargement.

---

## ✅ Bonnes pratiques

| Règle | Détail |
|-------|--------|
| 🏷️ **Noms clairs** | Minuscules, tirets, sans espace ni accent : `logo-principal.svg` |
| ⚡ **Formats légers** | Préférez SVG, WEBP ou PNG ; réservez le JPG aux photos |
| 🧹 **Structure simple** | Pas de doublons ; un fichier = un usage |
| 📏 **Poids maîtrisé** | Compressez avant d'ajouter une image au dépôt |
| 🔁 **Cohérence** | Respectez la palette mauve `#8b5cf6` du projet |

```text
   Nouvelle image
        │
        ▼
   Nom clair ? ──non──► renommer
        │ oui
        ▼
   Format léger ? ──non──► convertir (SVG / WEBP / PNG)
        │ oui
        ▼
   Doublon ? ──oui──► réutiliser l'existant
        │ non
        ▼
   ✔ Ajouter à images/
```

---

## 🔐 Sécurité

Le site applique le principe de surface d'attaque minimale (voir le [README principal](../README.md#-sécurité)). Pour ce dossier :

- 🚫 **Aucun script dans un SVG** : pas de balise `<script>`, pas d'attributs `onload` ou `onclick`.
- 🔗 **Aucune référence externe** dans un SVG (`href` ou `xlink:href` vers un domaine tiers).
- 📥 **Chargement via `<img>`** : un SVG chargé ainsi n'exécute pas de script. Évitez `<object>`, `<iframe>` et l'insertion en ligne d'un SVG non vérifié.
- 🕵️ **Métadonnées** : retirez les données EXIF (position GPS, appareil, date) du JPG avant publication.
- 🧾 **Droits** : n'ajoutez que des visuels dont vous détenez les droits.
- 🛡️ **CSP** : les images sont compatibles avec `img-src 'self' data: blob:` décrite dans le README.

```text
   Fichier image
        │
   ┌────┴─────────────────────┐
   ▼                          ▼
  SVG                       JPG / PNG / WEBP
   │                          │
   ├─ sans <script>           ├─ EXIF retiré
   ├─ sans lien externe       └─ poids optimisé
   └─ chargé via <img>
        │                          │
        └────────────┬─────────────┘
                     ▼
              ✔ Prêt pour le dépôt
```

---

## ♿ Accessibilité

- Chaque image porteuse de sens doit avoir un `alt` **descriptif**.
- Une image purement décorative utilise `alt=""`.
- Le contraste du logo et des badges doit rester lisible sur fond clair et foncé.
- Si `anime.svg` est animé, respectez `prefers-reduced-motion` dans `style.css` :

```css
@media (prefers-reduced-motion: reduce) {
  .animated-visual { animation: none; }
}
```

---

## 🔍 À vérifier

| Point | Pourquoi |
|-------|----------|
| `dedign-guide.md` | Probable faute de frappe : à renommer en `design-guide.md` |
| `SG@Art.jpg` | Le `@` dans un nom de fichier pose des problèmes d'URL et de portabilité : préférez `sg-art.jpg` |
| `badge1.svg` à `badge3.svg` | Noms génériques : préférez des noms explicites (`badge-version.svg`…) |
| Métadonnées du JPG | Retirez l'EXIF avant publication |

> [!WARNING]
> Si vous renommez un fichier, mettez à jour toutes ses références dans `index.html`, `style.css`, `script.js` et la documentation.

---

<div align="center">

**SG@Art · création, motif et macramé**

`v1.3.0` · Stable

[↑ Retour en haut](#top) · [📄 README principal](../README.md)

</div>
