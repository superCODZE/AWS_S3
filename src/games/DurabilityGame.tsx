import { useState } from 'react'
import { motion } from 'framer-motion'
import { PixelButton } from '../components/PixelButton'
import { classForId, storageClasses } from '../data/storageClasses'

const zones = ['AZ 1', 'AZ 2', 'AZ 3']
const classScenarios = [
  {
    prompt: 'Des photos consultées plusieurs fois par jour doivent être disponibles immédiatement.',
    answer: 'standard',
    reason: 'Standard convient aux données consultées très fréquemment, avec un accès immédiat et 99,99 % de disponibilité.',
  },
  {
    prompt: 'Des rapports sont rarement consultés, mais doivent pouvoir être lus immédiatement.',
    answer: 'standard-ia',
    reason: 'Standard-IA réduit le coût de stockage pour les données rares tout en gardant un accès immédiat.',
  },
  {
    prompt: 'La fréquence d’accès à ces données est imprévisible.',
    answer: 'intelligent',
    reason: 'Intelligent-Tiering adapte la classe aux accès observés quand l’usage est imprévisible.',
  },
  {
    prompt: 'Des archives à conserver 10 ans sont rarement consultées, et une récupération après 12 heures est acceptable.',
    answer: 'deep-archive',
    reason: 'Glacier Deep Archive est adapté à l’archivage très long terme, avec une récupération de 12 heures ou plus.',
  },
]

const totalSteps = classScenarios.length + 1

export function DurabilityGame() {
  const [stage, setStage] = useState<'placement' | 'classes'>('placement')
  const [question, setQuestion] = useState(0)
  const [placedZones, setPlacedZones] = useState<string[]>([])
  const [placementChecked, setPlacementChecked] = useState(false)
  const [selectedClass, setSelectedClass] = useState<string | null>(null)
  const [score, setScore] = useState(0)

  const complete = stage === 'classes' && question >= classScenarios.length
  const scenario = classScenarios[question] ?? classScenarios[0]
  const correct = selectedClass === scenario?.answer
  const selectedStorageClass = classForId(selectedClass ?? '')
  const correctStorageClass = classForId(scenario?.answer ?? '')
  const placementCorrect = placedZones.length === zones.length
  const currentStep = stage === 'placement' ? 0 : question + 1

  const toggleZone = (zone: string) => {
    if (placementChecked) return
    setPlacedZones((previous) => previous.includes(zone)
      ? previous.filter((item) => item !== zone)
      : [...previous, zone])
  }

  const checkPlacement = () => {
    if (placementChecked) return
    setPlacementChecked(true)
    if (placementCorrect) setScore((previous) => previous + 1)
  }

  const chooseClass = (id: string) => {
    if (selectedClass || !scenario) return
    setSelectedClass(id)
    if (id === scenario.answer) setScore((previous) => previous + 1)
  }

  const nextScenario = () => {
    setQuestion((previous) => previous + 1)
    setSelectedClass(null)
  }

  const restart = () => {
    setStage('placement')
    setQuestion(0)
    setPlacedZones([])
    setPlacementChecked(false)
    setSelectedClass(null)
    setScore(0)
  }

  return <section className="game-surface durability-game">
    {complete ? <div className="quiz-result durability-result">
      <span className="result-spark">✳</span>
      <span className="eyebrow">SIMULATION TERMINÉE · SCORE {score} / {totalSteps}</span>
      <h2>{score === totalSteps ? 'Bien joué !' : 'À retenir !'}</h2>
      <p>La durabilité protège les données grâce aux copies. La disponibilité dépend de l’accès et de la classe S3 choisie.</p>
      <div className="durability-stats">
        <strong>99,999999999 %<small>DURABILITÉ · 11 NEUF</small></strong>
        <strong>99,99 %<small>DISPONIBILITÉ S3 STANDARD</small><small>≈ 53 MIN D’INDISPONIBILITÉ / AN</small></strong>
      </div>
      <PixelButton onClick={restart}>REJOUER ↻</PixelButton>
    </div> : <>
      <div className="simulation-progress">
        <span>{stage === 'placement' ? 'DURABILITÉ · PLACEMENT' : `CLASSE S3 · ${question + 1} / ${classScenarios.length}`}</span>
        <div className="simulation-dots">{Array.from({ length: totalSteps }, (_, index) => <i key={index} className={index < currentStep ? 'complete' : index === currentStep ? 'current' : ''} />)}</div>
        <span>SCORE <b>{score}</b></span>
      </div>

      {stage === 'placement' ? <>
        <div className="incident-card">
          <span className="incident-icon">▧</span>
          <div><span className="eyebrow">DÉFI · DURABILITÉ</span><h2>OÙ PLACER LES COPIES ?</h2><p>Place une copie dans chacune des trois zones pour protéger l’objet si un disque ou une zone tombe en panne.</p></div>
          <span className="incident-alert">!</span>
        </div>
        <div className="durability-guidance">Dans S3, AWS gère la réplication automatiquement. Ici, tu choisis les zones pour comprendre le principe.</div>
        <div className="replica-visual placement-visual" role="group" aria-label="Choisir les zones de stockage des copies">
          <div className="replica-object">📦<small>OBJET S3</small></div>
          <div className="replica-lines"><i /><i /><i /></div>
          <div className="replica-zones">
            {zones.map((zone, index) => {
              const hasCopy = placedZones.includes(zone)
              return <motion.button key={zone} className={`replica-zone placement-zone${hasCopy ? ' copy-placed' : ''}`} onClick={() => toggleZone(zone)} disabled={placementChecked} aria-pressed={hasCopy} aria-label={`${hasCopy ? 'Retirer la copie de' : 'Placer une copie dans'} ${zone}`} type="button" initial={{ opacity: 0.6, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
                <strong>{zone}</strong><b>{hasCopy ? '▣' : '+'}</b><small>{hasCopy ? 'COPIE PLACÉE' : 'PLACER UNE COPIE'}</small>
              </motion.button>
            })}
          </div>
        </div>
        {!placementChecked && <PixelButton onClick={checkPlacement}>VÉRIFIER LE PLACEMENT →</PixelButton>}
        {placementChecked && <div className={`notion-feedback ${placementCorrect ? 'right' : 'wrong'}`} aria-live="polite">
          <b>{placementCorrect ? 'EXACT · PROTECTION MULTI-AZ !' : 'AJOUTE UNE COPIE DANS CHAQUE AZ'}</b>
          <p>{placementCorrect ? 'Les copies sont réparties sur trois zones distinctes. La durabilité S3 est conçue pour atteindre 99,999999999 %.' : `${placedZones.length} copie(s) placée(s) sur 3. Sélectionne les zones manquantes pour répartir les copies.`}</p>
          {placementCorrect
            ? <PixelButton onClick={() => setStage('classes')}>CHOISIR UNE CLASSE S3 →</PixelButton>
            : <PixelButton onClick={() => setPlacementChecked(false)}>CORRIGER LE PLACEMENT</PixelButton>}
        </div>}
      </> : <>
        <div className="incident-card">
          <span className="incident-icon">⌁</span>
          <div><span className="eyebrow">DÉFI · DISPONIBILITÉ ET ACCÈS</span><h2>CHOISIS LA CLASSE S3</h2><p>{scenario.prompt}</p></div>
          <span className="incident-alert">?</span>
        </div>
        <p className="class-choice-instruction">Choisis selon la fréquence d’accès et le délai de récupération acceptable. Compare la disponibilité indiquée pour chaque classe.</p>
        <div className="durability-class-options" role="group" aria-label="Classes de stockage S3">
          {storageClasses.map((storageClass) => {
            const isSelected = selectedClass === storageClass.id
            const isCorrectAnswer = !!selectedClass && storageClass.id === scenario.answer
            const statusClass = isSelected ? isSelected && correct ? 'correct' : 'incorrect' : selectedClass && isCorrectAnswer ? 'show-correct' : ''
            return <button key={storageClass.id} className={`durability-class-choice ${statusClass}`} onClick={() => chooseClass(storageClass.id)} disabled={!!selectedClass} aria-pressed={isSelected} type="button">
              <strong>{storageClass.name}</strong>
              <span>{storageClass.use}</span>
              <small>Disponibilité : {storageClass.availability} · Accès : {storageClass.retrieval}</small>
            </button>
          })}
        </div>
        {selectedClass && <div className={`notion-feedback ${correct ? 'right' : 'wrong'}`} aria-live="polite">
          <b>{correct ? 'BON CHOIX !' : `À RETENIR : ${correctStorageClass?.name}`}</b>
          <p>{correct ? scenario.reason : `${scenario.reason} La classe choisie affiche une disponibilité de ${selectedStorageClass?.availability} et un accès ${selectedStorageClass?.retrieval.toLowerCase()}.`}</p>
          {correct && <p>Cette classe indique une disponibilité de {selectedStorageClass?.availability} et un accès {selectedStorageClass?.retrieval.toLowerCase()}.</p>}
          <PixelButton onClick={nextScenario}>{question === classScenarios.length - 1 ? 'VOIR LE RÉCAPITULATIF →' : 'SCÉNARIO SUIVANT →'}</PixelButton>
        </div>}
      </>}
    </>}
  </section>
}
