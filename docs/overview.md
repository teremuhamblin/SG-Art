<a id="top"></a>

<div align="center">

# 🧶 SG@Art — Présentation

### Portfolio créatif & atelier paramétrique de macramé

**Édition `v1.3.0` · Stable**

[![Version](https://img.shields.io/badge/version-1.3.0-8b5cf6?style=for-the-badge)](https://github.com/teremuhamblin/SG-Art/releases)
[![Type](https://img.shields.io/badge/type-site_statique-8b5cf6?style=for-the-badge)](#-caractéristiques-clés)
[![Backend](https://img.shields.io/badge/backend-aucun-8b5cf6?style=for-the-badge)](#-caractéristiques-clés)
[![Retour](https://img.shields.io/badge/%E2%86%90-README_principal-8b5cf6?style=for-the-badge)](../README.md)

</div>

---

## 📑 Sommaire

| # | Section | Contenu |
|---|---------|---------|
| 1 | [Présentation](#-présentation) | Ce qu'est SG@Art |
| 2 | [Vision](#-vision) | Valeurs et objectif |
| 3 | [Caractéristiques clés](#-caractéristiques-clés) | Ce que le code livre |
| 4 | [Principe de fonctionnement](#-principe-de-fonctionnement) | De la graine à l'export |
| 5 | [Hors périmètre](#-hors-périmètre) | Ce qui n'existe pas |

**Accès rapide :** [Vision](#-vision) · [Caractéristiques](#-caractéristiques-clés) · [Hors périmètre](#-hors-périmètre)

---

## 🎨 Présentation

**SG@Art** associe un **portfolio artistique** dédié à la création graphique et au macramé à un **atelier paramétrique interactif**. L'atelier permet de modifier une graine, un type de nœud et une densité pour visualiser un motif, d'en obtenir une estimation indicative de corde et d'exporter le patron.

Le projet est un **site statique** en HTML, CSS et JavaScript natif. Il se consulte sans installation applicative ni service backend.

---

## 🧭 Vision

Proposer une expérience **simple, élégante et créative**, accessible à tous et respectueuse des données :

| Valeur | Traduction concrète |
|--------|---------------------|
| ✨ **Simplicité** | Aucune installation, aucun backend, exports en un clic |
| 🔮 **Élégance** | Thème mauve cohérent, interface responsive |
| 🧶 **Créativité** | Motifs reproductibles par graine : plat, spirale ou feston |

---

## ⭐ Caractéristiques clés

| Domaine | Détail |
|---------|--------|
| 🧵 **Atelier paramétrique** | Graine déterministe, type de nœud (plat, spirale, feston) et densité |
| 📏 **Estimation de corde** | Nombre de brins et longueur, **indicatifs**, pas un métrage de fabrication garanti |
| 🖥️ **Rendu progressif** | WebGPU si disponible, puis WebGL2, puis Canvas 2D |
| 📤 **Exports locaux** | Patron en **SVG**, paramètres en **JSON**, générés dans le navigateur |
| ♿ **Accessibilité** | Navigation clavier, interface responsive, respect de `prefers-reduced-motion`, zones de sécurité mobiles |
| 🔋 **Sobriété** | Animation en pause quand la page ou l'aperçu n'est pas visible |
| 🛡️ **Socle léger** | Zéro dépendance applicative, zéro backend, aucun envoi de données |
| ✉️ **Contact** | Ouverture du client mail de l'appareil (`mailto:`) |

---

## 🔄 Principe de fonctionnement

```text
   Graine + Nœud + Densité
            │
            ▼
   Génération du motif (déterministe)
            │
            ▼
   WebGPU ? ─non─► WebGL2 ? ─non─► Canvas 2D
       │ oui           │ oui            │
       └───────────────┴────────────────┘
                       ▼
        Aperçu + estimation de corde
                       │
                ┌──────┴──────┐
                ▼             ▼
               SVG           JSON
            (local, sans téléversement)
```

Pour l'architecture détaillée, voir [`structure.md`](./structure.md). Pour le lancement et l'utilisation, voir [`usage.md`](./usage.md).

---

## ⚠️ Hors périmètre

Les capacités suivantes **ne sont pas implémentées** dans le code livré :

- IA générative autonome et moteur neuronal ;
- simulation physique de fibres ;
- galerie immersive WebXR (le bouton WebXR vérifie seulement la disponibilité déclarée de l'API) ;
- export glTF/USDZ.

> [!IMPORTANT]
> Toute fonction ajoutée doit inclure son implémentation, ses tests et une documentation vérifiable avant d'être annoncée comme disponible. Voir la [`ROADMAP.md`](./ROADMAP.md).

---

<div align="center">

**SG@Art · création, motif et macramé**

`v1.3.0` · Stable

[↑ Retour en haut](#top) · [📄 README principal](../README.md) · [📚 Documentation](./README.md)

</div>
