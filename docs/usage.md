<a id="top"></a>

<div align="center">

# 🚀 Utilisation de SG@Art

### Lancement local, atelier, exports et personnalisation

**Édition `v1.4.0` · Stable**

[![Version](https://img.shields.io/badge/version-1.4.0-8b5cf6?style=for-the-badge)](https://github.com/teremuhamblin/SG-Art/releases)
[![Serveur](https://img.shields.io/badge/serveur-local_requis-8b5cf6?style=for-the-badge)](#-installation-et-lancement)
[![Exports](https://img.shields.io/badge/exports-SVG_%C2%B7_JSON-8b5cf6?style=for-the-badge)](#-utiliser-latelier)
[![Retour](https://img.shields.io/badge/%E2%86%90-README_principal-8b5cf6?style=for-the-badge)](../README.md)

</div>

---

## ⚙️ Installation et lancement

Pour utiliser toutes les fonctions sans ambiguïté, servez le site avec un serveur HTTP local.

```bash
git clone https://github.com/teremuhamblin/SG-Art.git
cd SG-Art
python3 -m http.server 8080
```

Ouvrez <http://localhost:8080>.

Alternative avec Node.js :

```bash
npx serve .
```

## 🛠️ Utiliser l’atelier

1. Ouvrez **Atelier** depuis la navigation.
2. Saisissez une graine.
3. Choisissez nœud plat, spirale ou feston.
4. Réglez la densité.
5. Consultez l’aperçu Canvas 2D et l’estimation.
6. Exportez en SVG ou JSON.

> [!WARNING]
> L’aperçu et les métrages sont indicatifs. Ils ne constituent pas des patrons certifiés pour la fabrication.

## 🎨 Personnalisation

| Fichier | Adaptation |
|---------|------------|
| `index.html` | Contenu et structure |
| `style.css` | Couleurs, espacements et composants |
| `script.js` | Paramètres, dessin, estimations et exports |
| `images/` | Logo et visuels |

Conservez les états de focus, les libellés accessibles et `prefers-reduced-motion` après toute modification.

## 🩺 Dépannage

| Problème | Solution |
|----------|----------|
| Port 8080 occupé | Utilisez `python3 -m http.server 8081` |
| Page absente | Vérifiez que vous êtes bien à la racine du dépôt |
| Export bloqué | Autorisez les téléchargements pour `localhost` |
| Canvas absent | Vérifiez que JavaScript est activé et utilisez un navigateur compatible |

## 📜 Licence

Consultez [`LICENSE`](../LICENSE) pour les conditions applicables.

---

<div align="center">

**SG@Art · création, motif et macramé**

`v1.4.0` · Stable

[↑ Retour en haut](#top) · [📄 README principal](../README.md)

</div>
