export const storageTypes = [
  { id: 'ebs', name: 'Amazon EBS', subtitle: 'Le disque de ton serveur', icon: '💽', color: 'pink', description: 'Un disque virtuel attaché à une instance EC2. EBS stocke des données en blocs, avec une faible latence : idéal pour un système d’exploitation ou une base de données. Un volume reste dans une seule zone de disponibilité (AZ).' },
  { id: 'efs', name: 'Amazon EFS', subtitle: 'Le dossier partagé', icon: '🗂️', color: 'purple', description: 'Un système de fichiers réseau que plusieurs serveurs peuvent monter, même dans plusieurs zones. Il grandit et rétrécit automatiquement : pratique pour partager du contenu, héberger des applications web ou des dossiers personnels.' },
  { id: 's3', name: 'Amazon S3', subtitle: 'La boutique à objets', icon: '📦', color: 'orange', description: 'S3 stocke des objets (un fichier et ses métadonnées) dans des buckets. Chaque objet est repéré par une clé et se lit via une API HTTP. Pas de vrais dossiers : « photos/2026/vacances.jpg » est un seul nom de clé.' },
]

export const classicProblems = [
  { title: 'Capacité', text: 'Acheter et prévoir assez de disques… sans en acheter trop.' },
  { title: 'Fiabilité', text: 'Une panne matérielle peut rendre les fichiers inaccessibles.' },
  { title: 'Coût', text: 'Payer le matériel et l’espace, même quand il ne sert pas.' },
  { title: 'Maintenance', text: 'Remplacer, surveiller et sécuriser les serveurs.' },
]

export const quizScenarios = [
  { prompt: 'Des photos de produits consultées tous les jours sur ton site.', answer: 'standard', reason: 'Un accès fréquent et immédiat convient à S3 Standard.' },
  { prompt: 'Des archives légales à conserver 10 ans, rarement demandées.', answer: 'deep-archive', reason: 'Deep Archive est conçu pour la conservation longue durée au coût minimal.' },
  { prompt: 'Tu ne sais pas à quelle fréquence les fichiers seront lus.', answer: 'intelligent', reason: 'Intelligent-Tiering déplace les objets selon leur usage observé.' },
  { prompt: 'Une sauvegarde reproductible, rarement consultée et à conserver au moindre coût dans une seule AZ.', answer: 'one-zone-ia', reason: 'One Zone-IA est économique si les données peuvent être recréées.' },
  { prompt: 'Des sauvegardes rarement consultées, à restaurer immédiatement.', answer: 'standard-ia', reason: 'Standard-IA offre un accès immédiat avec un stockage moins cher.' },
  { prompt: 'Une archive multimédia consultée une fois par trimestre et accessible immédiatement.', answer: 'glacier-instant', reason: 'Glacier Instant Retrieval combine archive et accès immédiat.' },
  { prompt: 'Des archives rarement lues, récupérables en quelques heures.', answer: 'glacier-flexible', reason: 'Flexible Retrieval réduit le prix si tu peux attendre la restauration.' },
  { prompt: 'Des fichiers utiles au quotidien et qui ne peuvent pas attendre.', answer: 'standard', reason: 'Standard privilégie l’accès fréquent et la faible latence.' },
]
