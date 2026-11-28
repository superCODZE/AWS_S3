export type StorageClass = {
  id: string
  name: string
  use: string
  retrieval: string
  availability: string
  price: number
  priceRangeEnd?: number
  priceUnit: string
  priceLabel: string
  retrievalFee: string
  color: string
}

type StorageClassData = Omit<StorageClass, 'priceLabel'>

const storageClassData: StorageClassData[] = [
  { id: 'standard', name: 'Standard', use: 'Données consultées très fréquemment', retrieval: 'Immédiate', availability: '99,99 %', price: 0.023, priceUnit: '$/Go/mois', retrievalFee: 'Aucun frais', color: 'orange' },
  { id: 'intelligent', name: 'Intelligent-Tiering', use: 'Usage inconnu ou imprévisible', retrieval: 'Immédiate', availability: '99,9 %', price: 0.023, priceRangeEnd: 0.004, priceUnit: '$/Go/mois', retrievalFee: 'Surveillance par objet', color: 'purple' },
  { id: 'standard-ia', name: 'Standard-IA', use: 'Données rarement consultées', retrieval: 'Immédiate', availability: '99,9 %', price: 0.0125, priceUnit: '$/Go/mois', retrievalFee: '~0,01 $/Go', color: 'blue' },
  { id: 'one-zone-ia', name: 'One Zone-IA', use: 'Données rares et reproductibles (perdues si l’AZ est détruite)', retrieval: 'Immédiate', availability: '99,5 %', price: 0.01, priceUnit: '$/Go/mois', retrievalFee: '~0,01 $/Go', color: 'pink' },
  { id: 'glacier-instant', name: 'Glacier Instant Retrieval', use: 'Archives consultées ~1 fois/trimestre', retrieval: 'Immédiate', availability: 'Non précisée', price: 0.004, priceUnit: '$/Go/mois', retrievalFee: '~0,03 $/Go', color: 'cyan' },
  { id: 'glacier-flexible', name: 'Glacier Flexible Retrieval', use: 'Archives rarement consultées', retrieval: 'Minutes à heures', availability: '99,99 %', price: 0.0036, priceUnit: '$/Go/mois', retrievalFee: 'Selon la vitesse', color: 'green' },
  { id: 'deep-archive', name: 'Glacier Deep Archive', use: 'Archivage très long terme', retrieval: '12 h ou plus', availability: 'Non précisée', price: 0.001, priceUnit: '$/Go/mois', retrievalFee: '~0,02 $/Go', color: 'yellow' },
]

const priceFormatter = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 4, useGrouping: false })

export const storageClasses: StorageClass[] = storageClassData.map((storageClass) => ({
  ...storageClass,
  priceLabel: `${storageClass.priceRangeEnd === undefined
    ? `~${priceFormatter.format(storageClass.price)}`
    : `${priceFormatter.format(storageClass.price)} → ${priceFormatter.format(storageClass.priceRangeEnd)}`} ${storageClass.priceUnit}`,
}))

export const classForId = (id: string) => storageClasses.find((item) => item.id === id)
