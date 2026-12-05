<a id="top"></a>

<div align="center">

# 🗂️ SG@Art — Architecture & Structure

### Organisation du dépôt

**Édition `v1.3.0` · Stable**

[![Version](https://img.shields.io/badge/version-1.3.0-8b5cf6?style=for-the-badge)](https://github.com/teremuhamblin/SG-Art/releases)
[![Type](https://img.shields.io/badge/type-site_statique-8b5cf6?style=for-the-badge)](#-principes-darchitecture)
[![D%C3%A9pendances](https://img.shields.io/badge/d%C3%A9pendances-z%C3%A9ro-8b5cf6?style=for-the-badge)](#-principes-darchitecture)
[![Retour](https://img.shields.io/badge/%E2%86%90-README_principal-8b5cf6?style=for-the-badge)](../README.md)

</div>

---

## 📑 Sommaire

| # | Section | Contenu |
|---|---------|---------|
| 1 | [Principes d'architecture](#-principes-darchitecture) | Choix structurants du projet |
| 2 | [Arborescence du dépôt](#-arborescence-du-dépôt) | Fichiers et dossiers racine |
| 3 | [Modules applicatifs](#-modules-applicatifs) | `index.html`, `style.css`, `script.js` |
| 4 | [Flux d'exécution](#-flux-dexécution) | Du chargement à l'export |
| 5 | [Dossier `.github/`](#-dossier-github) | Gouvernance et automatisation |
| 6 | [Dossiers de support](#-dossiers-de-support) | `images/`, `docs/`, `scripts/` |
| 7 | [Points à vérifier](#-points-à-vérifier) | Cohérence du dépôt |

**Accès rapide :** [Arborescence](#-arborescence-du-dépôt) · [Modules](#-modules-applicatifs) · [`.github/`](#-dossier-github)

---

## 🧱 Principes d'architecture

- **Site statique** en HTML, CSS et JavaScript natif.
- **Zéro dépendance applicative** : ni gestionnaire de paquets, ni framework.
- **Zéro backend** : calculs et exports se font dans le navigateur, sans téléversement.
- **Rendu progressif** : WebGPU, puis WebGL2, puis Canvas 2D.

---

## 🗂️ Arborescence du dépôt

```text
SG-Art/
├── index.html            # page et sections accessibles
├── style.css             # thème responsive, composants, préférences utilisateur
├── script.js             # navigation, rendu paramétrique, exports
├── images/               # logo, visuels et ressources du portfolio
├── docs/                 # documentation, structure, usage, historique
├── .github/              # contribution, gouvernance, workflows
├── LICENSE               # conditions de licence du projet
├── README.md             # présentation principale
└── scripts/
    └── create-archive.py # création locale d'une archive ZIP
```

---

## 🧩 Modules applicatifs

| Fichier | Rôle |
|---------|------|
| 🌐 **`index.html`** | Structure sémantique et sections accessibles : Accueil, Atelier, Parcours, Collection, Contact |
| 🎨 **`style.css`** | Thème responsive, composants, états d'accessibilité, `prefers-reduced-motion`, zones de sécurité mobiles |
| ⚙️ **`script.js`** | Navigation, atelier paramétrique, choix du moteur de rendu, exports SVG et JSON |

```text
   style.css ───┐
   images/ ─────┼──► index.html ──► script.js
                                       │
                 ┌──────────────┬──────┴───────┐
                 ▼              ▼              ▼
            Navigation      Atelier         mailto:
                         paramétrique    (client mail)
                          │        │
                          ▼        ▼
                       Rendu     Exports
                    WebGPU /     SVG · JSON
                    WebGL2 /
                    Canvas 2D
```

---

## 🔄 Flux d'exécution

`script.js` initialise la navigation et l'atelier après le chargement du DOM, génère l'aperçu à partir des paramètres, puis sélectionne le moteur de rendu disponible. Les exports sont produits dans le navigateur, **sans téléversement**.

```text
   DOM chargé
       │
       ▼
   Initialisation ──► Navigation
       │
       ▼
   Atelier : graine + nœud + densité
       │
       ▼
   Génération du motif
       │
       ▼
   WebGPU ? ─non─► WebGL2 ? ─non─► Canvas 2D
       │ oui           │ oui            │
       └───────────────┴────────────────┘
                       ▼
            Aperçu + estimation de corde
                       │
                       ▼
               Export SVG / JSON (local)
```

---

## 🔧 Dossier `.github/`

Le dossier regroupe la gouvernance et l'automatisation du dépôt.

```text
.github/
├── CONTRIBUTING.md             # contribution, conventions, tests locaux
├── SECURITY.md                 # politique de sécurité et signalement
├── CODEOWNERS                  # responsables de revue
├── CODE_OF_CONDUCT.md          # règles de conduite
├── SUPPORT.md                  # canaux d'aide
├── PULL_REQUEST_TEMPLATE.md    # modèle de pull request
├── dependabot.yml              # surveillance des GitHub Actions
├── DISCUSSION_TEMPLATE/
│   └── general.yml             # formulaire de discussion
├── ISSUE_TEMPLATE/
│   ├── config.yml              # redirections (sécurité, discussions)
│   └── sg-art-issue.yml        # formulaire unifié d'issue
└── workflows/
    ├── deploy-pages.yml        # déploiement GitHub Pages
    ├── codeql.yml              # analyse statique (à vérifier)
    ├── security-audit.yml      # détection de secrets, CSP (à vérifier)
    └── quality-ci.yml          # validation HTML/CSS/JS, liens (à vérifier)
```

| Fichier | Rôle | Statut |
|---------|------|:------:|
| `CONTRIBUTING.md`, `SECURITY.md` | Référencés par le README principal | ✅ |
| `workflows/deploy-pages.yml` | Déploiement GitHub Pages, référencé par le badge du README | ✅ |
| Autres fichiers | Listés dans une ancienne version de ce document | 🔍 À vérifier |

> [!IMPORTANT]
> Ne gardez dans cette arborescence que les fichiers qui existent réellement dans le dépôt.

---

## 📦 Dossiers de support

| Dossier | Contenu |
|---------|---------|
| 🖼️ **`images/`** | Logo, badges SVG, illustrations et visuels. Voir [`images/README.md`](../images/README.md) |
| 📚 **`docs/`** | [`README.md`](./README.md) · [`usage.md`](./usage.md) · [`structure.md`](./structure.md) · [`CHANGELOG.md`](./CHANGELOG.md) · [`ROADMAP.md`](./ROADMAP.md) |
| 🛠️ **`scripts/`** | `create-archive.py` : crée `sg-art.zip` à la racine, sans dépendance |

---

## 🔍 Points à vérifier

| Point | Pourquoi |
|-------|----------|
| Fichiers de `.github/` | Retirer ceux qui n'existent pas, notamment les workflows CodeQL, audit et CI |
| `LICENSE` | Le contenu et le nom de la licence se lisent dans le fichier lui-même |
| `docs/ROADMAP.md` | Ajouté à la liste de `docs/` : vérifiez qu'il existe |
| Rôle exact de chaque workflow | À confirmer d'après le contenu des fichiers YAML |

---

<div align="center">

**SG@Art · création, motif et macramé**

`v1.3.0` · Stable

[↑ Retour en haut](#top) · [📄 README principal](../README.md) · [📚 Documentation](./README.md)

</div>
