# Menu Digital Restaurant

Application web simple pour un menu digital accessible par QR code.

## Fonctionnalités

- Navigation par catégories en haut de page
- Photos, descriptions, prix
- Allergènes avec légende
- Français / Anglais
- Images optimisées (lazy loading)
- Interface d'administration pour modifier les plats
- Générateur de QR code (SVG haute qualité)

## Installation

1. Place tous les fichiers dans un dossier `/menu` sur ton site.
2. Remplace les images dans le dossier `images/` (ou mets des URLs).
3. Modifie `data.json` avec les vrais plats du client.
4. Pour l'admin : va sur `/menu/admin/` (mot de passe par défaut : `admin123` → change-le dans le fichier).
5. Pour le QR : ouvre `qr.html`, mets l'URL finale et télécharge le SVG.

## Modification par le client

- Option 1 : Utiliser l'interface `/admin/` → modifier → télécharger le nouveau `data.json` → le remplacer sur le serveur.
- Option 2 : Éditer directement le fichier `data.json`.

## Hébergement

Compatible avec n'importe quel hébergement statique :
- Netlify
- Vercel
- GitHub Pages
- OVH, o2switch, etc.

## Notes

- Les photos doivent être optimisées (idéalement WebP, < 200 Ko).
- L'adresse fixe `/menu` permet de ne mettre à jour qu'un seul endroit.
- Le QR code pointe toujours vers la même URL.
