<a id="top"></a>

<div align="center">

# 📚 SG@Art — Documentation

### Guide technique du dossier `docs/`

**Version `v1.3.0` · Stable**

[![Version](https://img.shields.io/badge/version-1.3.0-8b5cf6?style=for-the-badge)](https://github.com/teremuhamblin/SG-Art/releases)
[![Statut](https://img.shields.io/badge/statut-stable-8b5cf6?style=for-the-badge)](#-statut)
[![Docs](https://img.shields.io/badge/docs-4_documents-8b5cf6?style=for-the-badge)](#-contenu-du-dossier)
[![Sécurité](https://img.shields.io/badge/s%C3%A9curit%C3%A9-politique_active-8b5cf6?style=for-the-badge)](../.github/SECURITY.md)
[![Retour](https://img.shields.io/badge/%E2%86%90-README_principal-8b5cf6?style=for-the-badge)](../README.md)

</div>

---

## 📑 Sommaire

| # | Section | Contenu |
|---|---------|---------|
| 1 | [Présentation](#-présentation) | Rôle du dossier `docs/` |
| 2 | [Contenu du dossier](#-contenu-du-dossier) | Documents disponibles |
| 3 | [Objectifs](#-objectifs) | Ce que la documentation couvre |
| 4 | [Fichiers principaux](#-fichiers-principaux) | `index.html`, `style.css`, `script.js` |
| 5 | [Parcours de lecture](#-parcours-de-lecture) | Par où commencer |
| 6 | [Principe de vérifiabilité](#-principe-de-vérifiabilité) | Règle de rédaction |
| 7 | [Statut](#-statut) | État de la documentation |

**Accès rapide :** [Documents](#-contenu-du-dossier) · [Parcours](#-parcours-de-lecture) · [README principal](../README.md)

---

## 🎨 Présentation

Le dossier `docs/` regroupe la documentation technique de **SG@Art**, un portfolio créatif et un atelier paramétrique de macramé. Le projet est un **site statique** en HTML, CSS et JavaScript natif, sans backend ni dépendance applicative.

La documentation décrit uniquement le code présent dans le dépôt. Elle ne suppose ni IA autonome, ni simulation physique de fibres, ni galerie immersive WebXR complète.

---

## 🗂️ Contenu du dossier

| Document | Description |
|----------|-------------|
| **[`README.md`](./README.md)** | Cet index de la documentation |
| **[`usage.md`](./usage.md)** | Lancement local (`localhost` ou HTTPS), utilisation de l'atelier et exports |
| **[`structure.md`](./structure.md)** | Architecture du dépôt (`index.html`, `style.css`, `script.js`, `images/`, `.github/`) |
| **[`CHANGELOG.md`](./CHANGELOG.md)** | Historique des versions |

**À la racine du projet :** [`README.md`](../README.md) · [`LICENSE`](../LICENSE) · [`CONTRIBUTING.md`](../.github/CONTRIBUTING.md) · [`SECURITY.md`](../.github/SECURITY.md)

```text
SG-Art/
├── README.md              ← présentation générale
├── LICENSE
├── .github/               ← contribution, sécurité, workflows
└── docs/
    ├── README.md          ← vous êtes ici
    ├── usage.md
    ├── structure.md
    └── CHANGELOG.md
```

---

## 🎯 Objectifs

- **Documenter l'architecture :** navigation, atelier paramétrique, rendu progressif (WebGPU, puis WebGL2, puis Canvas 2D) et exports locaux.
- **Consigner les standards :** accessibilité (navigation clavier, `prefers-reduced-motion`, zones de sécurité mobiles), sobriété (animation en pause quand la page est masquée) et sécurité (aucune dépendance, aucun envoi de données).
- **Faciliter les contributions :** fournir un socle clair pour la personnalisation, les exports **SVG** et **JSON**, et la maintenance.

---

## 🧩 Fichiers principaux

| Fichier | Rôle |
|---------|------|
| **`index.html`** | Page et sections accessibles : Accueil, Atelier, Parcours, Collection, Contact |
| **`style.css`** | Thème responsive, composants, états d'accessibilité et préférences utilisateur |
| **`script.js`** | Navigation, rendu paramétrique, exports SVG et JSON, choix du moteur de rendu |

```text
   index.html ──┐
   style.css ───┼──► Navigateur ──► Atelier ──► Aperçu ──► SVG · JSON
   script.js ───┘
```

---

## 🧭 Parcours de lecture

```text
   Découvrir        Installer          Comprendre         Suivre
       │                │                  │                │
       ▼                ▼                  ▼                ▼
  README racine ──► usage.md ──► structure.md ──► CHANGELOG.md
```

1. Lisez le [`README.md`](../README.md) principal pour la vue d'ensemble.
2. Suivez [`usage.md`](./usage.md) pour lancer le site et utiliser l'atelier.
3. Consultez [`structure.md`](./structure.md) pour comprendre l'organisation du dépôt.
4. Vérifiez [`CHANGELOG.md`](./CHANGELOG.md) pour l'historique des versions.

---

## ✅ Principe de vérifiabilité

> [!IMPORTANT]
> Toute fonction ajoutée au projet doit inclure son implémentation, ses tests et une documentation vérifiable **avant** d'être annoncée comme disponible.

Les capacités suivantes ne sont **pas** implémentées dans le code livré : IA générative autonome, simulation physique de fibres, galerie XR, formats glTF/USDZ. Aucune métrique de performance n'est publiée, faute de mesure reproductible.

---

## 📌 Statut

**Documentation alignée sur l'édition `v1.3.0` Stable.**

| Élément | État |
|---------|:----:|
| Cohérence avec le README principal | ✅ |
| Fonctions décrites présentes dans le code | ✅ |
| Fonctions non livrées signalées comme telles | ✅ |

---

<div align="center">

**SG@Art · création, motif et macramé**

`v1.3.0` · Stable

[↑ Retour en haut](#top) · [📄 README principal](../README.md)

</div>
