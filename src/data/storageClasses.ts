export type StorageClass = {
  id: string
  name: string
  use: string
  retrieval: string
  availability: string
  price: number
  priceLabel: string
  retrievalFee: string
  color: string
}

export const storageClasses: StorageClass[] = [
  { id: 'standard', name: 'Standard', use: 'Données consultées très fréquemment', retrieval: 'Immédiate', availability: '99,99 %', price: 0.023, priceLabel: '~0,023 $/Go/mois', retrievalFee: 'Aucun frais', color: 'orange' },
  { id: 'intelligent', name: 'Intelligent-Tiering', use: 'Usage inconnu ou imprévisible', retrieval: 'Immédiate', availability: '99,9 %', price: 0.023, priceLabel: '0,023 $ à <0,004 $/Go/mois', retrievalFee: 'Surveillance par objet, pas de récupération', color: 'purple' },
  { id: 'standard-ia', name: 'Standard-IA', use: 'Données rarement consultées', retrieval: 'Immédiate', availability: '99,9 %', price: 0.0125, priceLabel: '~0,0125 $/Go/mois', retrievalFee: '~0,01 $/Go', color: 'blue' },
  { id: 'one-zone-ia', name: 'One Zone-IA', use: 'Données rares et reproductibles (perdues si l’AZ est détruite)', retrieval: 'Immédiate', availability: '99,5 %', price: 0.01, priceLabel: '~0,01 $/Go/mois', retrievalFee: '~0,01 $/Go', color: 'pink' },
  { id: 'glacier-instant', name: 'Glacier Instant Retrieval', use: 'Archives consultées ~1 fois/trimestre', retrieval: 'Immédiate', availability: '—', price: 0.004, priceLabel: '~0,004 $/Go/mois', retrievalFee: '~0,03 $/Go', color: 'cyan' },
  { id: 'glacier-flexible', name: 'Glacier Flexible Retrieval', use: 'Archives rarement consultées', retrieval: 'Quelques min. à quelques heures', availability: '99,99 %', price: 0.0036, priceLabel: '~0,0036 $/Go/mois', retrievalFee: 'Selon la vitesse', color: 'green' },
  { id: 'deep-archive', name: 'Glacier Deep Archive', use: 'Archivage très long terme', retrieval: '12 h ou plus', availability: '—', price: 0.001, priceLabel: '~0,001 $/Go/mois', retrievalFee: '~0,02 $/Go', color: 'yellow' },
]

export const classForId = (id: string) => storageClasses.find((item) => item.id === id)
