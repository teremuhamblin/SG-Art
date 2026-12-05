<a id="top"></a>

<div align="center">

# 🗺️ SG@Art — ROADMAP

### Feuille de route du projet

**Édition `v1.3.0` · Stable**

[![Version](https://img.shields.io/badge/version-1.3.0-8b5cf6?style=for-the-badge)](https://github.com/teremuhamblin/SG-Art/releases)
[![Statut](https://img.shields.io/badge/statut-stable-8b5cf6?style=for-the-badge)](#-où-en-est-le-projet)
[![Pistes](https://img.shields.io/badge/pistes-non_engag%C3%A9es-8b5cf6?style=for-the-badge)](#-pistes-futures)
[![Retour](https://img.shields.io/badge/%E2%86%90-README_principal-8b5cf6?style=for-the-badge)](../README.md)

</div>

---

## 📑 Sommaire

| # | Section | Contenu |
|---|---------|---------|
| 1 | [Principes](#-principes) | Règles de la feuille de route |
| 2 | [Où en est le projet](#-où-en-est-le-projet) | Jalons réalisés |
| 3 | [Pistes futures](#-pistes-futures) | Prochaines étapes proposées |
| 4 | [Idées à long terme](#-idées-à-long-terme) | Ambitions non engagées |
| 5 | [Critères de livraison](#-critères-de-livraison) | Quand une fonction est « livrée » |
| 6 | [Vision](#-vision) | Direction du projet |

**Accès rapide :** [Jalons](#-où-en-est-le-projet) · [Prochaines étapes](#-pistes-futures) · [Critères](#-critères-de-livraison)

---

## 🧭 Principes

- Un jalon n'est marqué ✅ que s'il existe dans le code livré.
- Les pistes futures sont des **intentions**, sans engagement de date.
- Rien n'est annoncé comme disponible sans implémentation, tests et documentation vérifiable.

| Symbole | Signification |
|:-------:|---------------|
| ✅ | Livré et présent dans le code |
| 🔜 | Piste proposée à court terme |
| 💡 | Idée à long terme, non engagée |

---

## ✅ Où en est le projet

```text
   v1.0 ───────────► v1.2 ───────────► v1.3 ─ ─ ─ ─► v1.4 ─ ─ ─ ─► v1.5 ─ ─ ─► v2.0
   Fondation         Atelier +          Stable         Qualité        Exports      Idées
                     exports            docs + sécu    et tests       étendus      long terme
                                           ▲
                                        vous êtes ici
```

| Version | Jalon | État |
|:-------:|-------|:----:|
| `v1.0` | Fondation et identité visuelle : base HTML, CSS, JS, sécurité GitHub | ✅ |
| `v1.2` | Atelier paramétrique, rendu progressif, exports SVG et JSON, accessibilité de base | ✅ |
| `v1.3` | Édition stable : documentation refondue, sécurité documentée, archive ZIP renforcée | ✅ |

---

## 🔜 Pistes futures

Ces étapes sont cohérentes avec le périmètre actuel (site statique, sans backend). Les numéros de version sont indicatifs.

### v1.4 — Qualité et sécurité

- 🔜 Appliquer une **CSP** via `<meta>` et retirer les scripts et styles en ligne.
- 🔜 Valider et borner les entrées de l'atelier (graine, densité, type de nœud).
- 🔜 Épingler les actions GitHub par SHA et limiter les `permissions` des workflows.
- 🔜 Ajouter des **tests** de la génération de motifs et des exports.

### v1.5 — Exports et mesures

- 🔜 Mesures de performance **reproductibles** (protocole documenté).
- 🔜 Améliorer la précision de l'estimation de corde, toujours indicative.
- 🔜 Étendre les paramètres exportés en JSON (avec schéma documenté).

```text
   v1.4                         v1.5
   ────                         ────
   CSP ─────────┐               Mesures ──────┐
   Validation ──┼─► Sécurisé    Estimation ───┼─► Mesurable
   Tests ───────┘               Export JSON ──┘
```

---

## 💡 Idées à long terme

Ces idées apparaissaient dans d'anciens textes. Elles **ne sont pas implémentées** et ne sont pas planifiées.

| Idée | Prérequis avant toute annonce |
|------|-------------------------------|
| Galerie immersive **WebXR** | Implémentation, tests sur casques, documentation |
| Export **glTF / USDZ** | Implémentation, validation des fichiers, documentation |
| **Simulation physique** des fibres | Modèle documenté, mesures reproductibles |
| **Assistance générative** | Implémentation, cadre éthique, documentation |

> [!WARNING]
> Ne présentez aucune de ces idées comme disponible dans le portfolio, les badges ou la communication du projet.

---

## ✅ Critères de livraison

```text
   Idée ──► Implémentation ──► Tests ──► Documentation ──► Annonce
                                                              │
                                              (seulement si les 3 étapes
                                               précédentes sont validées)
```

Une fonction passe de 💡 ou 🔜 à ✅ uniquement lorsque :

1. son code est présent dans le dépôt ;
2. ses tests passent ;
3. sa documentation est vérifiable ([`usage.md`](./usage.md), [`structure.md`](./structure.md)) ;
4. elle est consignée dans le [`CHANGELOG.md`](./CHANGELOG.md).

---

## 🎯 Vision

SG@Art reste un **portfolio créatif et un atelier paramétrique de macramé** : simple, élégant et créatif, utilisable sans installation ni backend. La priorité est de consolider la qualité, la sécurité et l'accessibilité avant d'élargir le périmètre.

Les ambitions plus larges (immersion, simulation, génération) restent des pistes ouvertes. Elles ne seront annoncées qu'une fois livrées.

---

<div align="center">

**SG@Art · création, motif et macramé**

`v1.3.0` · Stable

[↑ Retour en haut](#top) · [📄 README principal](../README.md) · [📝 CHANGELOG](./CHANGELOG.md)

</div>
