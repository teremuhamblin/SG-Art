<a id="top"></a>

<div align="center">

# 🗂️ SG@Art — Architecture & Structure

### Organisation du dépôt

**Édition `v1.4.0` · Stable**

[![Version](https://img.shields.io/badge/version-1.4.0-8b5cf6?style=for-the-badge)](https://github.com/teremuhamblin/SG-Art/releases)
[![Type](https://img.shields.io/badge/type-site_statique-8b5cf6?style=for-the-badge)](#-principes-darchitecture)
[![D%C3%A9pendances](https://img.shields.io/badge/d%C3%A9pendances-z%C3%A9ro-8b5cf6?style=for-the-badge)](#-principes-darchitecture)
[![Retour](https://img.shields.io/badge/%E2%86%90-README_principal-8b5cf6?style=for-the-badge)](../README.md)

</div>

---

## 🧱 Principes d’architecture

- Site statique en HTML, CSS et JavaScript natif.
- Zéro dépendance applicative.
- Zéro backend.
- Aperçu Canvas 2D.
- Exports SVG et JSON produits localement.

## 🗂️ Arborescence

```text
SG-Art/
├── index.html
├── style.css
├── script.js
├── README.md
├── ABOUT.md
├── LICENSE
├── images/
├── docs/
├── scripts/
└── .github/
```

## 🧩 Modules applicatifs

| Fichier | Rôle |
|---------|------|
| `index.html` | Structure sémantique et sections |
| `style.css` | Styles responsive, composants et états accessibles |
| `script.js` | Navigation, atelier, Canvas 2D, estimations et exports |

```text
index.html + style.css
          │
          ▼
       script.js
          │
  ┌───────┼────────┐
  ▼       ▼        ▼
Navigation Canvas Export
```

## 🔄 Flux d’exécution

1. Chargement du DOM.
2. Activation de la section correspondant au fragment d’URL.
3. Lecture de la graine, du nœud et de la densité.
4. Génération de l’aperçu Canvas 2D.
5. Export SVG ou JSON dans le navigateur.

## 📦 Dossiers de support

- `images/` : logo et ressources visuelles.
- `docs/` : documentation technique.
- `scripts/` : utilitaires locaux.
- `.github/` : contribution, sécurité et workflows.

---

<div align="center">

**SG@Art · création, motif et macramé**

`v1.4.0` · Stable

[↑ Retour en haut](#top) · [📄 README principal](../README.md)

</div>
