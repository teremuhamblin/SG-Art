<a id="top"></a>

<div align="center">

# 🎨 SG@Art — Design System

### Direction artistique, identité visuelle et accessibilité

**Édition `v1.3.0` · Stable**

[![Version](https://img.shields.io/badge/version-1.3.0-8b5cf6?style=for-the-badge)](https://github.com/teremuhamblin/SG-Art/releases)
[![Couleur](https://img.shields.io/badge/couleur-mauve_%238b5cf6-8b5cf6?style=for-the-badge)](#-palette)
[![Accessibilité](https://img.shields.io/badge/accessibilit%C3%A9-clavier_%26_reduced--motion-8b5cf6?style=for-the-badge)](#-accessibilité)
[![Retour](https://img.shields.io/badge/%E2%86%90-README_principal-8b5cf6?style=for-the-badge)](../README.md)

</div>

---

## 📑 Sommaire

| # | Section | Contenu |
|---|---------|---------|
| 1 | [Direction artistique](#-direction-artistique) | Style et principes |
| 2 | [Palette](#-palette) | Couleurs du projet |
| 3 | [Identité visuelle](#-identité-visuelle) | Logo, badges, visuels |
| 4 | [Typographie](#-typographie) | Polices et hiérarchie |
| 5 | [Accessibilité](#-accessibilité) | Contrastes, clavier, mouvement |
| 6 | [Animations et sobriété](#-animations-et-sobriété) | Rendu et économie d'énergie |
| 7 | [Points à vérifier](#-points-à-vérifier) | Cohérence avec `style.css` |

**Accès rapide :** [Palette](#-palette) · [Badges](#-identité-visuelle) · [Accessibilité](#-accessibilité)

---

## ✨ Direction artistique

- **Thème :** création graphique et macramé (nœuds plat, spirale et feston), dans une esthétique mauve moderne et sobre.
- **Principes :** simplicité, élégance, créativité.
- **Cohérence :** une couleur signature unique, utilisée de façon homogène pour les badges, les accents et les schémas.
- **Architecture CSS :** feuille `style.css` sans framework, avec thème responsive et états d'accessibilité.

---

## 🟣 Palette

| Rôle | Couleur | Usage |
|------|:-------:|-------|
| **Mauve signature** | `#8b5cf6` | Badges, accents, bordures de mise en avant |
| **Mauve d'appui** | `#7c3aed` | Liens, traits, textes de petite taille sur fond clair |
| **Mauve clair** | `#ede9fe` | Fonds de composants, remplissages |
| **Mauve très clair** | `#faf5ff` | Fonds de sections |

```text
   ┌─────────┬─────────┬─────────┬─────────┐
   │ #faf5ff │ #ede9fe │ #8b5cf6 │ #7c3aed │
   │  fond   │  fond+  │ signa-  │ appui   │
   │         │         │  ture   │         │
   └─────────┴─────────┴─────────┴─────────┘
      clair ◄──────────────────────► foncé
```

> [!NOTE]
> Les valeurs de thème effectives sont définies dans [`style.css`](../style.css), qui reste la source de vérité.

---

## 🪪 Identité visuelle

| Élément | Description |
|---------|-------------|
| 💠 **Logo** | Logo vectoriel SVG dans [`images/`](../images/) |
| 🏷️ **Badges** | Style `for-the-badge`, tous en mauve `#8b5cf6` |
| 🖼️ **Visuels** | Illustrations et visuels du portfolio, dans `images/` |
| 🎞️ **SVG animé** | Visuel animé dans `images/`, soumis à `prefers-reduced-motion` |

```text
   Logo ─────┐
   Badges ───┼──► Identité SG@Art ──► README · docs · site
   Visuels ──┘
```

**Règle des badges :** conservez un mauve unique. Seul le badge de workflow GitHub Actions garde la couleur de l'état du déploiement, car on ne peut pas la forcer.

---

## 🔤 Typographie

Les polices et leurs replis sont déclarés dans [`style.css`](../style.css). Recommandations générales :

| Usage | Recommandation |
|-------|----------------|
| Titres | Police sans empattement, graisse forte |
| Interface | Police lisible, graisse 400 à 600 |
| Graines et métriques | Police à chasse fixe |
| Replis | Toujours prévoir `system-ui, sans-serif` ou `monospace` |

---

## ♿ Accessibilité

- **Navigation clavier :** tous les éléments interactifs doivent être atteignables, avec un état de focus visible.
- **Mouvement réduit :** respect de la règle `prefers-reduced-motion`.
- **Mobile :** prise en compte des zones de sécurité des appareils (*safe areas*).
- **Textes alternatifs :** chaque image porteuse de sens a un `alt` descriptif.

```css
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
```

### Contrastes

Visez au minimum le niveau **WCAG 2.2 AA** : 4,5:1 pour le texte courant, 3:1 pour le grand texte et les composants d'interface.

| Combinaison | Ratio approximatif | Usage conseillé |
|-------------|:------------------:|-----------------|
| `#8b5cf6` sur blanc | ≈ 4,2:1 | Grands textes, éléments décoratifs |
| `#7c3aed` sur blanc | ≈ 5,7:1 | Texte courant, liens |

> [!WARNING]
> Ces ratios sont des estimations. Mesurez-les avec un outil dédié avant de revendiquer un niveau de conformité. Aucun niveau WCAG n'est affirmé par ce document.

---

## ⚡ Animations et sobriété

- **Animations légères :** transitions CSS et SVG simples, sans surcharge du processeur.
- **Rendu progressif :** WebGPU si disponible, puis WebGL2, puis Canvas 2D.
- **Mise en pause :** l'animation s'arrête quand la page ou l'aperçu n'est pas visible.
- **Mouvement réduit :** les animations s'adoucissent ou s'arrêtent selon la préférence système.

```text
   Page visible ? ──oui──► Animation active
        │ non
        ▼
   Animation en pause (économie d'énergie)
        │
   Mouvement réduit demandé ? ──oui──► Animation désactivée
```

---

## 🔍 Points à vérifier

| Point | Pourquoi |
|-------|----------|
| Polices de `style.css` | Compléter la section Typographie avec les polices réelles |
| Variables CSS | Aligner la palette avec les jetons réellement déclarés |
| SVG animé (`anime.svg`) | Confirmer qu'il respecte `prefers-reduced-motion` |
| Contrastes | Mesurer les ratios réels avec un outil |

---

<div align="center">

**SG@Art · création, motif et macramé**

`v1.3.0` · Stable

[↑ Retour en haut](#top) · [📄 README principal](../README.md) · [📚 Documentation](./README.md)

</div>
