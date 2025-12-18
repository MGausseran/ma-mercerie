# 🧵 Ma Mercerie

Application d'inventaire pour passionnées de couture et broderie.

## Fonctionnalités

- 📦 **Gestion d'inventaire** : Ajoutez vos tissus, fils, mercerie et broderie
- 🎨 **Vues multiples** : Par collection, catégorie, couleur
- 💡 **Suggestions de projets** : Basées sur votre stock réel
- 🛒 **Liste de courses** : Avec ce qui manque pour vos projets
- ✏️ **Édition rapide** : Ajustez les quantités facilement
- 🌙 **Mode sombre** : Pour coudre le soir

## Déploiement sur Render

### Option 1 : Déploiement automatique (recommandé)

1. Créez un repository GitHub avec ce code
2. Allez sur [render.com](https://render.com) et connectez-vous
3. Cliquez sur **New** → **Static Site**
4. Connectez votre repository GitHub
5. Render détectera automatiquement la configuration via `render.yaml`
6. Cliquez sur **Create Static Site**

### Option 2 : Configuration manuelle

1. Sur Render, créez un **New Static Site**
2. Connectez votre repository
3. Configurez :
   - **Build Command** : `npm install && npm run build`
   - **Publish Directory** : `build`
4. Ajoutez une règle de réécriture :
   - Source : `/*`
   - Destination : `/index.html`
   - Action : Rewrite

## Développement local

```bash
# Installer les dépendances
npm install

# Lancer en mode développement
npm start

# Créer le build de production
npm run build
```

## Technologies

- React 18
- Tailwind CSS (via CDN)
- Lucide React (icônes)

## Licence

MIT
