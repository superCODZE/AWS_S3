import { useState } from 'react'
import { PixelButton } from '../components/PixelButton'

const events = [
  { id: 'durability', icon: '▧', title: 'UN DISQUE TOMBE EN PANNE', text: 'Un disque contenant une copie de ton fichier s’arrête.', right: 'DURABILITÉ', explanation: 'La réplication sur plusieurs disques et plusieurs AZ protège tes données contre la perte.' },
  { id: 'availability', icon: '⌁', title: 'UNE ZONE DEVIENT INACCESSIBLE', text: 'Pendant un incident, cette AZ ne peut pas répondre à ta requête.', right: 'DISPONIBILITÉ', explanation: 'La disponibilité mesure si tu peux accéder à ton objet à cet instant.' },
]
export function DurabilityGame() {
  const [step, setStep] = useState(0)
  const [answer, setAnswer] = useState<string | null>(null)
  const event = events[step]
  const complete = step >= events.length
  const choose = (value: string) => setAnswer(value)
  const next = () => { setStep((value) => value + 1); setAnswer(null) }
  const restart = () => { setStep(0); setAnswer(null) }
  return <section className="game-surface durability-game">
    {complete ? <div className="quiz-result"><span className="result-spark">✳</span><span className="eyebrow">SIMULATION TERMINÉE</span><h2>Bien joué !</h2><p>Les données peuvent être durables sans être accessibles à chaque instant.</p><div className="durability-stats"><strong>99,999999999%<small>DURABILITÉ · 11 NEUF</small></strong><strong>99,99%<small>DISPONIBILITÉ · ≈ 53 MIN/AN</small></strong></div><PixelButton onClick={restart}>REJOUER ↻</PixelButton></div> : <>
      <div className="simulation-progress"><span>ÉVÉNEMENT {step + 1} / 2</span><span>ZONE : US-EAST-1A <i>●</i></span></div>
      <div className="incident-card"><span className="incident-icon">{event.icon}</span><div><span className="eyebrow">ALERTE SIMULATION</span><h2>{event.title}</h2><p>{event.text}</p></div><span className="incident-alert">!</span></div>
      <div className="replica-visual" aria-label="Schéma de réplication sur trois zones"><div className="replica-object">📦<small>TON OBJET</small></div><div className="replica-lines"><i /><i /><i /></div><div className="replica-zones"><span>AZ 1<br /><b>▣</b></span><span>AZ 2<br /><b>▣</b></span><span>AZ 3<br /><b>▣</b></span></div></div>
      <div className="notion-question"><span>QUELLE NOTION EST CONCERNÉE ?</span><div>{['durability', 'availability'].map((notion) => <button key={notion} className={answer === notion ? answer === event.id ? 'correct' : 'incorrect' : ''} onClick={() => choose(notion)} disabled={!!answer}>{notion === 'durability' ? 'DURABILITÉ' : 'DISPONIBILITÉ'}</button>)}</div></div>
      {answer && <div className={`notion-feedback ${answer === event.id ? 'right' : 'wrong'}`} aria-live="polite"><b>{answer === event.id ? 'EXACT !' : `LA BONNE RÉPONSE : ${event.right}`}</b><p>{event.explanation}</p><PixelButton onClick={next}>{step === 1 ? 'VOIR LES RÉSULTATS →' : 'ÉVÉNEMENT SUIVANT →'}</PixelButton></div>}
    </>}
  </section>
}
