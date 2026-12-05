<a id="top"></a>

<div align="center">

# 🧶 SG@Art

### Portfolio créatif & atelier paramétrique de macramé

**Version stable `v1.3.0`**

---

[![Déploiement GitHub Pages](https://github.com/teremuhamblin/SG-Art/actions/workflows/deploy-pages.yml/badge.svg?style=for-the-badge)](https://github.com/teremuhamblin/SG-Art/actions/workflows/deploy-pages.yml)

---

[![Version](https://img.shields.io/badge/version-1.3.0-000000?style=for-the-badge)](https://github.com/teremuhamblin/SG-Art/releases)
[![Statut](https://img.shields.io/badge/statut-stable-000000?style=for-the-badge)](#-limites-connues)

---

[![HTML](https://img.shields.io/badge/HTML-5-8b5cf6?style=for-the-badge&logo=html5&logoColor=white)](#-stack)
[![CSS](https://img.shields.io/badge/CSS-Responsive-8b5cf6?style=for-the-badge&logo=css3&logoColor=white)](#-stack)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-8b5cf6?style=for-the-badge&logo=javascript&logoColor=white)](#-stack)

---

[![Sécurité](https://img.shields.io/badge/s%C3%A9curit%C3%A9-politique_active-8b5cf6?style=for-the-badge)](./.github/SECURITY.md)
[![Licence](https://img.shields.io/badge/licence-voir_LICENSE-8b5cf6?style=for-the-badge)](./LICENSE)

---

**Site statique · Zéro dépendance · Zéro backend · Exports 100 % locaux**

</div>

---

## 📑 Sommaire

| # | Section | Contenu |
|---|---------|---------|
| 1 | [Aperçu](#-aperçu) | Présentation et périmètre de la v1.3.0 |
| 2 | [Fonctionnalités](#-fonctionnalités) | Ce que le code livre réellement |
| 3 | [Stack](#-stack) | Technologies et moteurs de rendu |
| 4 | [Démarrage rapide](#-démarrage-rapide) | Installation locale en 3 commandes |
| 5 | [Utilisation](#-utilisation) | Parcours dans l'atelier |
| 6 | [Architecture](#-architecture) | Arborescence et flux (schémas) |
| 7 | [Sécurité](#-sécurité) | Modèle de menace et durcissement |
| 8 | [Déploiement](#-déploiement) | Pipeline GitHub Pages |
| 9 | [Archive ZIP](#-créer-larchive-zip) | Export local du dépôt |
| 10 | [Limites connues](#-limites-connues) | Transparence sur le périmètre |
| 11 | [Contribution](#-contribution) | Règles et signalement |
| 12 | [Licence](#-licence) | Conditions d'usage |

**Accès rapide :** [Démarrer](#-démarrage-rapide) · [Atelier](#-utilisation) · [Sécurité](#-sécurité) · [Limites](#-limites-connues)

---

## 🎨 Aperçu

**SG@Art** associe un portfolio dédié à la création graphique et au macramé à un atelier interactif. L'atelier permet de :

- modifier une **graine**, un **type de nœud** et une **densité** ;
- visualiser un **motif paramétrique** déterministe ;
- obtenir une **estimation indicative** de corde ;
- **exporter** le patron en SVG ou les paramètres en JSON.

Le projet est un site statique en **HTML, CSS et JavaScript** : aucune installation applicative ni service backend n'est nécessaire pour le consulter.

> [!NOTE]
> **Périmètre de la v1.3.0.** Ce README décrit uniquement le code présent dans le dépôt. Il ne suppose ni IA autonome, ni simulation physique de fibres, ni galerie immersive WebXR complète.

### Vue d'ensemble

```text
                            ╔═══════════╗
                            ║  SG@Art   ║
                            ╚═════╤═════╝
        ┌──────────────┬──────────┴──────────┬──────────────┐
        │              │                     │              │
  ┌─────┴─────┐  ┌─────┴─────┐         ┌─────┴─────┐  ┌─────┴─────┐
  │ Portfolio │  │  Atelier  │         │   Rendu   │  │  Exports  │
  └─────┬─────┘  └─────┬─────┘         └─────┬─────┘  └─────┬─────┘
        │              │                     │              │
   ◦ Accueil      ◦ Graine               ◦ WebGPU        ◦ SVG
   ◦ Parcours     ◦ Type de nœud         ◦ WebGL2        ◦ JSON
   ◦ Collection   ◦ Densité              ◦ Canvas 2D
   ◦ Contact      ◦ Estimation de corde
```

---

## ✨ Fonctionnalités

| Domaine | Détail |
|---------|--------|
| 🧭 **Navigation** | Sections Accueil, Atelier, Parcours, Collection et Contact |
| 🧵 **Motifs** | Graine déterministe ; motifs plat, spirale ou feston |
| 📏 **Estimation** | Nombre de brins et longueur de corde, à titre indicatif |
| 🖥️ **Rendu progressif** | WebGPU si disponible, puis WebGL2, puis Canvas 2D |
| 📤 **Exports** | Patron en SVG, paramètres en JSON, générés dans le navigateur |
| 🔋 **Sobriété** | Animation en pause si la page ou l'aperçu n'est pas visible ; respect de `prefers-reduced-motion` |
| ♿ **Accessibilité** | Interface responsive, navigation clavier, zones de sécurité mobiles (*safe areas*) |
| ✉️ **Contact** | Utilise le client mail de l'appareil (`mailto:`) ; aucun serveur d'envoi |

---

## 🧱 Stack

| Couche | Technologie | Rôle |
|--------|-------------|------|
| Structure | **HTML5** | Contenu et sémantique accessible |
| Style | **CSS** sans framework | Thème responsive, états d'accessibilité |
| Logique | **JavaScript natif** | Navigation, rendu, exports |
| Rendu | **WebGPU / WebGL2 / Canvas 2D** | Selon les capacités du navigateur |

Aucun gestionnaire de paquets ni dépendance applicative n'est requis. Cela réduit fortement la surface d'attaque liée à la chaîne d'approvisionnement.

---

## 🚀 Démarrage rapide

```bash
git clone [https://github.com/teremuhamblin/SG-Art.git](https://github.com/teremuhamblin/SG-Art.git)
cd SG-Art
python3 -m http.server 8080
```

Ouvrez ensuite <http://localhost:8080>.

**Alternative Node.js** (si `serve` est disponible) :

```bash
npx serve .
```

> [!TIP]
> Privilégiez un serveur local plutôt que `file://`. Certaines API navigateur exigent un contexte sécurisé (`localhost` ou HTTPS).

### Cascade de rendu

```text
   ( Chargement )
         │
         ▼
   ┌───────────────┐   oui   ┌─────────────────┐
   │ WebGPU dispo ?├────────►│  Rendu WebGPU   ├──────┐
   └───────┬───────┘         └─────────────────┘      │
           │ non                                      │
           ▼                                          │
   ┌───────────────┐   oui   ┌─────────────────┐      │
   │ WebGL2 dispo ?├────────►│  Rendu WebGL2   ├──────┤
   └───────┬───────┘         └─────────────────┘      │
           │ non                                      ▼
           ▼                                   ╔═════════════╗
   ┌─────────────────┐                         ║   Aperçu    ║
   │ Rendu Canvas 2D ├────────────────────────►║   affiché   ║
   └─────────────────┘                         ╚═════════════╝
```

---

## 🛠️ Utilisation

1. Ouvrez la section **Atelier** depuis la navigation.
2. Saisissez une **graine**, puis choisissez le **type de nœud** et la **densité**.
3. Consultez l'**aperçu** et l'estimation de corde.
4. **Exportez** le motif en SVG ou ses paramètres en JSON.

> [!WARNING]
> L'estimation de corde est **indicative** : ce n'est pas un métrage de fabrication garanti.

Le bouton de vérification **WebXR** indique seulement si le navigateur déclare prendre en charge l'API ; il ne démarre aucune session immersive.

```text
  Utilisateur          Interface           script.js         Moteur de rendu
      │                    │                   │                    │
      │ ① Ouvre l'Atelier  │                   │                    │
      ├───────────────────►│                   │                    │
      │ ② Graine, nœud,    │                   │                    │
      │    densité         │ ③ Paramètres      │                    │
      ├───────────────────►├──────────────────►│ ④ Génération       │
      │                    │                   ├───────────────────►│
      │                    │ ⑤ Aperçu + estimation                  │
      │◄───────────────────┼◄──────────────────┼────────────────────┤
      │ ⑥ Clique sur       │                   │                    │
      │    Exporter        ├──────────────────►│                    │
      │ ⑦ Fichier SVG / JSON (local)           │                    │
      │◄───────────────────┴───────────────────┤                    │
      │                                                             │
  ────┴─────  Aucune donnée n'est envoyée à un serveur  ────────────┴────
```

---

## 🏗️ Architecture

```text
SG-Art/
├── index.html            # page et sections accessibles
├── style.css             # thème responsive, composants, préférences utilisateur
├── script.js             # navigation, rendu paramétrique, exports
├── images/               # logo, visuels et ressources du portfolio
├── docs/                 # documentation, structure, usage, historique
├── .github/              # contribution, gouvernance, workflows
├── LICENSE               # conditions de licence
└── scripts/
    └── create-archive.py # création locale d'une archive ZIP
```

`script.js` initialise la navigation et l'atelier après le chargement du DOM, génère l'aperçu à partir des paramètres, puis sélectionne le moteur de rendu disponible. Les exports sont produits dans le navigateur, **sans téléversement**.

```text
┌─ DÉPÔT GITHUB ─────────────────┐
│  docs/    .github/    scripts/ │
└───────────────┬────────────────┘
                │  CI / CD
                ▼
        ╔═══════════════╗
        ║ GitHub Pages  ║
        ╚═══════╤═══════╝
                │
                ▼
┌─ NAVIGATEUR · 100% côté client ────────────────────────────┐
│                                                             │
│   style.css ───┐                                            │
│   images/ ─────┼──► index.html ──► script.js                │
│                                       │                     │
│                 ┌───────────────┬─────┴───────┐             │
│                 ▼               ▼             ▼             │
│            Navigation    Atelier param.   mailto:           │
│                          │          │    (client mail)      │
│                          ▼          ▼                       │
│                   Rendu WebGPU /   Exports                  │
│                   WebGL2 / Canvas  SVG · JSON               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Documentation complémentaire :** [`docs/README.md`](./docs/README.md) · [`docs/usage.md`](./docs/usage.md) · [`docs/structure.md`](./docs/structure.md) · [`docs/CHANGELOG.md`](./docs/CHANGELOG.md)

---

## 🔐 Sécurité

SG@Art n'a ni backend, ni base de données, ni compte utilisateur : la surface d'attaque se limite au contenu statique et à la chaîne de publication.

### Garanties du projet

- ✅ Aucune dépendance applicative (pas de `node_modules`, pas de CDN requis).
- ✅ Aucun envoi de données : exports et calculs sont locaux.
- ✅ Aucun cookie, aucun traceur déclaré.
- ✅ Formulaire de contact via `mailto:` uniquement.

### Mesures recommandées

| Mesure | Objectif | Mise en œuvre |
|--------|----------|---------------|
| **CSP stricte** | Bloquer l'injection de scripts | `<meta http-equiv="Content-Security-Policy">` |
| **Referrer-Policy** | Limiter les fuites d'URL | `<meta name="referrer" content="strict-origin-when-cross-origin">` |
| **HTTPS forcé** | Chiffrer le trafic | Option *Enforce HTTPS* de GitHub Pages |
| **Validation des entrées** | Éviter les valeurs aberrantes | Borner graine, densité et type de nœud dans `script.js` |
| **Pas de `innerHTML`** | Éviter le XSS | Utiliser `textContent` et `createElementNS` |
| **Liens externes** | Empêcher le *tabnabbing* | `rel="noopener noreferrer"` |
| **Actions épinglées** | Sécuriser la CI | Épingler les actions par SHA, `permissions` minimales |
| **Dependabot / secret scanning** | Détection continue | Activer dans les paramètres du dépôt |

**Exemple de CSP** (à adapter selon vos ressources réelles ; les styles et scripts en ligne devront être retirés ou autorisés par *nonce*/hash) :

```html
<meta http-equiv="Content-Security-Policy"
      content="default-src 'self';
               script-src 'self';
               style-src 'self';
               img-src 'self' data: blob:;
               connect-src 'self';
               object-src 'none';
               base-uri 'self';
               form-action 'self' mailto:;">
<meta name="referrer" content="strict-origin-when-cross-origin">
```

> [!IMPORTANT]
> GitHub Pages ne permet pas de définir des en-têtes HTTP personnalisés. Les directives `frame-ancestors`, `report-uri` et `sandbox` sont **ignorées** dans une balise `<meta>`. Pour un contrôle complet des en-têtes, placez le site derrière un CDN ou un proxy qui les ajoute.

**Permissions minimales pour le workflow de déploiement :**

```yaml
permissions:
  contents: read
  pages: write
  id-token: write
```

### Modèle de menace simplifié

```text
  MENACE                          CONTRE-MESURE
  ──────                          ─────────────
  ⚠ Injection XSS            ──►  🛡 CSP + textContent ─────────┐
  ⚠ Dépendance compromise    ──►  🛡 Zéro dépendance + SHA ─────┤
  ⚠ Fuite de données         ──►  🛡 Exports locaux, no backend ┼──► ✔ Surface réduite
  ⚠ Tabnabbing               ──►  🛡 rel="noopener noreferrer" ─┤
  ⚠ Workflow détourné        ──►  🛡 Permissions minimales ─────┘
```

**Signaler une vulnérabilité :** suivez [`.github/SECURITY.md`](./.github/SECURITY.md). N'ouvrez pas d'issue publique pour une faille.

---

## 📡 Déploiement

Le site est publié via **GitHub Pages** par le workflow [`deploy-pages.yml`](https://github.com/teremuhamblin/SG-Art/actions/workflows/deploy-pages.yml).

```text
  main     ●────────●──────────────●────────────●
           feat:    │              ▲ merge      │ release        │ deploy
           atelier  │              │ PR validée │ v1.3.0 🏷      ▼
                    ▼              │            ▼            GitHub Pages
  feature           ●──────────────┘     (tag v1.3.0)
                    fix: export SVG
```

---

## 📦 Créer l'archive ZIP

Pour préparer localement une archive du dépôt (hors métadonnées Git et fichiers temporaires) :

```bash
python3 scripts/create-archive.py
```

Le fichier `sg-art.zip` est créé à la racine du projet. Le script ne l'ajoute pas au dépôt.

---

## ⚠️ Limites connues

- Pas de backend, de stockage distant ni d'envoi de formulaire : le formulaire ouvre un client mail.
- L'aperçu est une visualisation paramétrique, pas un simulateur physique de fibres.
- Le test WebXR vérifie la disponibilité déclarée de l'API, sans galerie XR.
- Les formats glTF/USDZ et l'IA générative autonome mentionnés dans d'anciens textes **ne sont pas implémentés**.
- Aucune métrique de performance n'est publiée : aucune mesure reproductible n'est fournie.

> Toute contribution ajoutant ces fonctions doit inclure son implémentation, ses tests et une documentation vérifiable avant d'être annoncée comme disponible.

---

## 🤝 Contribution

1. Lisez [`.github/CONTRIBUTING.md`](./.github/CONTRIBUTING.md).
2. Créez une branche dédiée, puis ouvrez une *pull request* claire et ciblée.
3. Pour un problème de sécurité, suivez [`.github/SECURITY.md`](./.github/SECURITY.md).

---

## 📜 Licence

Consultez [`LICENSE`](./LICENSE) pour les conditions applicables. Ne déduisez pas les droits de réutilisation des créations ou des exports à partir de ce README seul.

---

<div align="center">

**SG@Art · création, motif et macramé**

`v1.3.0` · Stable

[↑ Retour en haut](#top)

</div>
