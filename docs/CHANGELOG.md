<a id="top"></a>

<div align="center">

# 📝 SG@Art — CHANGELOG

### Historique des versions

**Édition `v1.3.0` · Stable**

[![Version](https://img.shields.io/badge/version-1.3.0-8b5cf6?style=for-the-badge)](https://github.com/teremuhamblin/SG-Art/releases)
[![Format](https://img.shields.io/badge/format-Keep_a_Changelog-8b5cf6?style=for-the-badge)](https://keepachangelog.com/fr/1.1.0/)
[![Versionnage](https://img.shields.io/badge/versionnage-SemVer-8b5cf6?style=for-the-badge)](https://semver.org/lang/fr/)
[![Retour](https://img.shields.io/badge/%E2%86%90-README_principal-8b5cf6?style=for-the-badge)](../README.md)

</div>

---

## 📑 Sommaire

| # | Section | Contenu |
|---|---------|---------|
| 1 | [Lecture du changelog](#-lecture-du-changelog) | Conventions et légende |
| 2 | [v1.3.0](#-v130--stable) | Édition stable actuelle |
| 3 | [v1.2.0](#-v120--atelier-paramétrique) | Atelier paramétrique et exports |
| 4 | [v1.0.0](#-v100--fondation) | Fondation et identité visuelle |
| 5 | [Annoncé, non livré](#-annoncé-non-livré) | Anciennes entrées v2.0.0 à v10.0.0 |

**Accès rapide :** [Version actuelle](#-v130--stable) · [Non livré](#-annoncé-non-livré) · [README](../README.md)

---

## 📖 Lecture du changelog

| Symbole | Signification |
|:-------:|---------------|
| ✅ | Livré et présent dans le code |
| ⬜ | Annoncé dans d'anciens textes, **non implémenté** |
| 🔐 | Lié à la sécurité |

```text
   v1.0.0 ───────► v1.2.0 ───────► v1.3.0
   Fondation       Atelier +        Stable
                   exports          docs + sécurité
                                        ▲
                                     actuelle
```

> [!IMPORTANT]
> Une fonction n'est cochée ✅ que si elle existe dans le code livré. Toute nouvelle fonction doit inclure son implémentation, ses tests et une documentation vérifiable avant d'être annoncée.

---

## 🚀 v1.3.0 — Stable

### Documentation

- ✅ Refonte du `README.md` principal : sommaire opérationnel, badges mauves homogènes, schémas en texte.
- ✅ Mise à jour de `ABOUT.md`, `images/README.md` et `docs/README.md`.
- ✅ Suppression des mentions d'une « édition v10.0.0 » et des capacités non livrées.

### Sécurité 🔐

- ✅ Section Sécurité du README : garanties du projet, mesures recommandées et modèle de menace.
- ✅ Exemple de CSP et permissions minimales pour le workflow de déploiement.
- ✅ `scripts/create-archive.py` renforcé : exclusion des secrets (`.env*`, `.pem`, `.key`), liens symboliques ignorés, écriture atomique.

### Outillage

- ✅ Archive ZIP reproductible (dates et permissions normalisées).
- ✅ Exclusion de `node_modules`, `.venv` et des caches.

> [!NOTE]
> Les mesures de sécurité « recommandées » (CSP, validation des entrées, actions épinglées…) sont documentées. Elles ne sont comptées comme appliquées que lorsqu'elles sont présentes dans le code.

---

## 🧵 v1.2.0 — Atelier paramétrique

- ✅ Atelier : graine déterministe, type de nœud (plat, spirale, feston) et densité.
- ✅ Estimation indicative du nombre de brins et de la longueur de corde.
- ✅ Rendu progressif : WebGPU, puis WebGL2, puis Canvas 2D.
- ✅ Export du patron en **SVG** et des paramètres en **JSON**, dans le navigateur.
- ✅ Animation en pause quand la page ou l'aperçu n'est pas visible.
- ✅ Respect de `prefers-reduced-motion`, navigation clavier, zones de sécurité mobiles.
- ✅ Formulaire de contact via le client mail de l'appareil (`mailto:`).
- ✅ Bouton de vérification WebXR : il indique la disponibilité déclarée de l'API, sans démarrer de session.
- ✅ Script local `scripts/create-archive.py` pour créer `sg-art.zip`.

---

## 🌱 v1.0.0 — Fondation

- ✅ Base HTML, CSS et JavaScript.
- ✅ Identité visuelle « Macramé-Tech ».
- ✅ Sécurité GitHub : politique de signalement et gouvernance du dépôt.

---

## 🧭 Annoncé, non livré

Ces entrées proviennent d'un ancien changelog qui les présentait comme terminées. Elles **ne figurent pas dans le code livré** et ne sont pas des versions publiées. Elles servent uniquement de pistes.

| Ancienne version | Intitulé annoncé | Éléments annoncés | État |
|:----------------:|------------------|-------------------|:----:|
| `v2.0.0` | Quantum Macramé Expansion | Logo 3D, hologrammes, animations | ⬜ |
| `v3.0.0` | SG-Art Interactive | Galerie interactive, tressage numérique, parallax GPU | ⬜ |
| `v4.0.0` | SG-Art Pro Studio | Studio créatif, générateur de motifs, mode atelier, export PNG | ⬜ |
| `v5.0.0` | Quantum-Era Final Edition | IA Macramé-Tech, interface immersive, exposition virtuelle | ⬜ |
| `v6.0.0` | Neural Pattern Engine | Moteur neuronal génératif, IA locale | ⬜ |
| `v7.0.0` | Autonomous Studio | Création automatique, auto-curation, collections intelligentes | ⬜ |
| `v8.0.0` | Quantum-Mesh Renderer | Rendu 3D tressé, simulation physique des fibres, compute shaders | ⬜ |
| `v9.0.0` | Holo-Gallery | Galerie XR, navigation volumétrique | ⬜ |
| `v10.0.0` | Neural Macramé Quantum-Era | IA complète, interface neuro-réactive, sandbox GPU, audit IA | ⬜ |

```text
   Ancien changelog          Code livré (v1.3.0)
   ────────────────          ───────────────────
   v2.0.0 … v10.0.0   ──╳──►  non implémenté
   v1.0.0             ──────►  ✅ présent
   v1.2.0             ──────►  ✅ présent
```

> [!WARNING]
> Ne citez pas ces fonctions comme disponibles dans le portfolio, les badges ou la communication du projet.

---

<div align="center">

**SG@Art · création, motif et macramé**

`v1.3.0` · Stable

[↑ Retour en haut](#top) · [📄 README principal](../README.md)

</div>
