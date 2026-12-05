<a id="top"></a>

<div align="center">

# 🧶 À propos de SG@Art

### Manifeste, identité visuelle & histoire du projet

**Édition `v1.3.0` · Stable**

[![Version](https://img.shields.io/badge/version-1.3.0-8b5cf6?style=for-the-badge)](https://github.com/teremuhamblin/SG-Art/releases)
[![Statut](https://img.shields.io/badge/statut-stable-8b5cf6?style=for-the-badge)](#-limites-assumées)
[![Design](https://img.shields.io/badge/design-mauve_%238b5cf6-8b5cf6?style=for-the-badge)](#-identité-visuelle)
[![Accessibilité](https://img.shields.io/badge/accessibilit%C3%A9-clavier_%26_reduced--motion-8b5cf6?style=for-the-badge)](#-engagements)
[![Sécurité](https://img.shields.io/badge/s%C3%A9curit%C3%A9-politique_active-8b5cf6?style=for-the-badge)](./.github/SECURITY.md)
[![Licence](https://img.shields.io/badge/licence-voir_LICENSE-8b5cf6?style=for-the-badge)](./LICENSE)

*Simplicité · Élégance · Créativité*

</div>

---

## 📑 Sommaire

| # | Section | Contenu |
|---|---------|---------|
| 1 | [Genèse](#-genèse) | D'où vient SG@Art |
| 2 | [Vision](#-vision) | Les trois valeurs fondatrices |
| 3 | [Identité visuelle](#-identité-visuelle) | Palette, logos, badges, typographie |
| 4 | [Ce que SG@Art propose](#-ce-que-sgart-propose) | Créations, styles, modules (v1.3.0) |
| 5 | [Évolution du projet](#-évolution-du-projet) | Parcours des versions |
| 6 | [Engagements](#-engagements) | Accessibilité, sobriété, sécurité |
| 7 | [Limites assumées](#-limites-assumées) | Ce qui n'existe pas encore |
| 8 | [Feuille de route](#-feuille-de-route) | Pistes non livrées |
| 9 | [Lexique](#-lexique) | Termes clés |
| 10 | [Ressources](#-ressources) | Documentation et licence |

**Accès rapide :** [README](./README.md) · [Vision](#-vision) · [Identité](#-identité-visuelle) · [Limites](#-limites-assumées)

---

## 🌱 Genèse

**SG@Art** est un projet personnel qui réunit trois choses : l'**art du macramé**, le **design web** et une **identité visuelle moderne**. Le site présente des créations, des styles, des badges, des logos et des modules artistiques.

Aujourd'hui, en `v1.3.0`, SG@Art est un **site statique** en HTML, CSS et JavaScript natif. Il combine un portfolio et un **atelier paramétrique** qui permet de :

- choisir une **graine**, un **type de nœud** (plat, spirale, feston) et une **densité** ;
- visualiser un motif déterministe ;
- obtenir une **estimation indicative** de corde ;
- exporter le patron en **SVG** et les paramètres en **JSON**, directement dans le navigateur.

> [!NOTE]
> Ce document décrit le projet tel qu'il existe dans le dépôt. Pour le détail technique, consultez le [`README.md`](./README.md).

```text
        Macramé ──────┐
                      │
        Design web ───┼────►  SG@Art  ────►  Portfolio + Atelier
                      │
        Identité ─────┘
        visuelle
```

---

## 💎 Vision

La devise d'origine n'a pas changé : ***Simplicité, élégance, créativité***.

| Valeur | Esprit d'origine | Ce que cela donne en `v1.3.0` |
|--------|------------------|-------------------------------|
| ✨ **Simplicité** | Lecture claire, accès direct aux œuvres | Aucune installation, aucun backend, aucune dépendance applicative ; exports en un clic |
| 🔮 **Élégance** | Mise en page soignée, logos et badges harmonisés | Thème mauve unifié, interface responsive, rendu progressif WebGPU, WebGL2 puis Canvas 2D |
| 🧶 **Créativité** | Styles variés, motifs originaux | Motifs paramétriques reproductibles par graine, plusieurs types de nœuds |

---

## 🎨 Identité visuelle

La couleur signature est le **mauve** `#8b5cf6`. Elle est utilisée de façon cohérente pour les badges, les accents et les schémas.

| Élément | Choix |
|---------|-------|
| 🟣 **Couleur principale** | `#8b5cf6` (mauve) |
| 💜 **Teinte d'appui** | `#7c3aed` (liens et traits) |
| 🌸 **Fonds clairs** | `#ede9fe` et `#faf5ff` |
| 🏷️ **Badges** | Style `for-the-badge`, tous en mauve |
| 💠 **Logos et visuels** | Dossier [`images/`](./images/) |

```text
   Palette SG@Art
   ┌────────┬────────┬────────┬────────┐
   │ #faf5ff│ #ede9fe│ #8b5cf6│ #7c3aed│
   │  fond  │  fond+ │ signa- │ appui  │
   │        │        │  ture  │        │
   └────────┴────────┴────────┴────────┘
      clair ◄────────────────────► foncé
```

> [!TIP]
> Les polices exactes et les valeurs de thème sont définies dans [`style.css`](./style.css), qui reste la source de vérité.

---

## 🧩 Ce que SG@Art propose

| Domaine | Contenu livré en `v1.3.0` |
|---------|---------------------------|
| 🧵 **Créations** | Section Collection du portfolio |
| 🎭 **Styles** | Thème responsive, préférences utilisateur respectées |
| 🏷️ **Badges** | Version, statut, technologies, sécurité, licence |
| 💠 **Logos** | Logo et visuels du portfolio |
| 🧪 **Atelier paramétrique** | Graine, nœud, densité, estimation de corde, exports SVG et JSON |
| 🖥️ **Rendu** | WebGPU si disponible, sinon WebGL2, sinon Canvas 2D |
| ✉️ **Contact** | Ouverture du client mail de l'appareil (`mailto:`) |

```text
   Portfolio ─────────────► Accueil · Parcours · Collection · Contact
       │
       └──► Atelier ──► Graine + Nœud + Densité
                              │
                              ▼
                   Aperçu + estimation de corde
                              │
                    ┌─────────┴─────────┐
                    ▼                   ▼
                  SVG                 JSON
```

---

## 🧬 Évolution du projet

Cette section ne liste que ce qui est vérifiable. Pour le détail version par version, la référence est [`docs/CHANGELOG.md`](./docs/CHANGELOG.md).

| Version | Jalon | Statut |
|:-------:|-------|:------:|
| `v1.0.0` | Fondation : macramé, design web, identité visuelle, logos, badges | ✅ |
| `v1.x` | Itérations intermédiaires, voir le [`CHANGELOG`](./docs/CHANGELOG.md) | ✅ |
| `v1.2.0` | Atelier paramétrique, exports SVG et JSON, rendu progressif | ✅ |
| `v1.3.0` | **Édition stable** : README et documentation refondus, sécurité renforcée, badges mauves | 🚀 **Actuelle** |

```text
   v1.0.0 ───────► v1.x ───────► v1.2.0 ───────► v1.3.0
   Fondation       Itérations    Atelier +        Stable
   identité                      exports          docs + sécurité
                                                      ▲
                                                   vous êtes ici
```

> [!IMPORTANT]
> Les versions `v2.0.0` à `v10.0.0` mentionnées dans d'anciens textes **n'existent pas dans le code livré**. Elles ne sont pas présentées comme des jalons réalisés.

---

## 🌿 Engagements

| Engagement | Mise en œuvre actuelle |
|------------|------------------------|
| ♿ **Accessibilité** | Navigation clavier, interface responsive, respect de `prefers-reduced-motion`, zones de sécurité mobiles |
| 🔋 **Sobriété** | Animation mise en pause quand la page ou l'aperçu n'est pas visible |
| 🔒 **Vie privée** | Aucun envoi de données : calculs et exports sont locaux ; pas de backend |
| 🛡️ **Sécurité** | Zéro dépendance applicative, politique de signalement dans [`.github/SECURITY.md`](./.github/SECURITY.md), mesures recommandées détaillées dans le [`README`](./README.md#-sécurité) |

```text
   Vos données ──► Navigateur ──► Fichier SVG / JSON
                       │
                       ╳──► Aucun serveur, aucun traceur déclaré
```

---

## ⚠️ Limites assumées

- L'aperçu est une **visualisation paramétrique**, pas un simulateur physique de fibres.
- L'estimation de corde est **indicative**, pas un métrage de fabrication garanti.
- Le test WebXR vérifie seulement la disponibilité déclarée de l'API : il n'y a **pas de galerie XR**.
- Les formats **glTF/USDZ** et l'**IA générative autonome** ne sont pas implémentés.
- Aucune métrique de performance n'est publiée, faute de mesure reproductible.

---

## 🧭 Feuille de route

Ces pistes sont des **idées**, pas des fonctions disponibles. Toute fonction ajoutée doit inclure son implémentation, ses tests et une documentation vérifiable avant d'être annoncée.

| Piste | État |
|-------|:----:|
| Export glTF/USDZ | 💡 Idée |
| Galerie immersive WebXR | 💡 Idée |
| Simulation physique des fibres | 💡 Idée |
| Assistance générative | 💡 Idée |
| Mesures de performance reproductibles | 💡 Idée |

---

## 📚 Lexique

| Terme | Définition |
|-------|------------|
| 🪢 **Macramé** | Art textile fondé sur l'enchaînement de nœuds, sans aiguille ni crochet |
| 🌱 **Graine (seed)** | Valeur qui rend un motif reproductible à l'identique |
| 🧵 **Nœud** | Type de motif : plat, spirale ou feston |
| 📏 **Densité** | Niveau de remplissage du motif |
| 🖥️ **Rendu progressif** | Repli automatique : WebGPU, puis WebGL2, puis Canvas 2D |
| 📤 **Export local** | Fichier produit dans le navigateur, sans téléversement |

---

## 📜 Ressources

- 🏠 [`README.md`](./README.md) : démarrage et documentation principale
- 📁 [`docs/structure.md`](./docs/structure.md) : structure du dépôt
- 📝 [`docs/CHANGELOG.md`](./docs/CHANGELOG.md) : historique des versions
- 🤝 [`.github/CONTRIBUTING.md`](./.github/CONTRIBUTING.md) : contribuer
- 🔐 [`.github/SECURITY.md`](./.github/SECURITY.md) : signaler une vulnérabilité
- ⚖️ [`LICENSE`](./LICENSE) : conditions applicables. Ne déduisez pas les droits de réutilisation des créations ou des exports à partir de ce document seul.

---

<div align="center">

**SG@Art · création, motif et macramé**

`v1.3.0` · Stable

[↑ Retour en haut](#top) · [📄 Aller au README](./README.md)

</div>
