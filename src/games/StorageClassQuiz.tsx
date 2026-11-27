import { useState } from 'react'
import { PixelButton } from '../components/PixelButton'
import { classForId, storageClasses } from '../data/storageClasses'
import { quizScenarios } from '../data/course'

export function StorageClassQuiz() {
  const [question, setQuestion] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const finished = question >= quizScenarios.length
  const scenario = quizScenarios[question]
  const correct = selected === scenario?.answer
  const estimate = classForId(selected ?? scenario?.answer ?? 'standard')
  const choose = (id: string) => {
    if (selected) return
    setSelected(id)
    if (id === scenario.answer) setScore((value) => value + 1)
  }
  const next = () => { setQuestion((value) => value + 1); setSelected(null) }
  const restart = () => { setQuestion(0); setSelected(null); setScore(0) }
  return <section className="game-surface quiz-game">
    {finished ? <div className="quiz-result"><span className="result-spark">✳</span><span className="eyebrow">QUIZ TERMINÉ</span><h2>{score} <small>/ 8</small></h2><p>{score >= 6 ? 'Belle maîtrise des classes de stockage !' : 'Encore quelques tours dans la boutique et tu seras incollable.'}</p><PixelButton onClick={restart}>REJOUER ↻</PixelButton></div> : <>
      <div className="quiz-progress"><span>SCÉNARIO {question + 1} / 8</span><div>{quizScenarios.map((_, index) => <i key={index} className={index < question ? 'complete' : index === question ? 'current' : ''} />)}</div><span>SCORE <b>{score}</b></span></div>
      <div className="quiz-question"><span>SCÉNARIO CLIENT</span><h2>{scenario.prompt}</h2><p>Quelle classe de stockage S3 choisirais-tu ?</p></div>
      <div className="quiz-options">{storageClasses.map((storageClass) => <button key={storageClass.id} className={`quiz-option ${selected === storageClass.id ? storageClass.id === scenario.answer ? 'correct' : 'incorrect' : selected && storageClass.id === scenario.answer ? 'show-correct' : ''}`} onClick={() => choose(storageClass.id)} disabled={!!selected}><span>{storageClass.name}</span><small>{storageClass.priceLabel}</small><b>{selected === storageClass.id ? storageClass.id === scenario.answer ? '✓' : '×' : selected && storageClass.id === scenario.answer ? '✓' : '↗'}</b></button>)}</div>
      {selected && <div className={`quiz-feedback ${correct ? 'right' : 'wrong'}`} aria-live="polite"><b>{correct ? 'BON CHOIX !' : `PAS TOUT À FAIT — ${classForId(scenario.answer)?.name}`}</b><p>{scenario.reason}</p><span>ESTIMATION POUR 1 To : <strong>{((estimate?.price ?? 0) * 1024).toFixed(2)} $ / MOIS</strong><small>Calcul indicatif sur 1 024 Go, hors frais et options.</small></span><PixelButton onClick={next}>{question === 7 ? 'VOIR MON RÉSULTAT →' : 'QUESTION SUIVANTE →'}</PixelButton></div>}
    </>}
  </section>
}
