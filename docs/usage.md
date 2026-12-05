<a id="top"></a>

<div align="center">

# 🚀 Utilisation de SG@Art

### Lancement local, atelier, exports et personnalisation

**Édition `v1.3.0` · Stable**

[![Version](https://img.shields.io/badge/version-1.3.0-8b5cf6?style=for-the-badge)](https://github.com/teremuhamblin/SG-Art/releases)
[![Serveur](https://img.shields.io/badge/serveur-local_requis-8b5cf6?style=for-the-badge)](#-installation-et-lancement)
[![Exports](https://img.shields.io/badge/exports-SVG_%C2%B7_JSON-8b5cf6?style=for-the-badge)](#-utiliser-latelier)
[![Retour](https://img.shields.io/badge/%E2%86%90-README_principal-8b5cf6?style=for-the-badge)](../README.md)

</div>

---

## 📑 Sommaire

| # | Section | Contenu |
|---|---------|---------|
| 1 | [Installation et lancement](#-installation-et-lancement) | Cloner et servir le site |
| 2 | [Utiliser l'atelier](#-utiliser-latelier) | Graine, nœud, densité, exports |
| 3 | [Personnalisation](#-personnalisation) | Thème, moteur, images, HTML |
| 4 | [Dépannage](#-dépannage) | Problèmes fréquents |
| 5 | [Licence](#-licence) | Conditions d'usage |

**Accès rapide :** [Lancer](#-installation-et-lancement) · [Atelier](#-utiliser-latelier) · [Personnaliser](#-personnalisation)

---

## ⚙️ Installation et lancement

> [!WARNING]
> **N'ouvrez pas `index.html` directement (`file://`).** Certaines API navigateur, dont WebGPU, exigent un contexte sécurisé (`localhost` ou HTTPS). Utilisez un serveur local.

### 1. Cloner le dépôt

```bash
git clone [https://github.com/teremuhamblin/SG-Art.git](https://github.com/teremuhamblin/SG-Art.git)
cd SG-Art
```

### 2. Démarrer un serveur HTTP local

**Option 1 : Python 3** (aucune installation supplémentaire)

```bash
python3 -m http.server 8080
```

**Option 2 : Node.js** (si `serve` est disponible)

```bash
npx serve .
```

### 3. Ouvrir l'atelier

Ouvrez <http://localhost:8080> (ou le port affiché dans votre terminal) dans un navigateur moderne.

```text
   Cloner ──► Servir en local ──► Ouvrir localhost ──► Atelier
   (git)      (python / npx)      (navigateur)
```

Si WebGPU n'est pas accessible, le rendu essaie WebGL2, puis Canvas 2D.

---

## 🛠️ Utiliser l'atelier

1. Ouvrez la section **Atelier** depuis la navigation.
2. Saisissez une **graine**, puis choisissez le **type de nœud** (plat, spirale ou feston) et la **densité**.
3. Consultez l'**aperçu** et l'**estimation de corde**.
4. **Exportez** le motif en SVG ou ses paramètres en JSON.

> [!NOTE]
> L'estimation de corde est **indicative** : ce n'est pas un métrage de fabrication garanti.

```text
   Graine + Nœud + Densité
            │
            ▼
   Aperçu + estimation de corde
            │
     ┌──────┴──────┐
     ▼             ▼
    SVG           JSON
   (patron)    (paramètres)
```

Les exports sont produits dans le navigateur, **sans téléversement**. Le bouton WebXR indique seulement si le navigateur déclare prendre en charge l'API : il ne démarre aucune session immersive.

---

## 🎨 Personnalisation

Le site est statique : modifiez les fichiers, puis rechargez la page.

| Fichier | Ce que vous pouvez adapter | À conserver |
|---------|----------------------------|-------------|
| 🎨 **`style.css`** | Couleurs, typographie, espacements. Le mauve signature est `#8b5cf6` | Contrastes lisibles, règle `prefers-reduced-motion`, états de focus |
| ⚙️ **`script.js`** | Valeurs par défaut de la graine, types de nœuds, paramètres de corde | Repli WebGPU, WebGL2, Canvas 2D ; pause de l'animation hors visibilité |
| 🖼️ **`images/`** | Logo, badges SVG, visuels. Voir [`images/README.md`](../images/README.md) | SVG sans script ni lien externe ; textes `alt` descriptifs |
| 🌐 **`index.html`** | Contenu et sections | Structure sémantique, attributs d'accessibilité, politique de sécurité |

```text
   Modifier un fichier ──► Recharger la page ──► Vérifier
                                                   │
                                  ┌────────────────┼────────────────┐
                                  ▼                ▼                ▼
                              Clavier         Contrastes     Mouvement réduit
```

> [!TIP]
> Après chaque modification, testez la navigation au clavier et l'option système « réduire les animations ».

### Sécurité

- Évitez `innerHTML` avec des données saisies par l'utilisateur ; préférez `textContent`.
- N'ajoutez pas de script externe non vérifié. Le projet n'a aucune dépendance applicative.
- Les mesures recommandées (CSP, en-têtes, workflows) sont décrites dans la section Sécurité du [`README.md`](../README.md#-sécurité).
- Le dépôt s'appuie sur GitHub Actions pour la CI/CD et l'automatisation [1].

---

## 🩺 Dépannage

| Problème | Cause probable | Solution |
|----------|----------------|----------|
| Page blanche ou rendu absent | Ouverture en `file://` | Utilisez un serveur local |
| WebGPU indisponible | Navigateur ou matériel non compatible | Le rendu bascule sur WebGL2, puis Canvas 2D |
| Port occupé | Un autre service utilise 8080 | Changez de port : `python3 -m http.server 8081` |
| Export sans effet | Bloqueur de téléchargements | Autorisez les téléchargements pour `localhost` |

---

## 📜 Licence

Consultez [`LICENSE`](../LICENSE) pour les conditions applicables à la personnalisation et à la diffusion. Ne déduisez pas les droits de réutilisation des créations ou des exports à partir de ce document seul.

---

<div align="center">

**SG@Art · création, motif et macramé**

`v1.3.0` · Stable

[↑ Retour en haut](#top) · [📄 README principal](../README.md) · [📚 Documentation](./README.md)

</div>
