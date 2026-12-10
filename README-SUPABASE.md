# Menu Digital Via Vai – GitHub + Supabase

## 1. Créer le projet Supabase

1. Va sur [supabase.com](https://supabase.com) → New Project
2. Une fois créé, va dans **SQL Editor**
3. Copie-colle le contenu de `supabase-schema.sql` et exécute-le
4. Va dans **Settings → API** et récupère :
   - Project URL
   - anon public key

## 2. Configurer le frontend

Dans `js/app-supabase.js`, remplace :

```js
const SUPABASE_URL = 'https://TON_PROJET.supabase.co';
const SUPABASE_ANON_KEY = 'TON_ANON_KEY';
```

par tes vraies valeurs.

## 3. Hébergement GitHub Pages

1. Crée un repo GitHub (ex: `viavai-menu`)
2. Pousse le contenu du dossier `menu-digital`
3. Va dans **Settings → Pages**
4. Source : Deploy from branch → `main` → `/ (root)`
5. L’URL sera : `https://Mickael-inova.github.io/viavai-menu/`

## 4. Édition par le client

Le client n’a besoin d’aucune connaissance technique :

- Se connecter sur [supabase.com](https://supabase.com)
- Aller dans **Table Editor → dishes**
- Modifier un prix, une description, cocher/décocher `available`, ajouter une photo (URL)
- Les changements sont instantanés sur le menu public

## 5. QR Code

Ouvre `qr.html`, mets l’URL GitHub Pages finale, et télécharge le SVG haute qualité pour l’impression.

## Allergènes utilisés (codes)

| Code          | Signification     |
|---------------|-------------------|
| gluten        | Gluten            |
| crustaces     | Crustacés         |
| oeuf          | Œufs              |
| poisson       | Poisson           |
| lactose       | Lactose / Lait    |
| fruits-coque  | Fruits à coque    |
| celeri        | Céleri            |
| mollusques    | Mollusques        |

Ces codes correspondent aux numéros déjà présents sur la carte actuelle (1=gluten, 3=œufs, 7=lactose, etc.).
