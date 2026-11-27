# Amazon S3 — Le stockage cloud, version boutique

Site éducatif en français sur le stockage AWS, réalisé par l’AWS Student Builder Group at USTHB. Le cours et les quatre mini-jeux sont des simulations locales : aucune connexion à AWS ni aucun envoi de fichier.

## Démarrer

```sh
npm install
npm run dev
```

## Vérifier et construire

```sh
npm run lint
npm run build
```

## Contenu

- **Le cours** : EBS, EFS, S3, durabilité, disponibilité, classes et règles de cycle de vie.
- **La Boutique S3** : simulation de rangement et de fréquence d’accès, en mode automatique ou manuel.
- **Bucket Builder** : bucket, clé, objet, métadonnées et URL HTTP simulée.
- **Quelle classe choisir ?** : quiz de huit scénarios avec score et estimation pour 1 To.
- **Durabilité vs Disponibilité** : simulation d’incidents et association des notions.

Le projet utilise React, TypeScript, Vite, React Router, Tailwind CSS et Framer Motion. Les styles pixel art sont définis dans `src/App.css`.
