# ⬡ Content Dashboard 2026
view : https://fianantsoa.github.io/audience-magnet/

> Tableau de bord de production pour créateurs de contenu — sans framework, sans dépendance, 100% local.

![Static Badge](https://img.shields.io/badge/version-1.0.0-1D9E75?style=flat-square)
![Static Badge](https://img.shields.io/badge/vanilla_JS-zéro_dépendance-1D9E75?style=flat-square)
![Static Badge](https://img.shields.io/badge/license-MIT-gray?style=flat-square)
![Static Badge](https://img.shields.io/badge/deploy-GitHub_Pages-0f1117?style=flat-square&logo=github)

---

## Aperçu

**Content Dashboard 2026** est une application web statique qui guide les créateurs de contenu à travers les **6 étapes clés** d'une production vidéo — de la stratégie à l'analyse. La progression est sauvegardée localement, sans compte, sans backend.

```
Stratégie → Script → Production → Montage → Publication → Analyse
```

---

## Fonctionnalités

- **6 étapes structurées** avec actions, focus, tips et outils
- **Checkboxes persistantes** — progression sauvegardée dans `localStorage`
- **Dark mode automatique** via `prefers-color-scheme`
- **Responsive** — sidebar fixe sur desktop, bottom tabs sur mobile
- **Navigation clavier** — flèches ← → pour changer d'étape
- **Reset production** — nouveau cycle en un clic
- **Zéro dépendance** — HTML + CSS + JS vanilla pur

---

## Structure du projet

```
content-dashboard/
├── index.html          # Structure sémantique
├── style.css           # Variables CSS, dark mode, responsive
├── app.js              # Logique, état, localStorage
└── .github/
    └── workflows/
        └── deploy.yml  # Déploiement automatique GitHub Pages
```

---

## Démarrage rapide

### En local

```bash
# Cloner le repo
git clone https://github.com/TON_USERNAME/content-dashboard.git
cd content-dashboard

# Ouvrir dans le navigateur (aucune installation requise)
open index.html
```

> Ou simplement glisser `index.html` dans ton navigateur.

### Déployer sur GitHub Pages

```bash
git init
git add .
git commit -m "feat: initial dashboard content creator 2026"
git branch -M main
git remote add origin https://github.com/TON_USERNAME/content-dashboard.git
git push -u origin main
```

Puis dans GitHub : **Settings → Pages → Source → GitHub Actions**

Le workflow se déclenche automatiquement à chaque push sur `main`.

---

## Les 6 étapes

| # | Étape | Phase |
|---|-------|-------|
| 1 | 🎯 Stratégie & niche | Avant de créer |
| 2 | ✍️ Script & structure narrative | Rédaction |
| 3 | 🎬 Production visuelle & audio | Captation |
| 4 | 🎞️ Montage & rétention | Post-production |
| 5 | 📢 Publication & SEO | Distribution |
| 6 | 📊 Analyse & engagement | Croissance |

---

## Stack technique

| Technologie | Usage |
|-------------|-------|
| HTML5 sémantique | Structure (`header`, `nav`, `main`, `aside`) |
| CSS3 + Variables | Thème, dark mode, responsive |
| JavaScript ES6+ | État, rendu, persistance |
| localStorage | Sauvegarde de la progression |
| GitHub Actions | CI/CD vers GitHub Pages |

---

## Licence

MIT — libre d'utilisation, de modification et de distribution.

---

<p align="center">
  Fait avec soin · Vanilla JS · Zéro framework
</p>
