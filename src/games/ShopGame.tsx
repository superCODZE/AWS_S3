import { useCallback, useEffect, useRef, useState } from 'react'
import type { DragEvent } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { Clerk, Customer, Shelf, type BoxKind, Box } from '../components/Sprites'
import { PixelButton } from '../components/PixelButton'

type Level = 'archive' | 'rare' | 'rapide'
type Inventory = Record<BoxKind, { level: Level; count: number; idleTurns: number }>
type CustomerOrder = { kind: BoxKind; color: string }
type Demotion = { kind: BoxKind; from: Level; to: Level; idleTurns: number }
type TransactionSummary = { customer: number; kind: BoxKind; level: Level; wait: number; demotions: Demotion[] }

const initialInventory: Inventory = {
  photo: { level: 'rapide', count: 0, idleTurns: 0 },
  document: { level: 'rapide', count: 0, idleTurns: 0 },
  video: { level: 'rapide', count: 0, idleTurns: 0 },
  music: { level: 'rapide', count: 0, idleTurns: 0 },
  folder: { level: 'rapide', count: 0, idleTurns: 0 },
}
const accessCustomers: CustomerOrder[] = [
  { kind: 'photo', color: 'blue' },
  { kind: 'document', color: 'violet' },
  { kind: 'video', color: 'pink' },
  { kind: 'photo', color: 'blue' },
  { kind: 'photo', color: 'blue' },
  { kind: 'photo', color: 'blue' },
  { kind: 'folder', color: 'violet' },
  { kind: 'music', color: 'pink' },
  { kind: 'video', color: 'pink' },
  { kind: 'photo', color: 'blue' },
  { kind: 'document', color: 'violet' },
  { kind: 'photo', color: 'blue' },
  { kind: 'folder', color: 'violet' },
  { kind: 'music', color: 'pink' },
  { kind: 'photo', color: 'blue' },
]
const customerOrders = accessCustomers
const initialStoredKinds: BoxKind[] = ['photo', 'document', 'video', 'music', 'folder']
const fileNames: Record<BoxKind, string> = { photo: 'PHOTOS', document: 'DOCUMENTS', video: 'VIDÉOS', music: 'MUSIQUE', folder: 'DOSSIERS' }
const fileIcons: Record<BoxKind, string> = { photo: '▧', document: '▤', video: '▶', music: '♫', folder: '▰' }
const waitTime: Record<Level, number> = { archive: 9, rare: 6, rapide: 3 }
const levelLabel: Record<Level, string> = { archive: 'ARCHIVE', rare: 'RARE', rapide: 'RAPIDE' }
const lowerLevel: Record<Level, Level> = { archive: 'archive', rare: 'archive', rapide: 'rare' }
const INACTIVE_REQUESTS_TO_DEMOTE: Partial<Record<Level, number>> = { rapide: 5, rare: 2 }

function getRequiredDemotion(item: Inventory[BoxKind]) {
  const demotionLimit = INACTIVE_REQUESTS_TO_DEMOTE[item.level]
  return demotionLimit !== undefined && item.idleTurns >= demotionLimit ? lowerLevel[item.level] : null
}

function getWaitForTurn(turn: number, inventory: Inventory) {
  if (turn >= customerOrders.length) return 0
  const { kind } = customerOrders[turn]
  return waitTime[inventory[kind].level]
}

export function ShopGame() {
  const [inventory, setInventory] = useState<Inventory>(initialInventory)
  const [storedKinds, setStoredKinds] = useState<BoxKind[]>(initialStoredKinds)
  const [turn, setTurn] = useState(0)
  const [mode, setMode] = useState<'auto' | 'manual'>('auto')
  const [autoAdvance, setAutoAdvance] = useState(true)
  const [awaitingNext, setAwaitingNext] = useState(false)
  const [isServing, setIsServing] = useState(false)
  const serviceTimeout = useRef<number | null>(null)
  const [retrieving, setRetrieving] = useState<{ kind: BoxKind; level: Level } | null>(null)
  const [fastServe, setFastServe] = useState(false)
  const [lastTransaction, setLastTransaction] = useState<TransactionSummary | null>(null)
  const [seconds, setSeconds] = useState(waitTime.rapide)
  const [totalWait, setTotalWait] = useState(0)
  const [selected, setSelected] = useState<BoxKind | null>(null)
  const [customerDropTarget, setCustomerDropTarget] = useState(false)

  const isComplete = turn >= customerOrders.length
  const customer = customerOrders[Math.min(turn, customerOrders.length - 1)]
  const item = inventory[customer.kind]
  const isStored = storedKinds.includes(customer.kind)
  const boxKinds = Object.keys(inventory) as BoxKind[]
  const requiredDemotions = mode === 'manual' && !isComplete
    ? storedKinds.flatMap((kind) => {
      const level = getRequiredDemotion(inventory[kind])
      return level ? [{ kind, level }] : []
    })
    : []
  const targetWait = waitTime[item.level]
  const customerKey = `customer-${turn}`

  useEffect(() => {
    if (seconds <= 0 || isComplete || isServing) return
    const timer = window.setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 500)
    return () => window.clearInterval(timer)
  }, [seconds, isComplete, isServing])

  useEffect(() => () => {
    if (serviceTimeout.current !== null) window.clearTimeout(serviceTimeout.current)
  }, [])

  const moveTo = (kind: BoxKind, level: Level) => {
    const requiredLevel = mode === 'manual' ? getRequiredDemotion(inventory[kind]) : null
    if (inventory[kind].level === level || (requiredLevel && level !== requiredLevel)) return
    setInventory((previous) => ({ ...previous, [kind]: { ...previous[kind], level, idleTurns: 0 } }))
    if (kind === customer.kind && !isComplete) setSeconds(waitTime[level])
  }

  const finishTurn = useCallback((updatedInventory: Inventory) => {
    const nextTurn = turn + 1
    if (mode === 'auto' && nextTurn < customerOrders.length) {
      setAwaitingNext(true)
      setSeconds(0)
      setAutoAdvance(false)
      return
    }
    setTurn(nextTurn)
    setSeconds(getWaitForTurn(nextTurn, updatedInventory))
    setAwaitingNext(false)
    if (mode === 'auto') setAutoAdvance(false)
    if (nextTurn >= customerOrders.length) {
      setMode('manual')
    }
  }, [mode, turn])

  const retrieveCurrentFile = useCallback(() => {
    if (!isStored || isServing || isComplete || requiredDemotions.length > 0) return
    const kind = customer.kind
    const currentItem = inventory[kind]
    const wasFast = currentItem.level === 'rapide' && currentItem.count > 0
    const updatedInventory = { ...inventory }
    const turnDemotions: Demotion[] = []

    storedKinds.forEach((storedKind) => {
      if (storedKind === kind) return
      const otherItem = updatedInventory[storedKind]
      const idleTurns = otherItem.idleTurns + 1
      const demotionLimit = INACTIVE_REQUESTS_TO_DEMOTE[otherItem.level]
      if (mode === 'auto' && demotionLimit !== undefined && idleTurns >= demotionLimit) {
        const nextLevel = lowerLevel[otherItem.level]
        const demotion = { kind: storedKind, from: otherItem.level, to: nextLevel, idleTurns }
        updatedInventory[storedKind] = { ...otherItem, level: nextLevel, idleTurns: 0 }
        turnDemotions.push(demotion)
        console.info(`[Boutique S3] ${fileNames[storedKind]}: ${levelLabel[demotion.from]} -> ${levelLabel[demotion.to]} (inactivité : ${idleTurns})`)
      } else {
        updatedInventory[storedKind] = { ...otherItem, idleTurns }
      }
    })

    updatedInventory[kind] = {
      ...currentItem,
      count: currentItem.count + 1,
      idleTurns: 0,
    }
    setInventory(updatedInventory)
    setRetrieving({ kind, level: currentItem.level })
    setFastServe(false)
    setIsServing(true)
    setTotalWait((value) => value + waitTime[currentItem.level])
    setSeconds(0)
    serviceTimeout.current = window.setTimeout(() => {
      serviceTimeout.current = null
      setRetrieving(null)
      setIsServing(false)
      setFastServe(wasFast)
      setLastTransaction({
        customer: turn + 1,
        kind,
        level: currentItem.level,
        wait: waitTime[currentItem.level],
        demotions: turnDemotions,
      })
      finishTurn(updatedInventory)
      if (wasFast) window.setTimeout(() => setFastServe(false), 1500)
    }, 850)
  }, [customer.kind, finishTurn, inventory, isComplete, isServing, isStored, mode, requiredDemotions.length, storedKinds, turn])

  useEffect(() => {
    if (mode !== 'auto' || awaitingNext || !autoAdvance || seconds > 0 || isServing || isComplete) return
    const timer = window.setTimeout(retrieveCurrentFile, 450)
    return () => window.clearTimeout(timer)
  }, [mode, awaitingNext, autoAdvance, seconds, isServing, isComplete, retrieveCurrentFile])

  const handleDrop = (event: DragEvent<HTMLDivElement>, level: Level) => {
    event.preventDefault()
    const kind = event.dataTransfer.getData('text/plain') as BoxKind
    if (boxKinds.includes(kind) && storedKinds.includes(kind)) moveTo(kind, level)
  }
  const handleCustomerDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    if (mode === 'manual' && requiredDemotions.length === 0) setCustomerDropTarget(true)
  }
  const handleCustomerDragLeave = (event: DragEvent<HTMLDivElement>) => {
    if (event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget)) return
    setCustomerDropTarget(false)
  }
  const handleCustomerDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setCustomerDropTarget(false)
    if (mode !== 'manual' || isServing || isComplete || awaitingNext || seconds > 0 || requiredDemotions.length > 0) return
    const kind = boxKinds.find((candidate) => candidate === event.dataTransfer.getData('text/plain'))
    if (kind === customer.kind && storedKinds.includes(kind)) retrieveCurrentFile()
  }
  const onBoxDrag = (event: DragEvent<HTMLButtonElement>, kind: BoxKind) => event.dataTransfer.setData('text/plain', kind)
  const onBoxClick = (kind: BoxKind) => {
    if (mode === 'manual' && !awaitingNext) setSelected((value) => value === kind ? null : kind)
  }
  const advanceToNextCustomer = () => {
    const nextTurn = turn + 1
    setTurn(nextTurn)
    setSeconds(getWaitForTurn(nextTurn, inventory))
    setAwaitingNext(false)
    setAutoAdvance(mode === 'auto')
  }
  const resetGame = () => {
    if (serviceTimeout.current !== null) {
      window.clearTimeout(serviceTimeout.current)
      serviceTimeout.current = null
    }
    setInventory(initialInventory)
    setStoredKinds(initialStoredKinds)
    setTurn(0)
    setIsServing(false)
    setRetrieving(null)
    setFastServe(false)
    setLastTransaction(null)
    setAwaitingNext(false)
    setSeconds(waitTime[initialInventory[customerOrders[0].kind].level])
    setTotalWait(0)
    setSelected(null)
    setAutoAdvance(mode === 'auto')
  }

  const transactionMessage = lastTransaction
    ? `Client ${lastTransaction.customer} : les ${fileNames[lastTransaction.kind]} ont été récupérées dans la classe ${levelLabel[lastTransaction.level]} en ${lastTransaction.wait} s.${lastTransaction.demotions.length > 0 ? ` Déclassements : ${lastTransaction.demotions.map(({ kind, from, to }) => `${fileNames[kind]} ${levelLabel[from]} → ${levelLabel[to]}`).join(' · ')}.` : ''}`
    : 'Le récapitulatif de chaque transaction apparaîtra ici.'

  const stepLabel = `CLIENT ${Math.min(turn + 1, customerOrders.length)} / ${customerOrders.length}`

  return <div className="shop-game game-surface">
    <div className="shop-layout">
    <div className="shop-main">
    <div className="dialog-box shop-dialog" role="status" aria-live="polite">
      <span className="dialog-star" aria-hidden="true">✦</span>
      <span>{transactionMessage}</span>
    </div>
    <div className="shop-toolbar">
      <div className="mode-toggle" role="group" aria-label="Mode de jeu">
      <button type="button" className={mode === 'auto' ? 'active' : ''} onClick={() => {
        setMode('auto')
        setAutoAdvance(true)
      }}>AUTOMATIQUE</button>
        <button type="button" className={mode === 'manual' ? 'active' : ''} onClick={() => {
          setMode('manual')
          setAutoAdvance(false)
          setSelected(null)
        }}>MANUEL</button>
      </div>
        <PixelButton type="button" variant="secondary" onClick={resetGame}>RÉINITIALISER ↻</PixelButton>
    </div>
    <LayoutGroup id="s3-shop">
      <div className="shop-scene">
        <div className="distance-arrow"><span>LOIN</span><i /><span>PROCHE</span></div>
        <div className="shelves-column">
          {(['archive', 'rare', 'rapide'] as const).map((level) => <Shelf key={level} label={levelLabel[level]} distance={level === 'archive' ? 'STOCKAGE FROID' : level === 'rare' ? 'STOCKAGE ÉCONOME' : 'ACCÈS RAPIDE'} className={`shelf-${level}`} onDrop={(event) => handleDrop(event, level)}>
            {boxKinds.filter((kind) => storedKinds.includes(kind) && inventory[kind].level === level).map((kind) => <Box key={kind} kind={kind} count={inventory[kind].count} draggable={mode === 'manual' && !awaitingNext} selected={selected === kind} onClick={() => onBoxClick(kind)} onDragStart={(event) => onBoxDrag(event, kind)} />)}
          </Shelf>)}
        </div>
        <div
          className={`shop-characters${customerDropTarget ? ' drop-target' : ''}`}
          onDragOver={handleCustomerDragOver}
          onDragLeave={handleCustomerDragLeave}
          onDrop={handleCustomerDrop}
          role="group"
          aria-label={mode === 'manual' ? 'Zone de dépôt du client' : 'Client et vendeur'}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={customerKey} className="customer-arrival" initial={{ x: 42, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -42, opacity: 0 }} transition={{ duration: 0.4 }}>
              <Customer color={customer.color}>
                <span className="customer-demand">{isServing || awaitingNext ? 'REÇU !' : isComplete ? '♥' : `${fileIcons[customer.kind]} ${fileNames[customer.kind]}`}</span>
              </Customer>
            </motion.div>
          </AnimatePresence>
          <Clerk />
          <div className="clerk-label">TON VENDEUR</div>
        </div>
        {retrieving && <motion.div className="delivery-flight" initial={{ left: '22%', top: retrieving.level === 'archive' ? '15%' : retrieving.level === 'rare' ? '41%' : '66%', opacity: 0, scale: 0.65 }} animate={{ left: 'var(--shop-delivery-x)', top: 'var(--shop-delivery-y)', opacity: 1, scale: 1, rotate: [0, 10, 0] }} transition={{ duration: 0.8, ease: 'easeInOut' }} aria-hidden="true">{fileIcons[retrieving.kind]}</motion.div>}
        {fastServe && <span className="counter-heart" aria-label="Service rapide">♥</span>}
      </div>
    </LayoutGroup>
    </div>
    <aside className="shop-sidebar" aria-label="Commandes et repères du jeu">
    {mode === 'manual' && selected && !isServing && !awaitingNext && <div className="manual-move" aria-live="polite"><span>BOÎTE SÉLECTIONNÉE : {fileNames[selected]}</span><div>{(['archive', 'rare', 'rapide'] as const).map((level) => {
      const requiredLevel = getRequiredDemotion(inventory[selected])
      return <button key={level} disabled={inventory[selected].level === level || (requiredLevel !== null && level !== requiredLevel)} onClick={() => { moveTo(selected, level); setSelected(null) }}>{levelLabel[level]}</button>
    })}</div></div>}
    {requiredDemotions.length > 0 && <div className="manual-move" role="status" aria-live="polite">
      <span>ACCÈS PEU FRÉQUENTS : déplace {requiredDemotions.map(({ kind, level }) => `${fileNames[kind]} → ${levelLabel[level]}`).join(' · ')} avant de servir le prochain client.</span>
    </div>}
    <div className="shop-status">
      <div className="waiting-copy"><span>ATTENTE</span><b>{String(seconds).padStart(2, '0')} s</b><div className="waiting-track"><span style={{ width: `${Math.min(100, (seconds / targetWait) * 100)}%` }} /></div></div>
      <span className="turn-count">{stepLabel}</span>
      {awaitingNext && <PixelButton type="button" onClick={advanceToNextCustomer}>SUIVANT →</PixelButton>}
      {mode === 'auto' && !awaitingNext && <PixelButton disabled={isServing || seconds > 0} onClick={() => {
        if (isComplete) resetGame()
        else {
          setAutoAdvance(false)
          retrieveCurrentFile()
        }
      }}>{isComplete ? 'REJOUER ↻' : isServing ? 'ENVOI...' : seconds > 0 ? 'ATTENTE...' : 'SERVIR →'}</PixelButton>}
      {mode === 'manual' && isComplete && <PixelButton onClick={resetGame}>REJOUER ↻</PixelButton>}
    </div>
    <div className="shop-result" aria-live="polite"><span>ATTENTE CUMULÉE</span><strong>{totalWait} s</strong><small>{mode === 'auto' ? 'Après cinq demandes sans accès, un objet descend de STANDARD à RARE. En RARE, deux demandes sans accès supplémentaires le font passer en GLACIER. Il ne remonte pas lorsqu’il est consulté.' : 'Après cinq clients sans accès, déplace l’objet de STANDARD vers RARE. Après deux autres clients sans accès, déplace-le vers GLACIER. Le déclassement est obligatoire avant de servir le client suivant.'}</small></div>
    <ul className="game-legend" role="list">
      <li>Rapide <span>Standard</span></li>
      <li>Rare <span>Standard-IA + One Zone-IA</span></li>
      <li>Archive <span>Glacier</span></li>
    </ul>
    </aside>
    </div>
    <div className="shelf-accessible" aria-live="polite">{isComplete ? 'Simulation terminée.' : awaitingNext ? `Client ${turn + 1} servi. Active le bouton Suivant pour continuer.` : requiredDemotions.length > 0 ? `Déclassement obligatoire : ${requiredDemotions.map(({ kind, level }) => `${fileNames[kind]} vers ${levelLabel[level]}`).join(', ')} avant de servir le client.` : `Client ${turn + 1} : ${fileNames[customer.kind]} · objet déjà présent dans S3, classe ${levelLabel[item.level]} · ${mode === 'manual' ? 'à glisser vers le client après le compte à rebours' : 'récupération automatique'}.`}</div>
  </div>
}
