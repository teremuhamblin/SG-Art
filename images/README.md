<a id="top"></a>

<div align="center">

# 🖼️ Dossier `images/`

### Ressources visuelles de SG@Art

**Version `v1.4.0` · Stable**

[![Version](https://img.shields.io/badge/version-1.4.0-8b5cf6?style=for-the-badge)](https://github.com/teremuhamblin/SG-Art/releases)
[![Formats](https://img.shields.io/badge/formats-SVG_%C2%B7_JPG-8b5cf6?style=for-the-badge)](#-bonnes-pratiques)
[![Sécurité](https://img.shields.io/badge/s%C3%A9curit%C3%A9-SVG_assainis-8b5cf6?style=for-the-badge)](#-sécurité)
[![Retour](https://img.shields.io/badge/%E2%86%90-README_principal-8b5cf6?style=for-the-badge)](../README.md)

</div>

---

## 🎨 Contenu

Ce dossier contient les ressources visuelles utilisées par le site : logo, visuel principal, badges SVG et documents associés.

## 🗂️ Structure

```text
images/
├── README.md
├── SG@Art.jpg
├── logo.svg
├── anime.svg
├── badge1.svg
├── badge2.svg
├── badge3.svg
└── dedign-guide.md
```

## 🔧 Utilisation

Référencez les images dans `index.html` avec un chemin relatif :

```html
<img src="./images/logo.svg" alt="Logo SG@Art" width="120" height="120" loading="lazy" decoding="async">
```

## ✅ Bonnes pratiques

- Utilisez des noms clairs et évitez les doublons.
- Préférez SVG ou des formats modernes compressés.
- Retirez les métadonnées personnelles du JPG avant publication.
- Fournissez un texte alternatif descriptif aux images porteuses d’information.

## 🔐 Sécurité

- Aucun script ni lien externe dans les SVG.
- Chargez les SVG via `<img>` lorsque possible.
- Ne renommez pas un fichier sans mettre à jour toutes ses références.
- Vérifiez les droits d’utilisation des visuels.

> [!WARNING]
> Le nom `dedign-guide.md` semble contenir une faute de frappe. Toute modification ou renommage doit être accompagné d’une mise à jour des liens.

---

<div align="center">

**SG@Art · création, motif et macramé**

`v1.4.0` · Stable

[↑ Retour en haut](#top) · [📄 README principal](../README.md)

</div>
