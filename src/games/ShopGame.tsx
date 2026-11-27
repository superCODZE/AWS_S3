import { useCallback, useEffect, useState } from 'react'
import type { DragEvent } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { Clerk, Customer, Shelf, type BoxKind, Box } from '../components/Sprites'
import { DialogBox } from '../components/DialogBox'
import { PixelButton } from '../components/PixelButton'

type Level = 'archive' | 'rare' | 'rapide'
type Inventory = Record<BoxKind, { level: Level; count: number; idleTurns: number }>
type CustomerOrder = { kind: BoxKind; color: string }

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
  const [autoPlaying, setAutoPlaying] = useState(true)
  const [isServing, setIsServing] = useState(false)
  const [retrieving, setRetrieving] = useState<{ kind: BoxKind; level: Level } | null>(null)
  const [fastServe, setFastServe] = useState(false)
  const [fastKind, setFastKind] = useState<BoxKind | null>(null)
  const [demotedKind, setDemotedKind] = useState<BoxKind | null>(null)
  const [seconds, setSeconds] = useState(waitTime.rapide)
  const [totalWait, setTotalWait] = useState(0)
  const [selected, setSelected] = useState<BoxKind | null>(null)

  const isComplete = turn >= customerOrders.length
  const customer = customerOrders[Math.min(turn, customerOrders.length - 1)]
  const item = inventory[customer.kind]
  const isStored = storedKinds.includes(customer.kind)
  const boxKinds = Object.keys(inventory) as BoxKind[]
  const targetWait = waitTime[item.level]
  const customerKey = `customer-${turn}`

  useEffect(() => {
    if (seconds <= 0 || isComplete || isServing || (mode === 'auto' && !autoPlaying)) return
    const timer = window.setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 500)
    return () => window.clearInterval(timer)
  }, [seconds, mode, autoPlaying, isComplete, isServing])

  const moveTo = (kind: BoxKind, level: Level) => {
    setInventory((previous) => ({ ...previous, [kind]: { ...previous[kind], level, idleTurns: 0 } }))
    if (kind === customer.kind && !isComplete) setSeconds(waitTime[level])
  }

  const finishTurn = useCallback((updatedInventory: Inventory) => {
    const nextTurn = turn + 1
    setTurn(nextTurn)
    setSeconds(getWaitForTurn(nextTurn, updatedInventory))
  }, [turn])

  const retrieveCurrentFile = useCallback(() => {
    if (!isStored || isServing || isComplete) return
    const kind = customer.kind
    const currentItem = inventory[kind]
    const wasFast = currentItem.level === 'rapide' && currentItem.count > 0
    const updatedInventory = { ...inventory }
    let newlyDemoted: BoxKind | null = null

    if (mode === 'auto') {
      storedKinds.forEach((storedKind) => {
        if (storedKind === kind) return
        const otherItem = updatedInventory[storedKind]
        const idleTurns = otherItem.idleTurns + 1
        const demotionLimit = INACTIVE_REQUESTS_TO_DEMOTE[otherItem.level]
        if (demotionLimit !== undefined && idleTurns >= demotionLimit) {
          updatedInventory[storedKind] = { ...otherItem, level: lowerLevel[otherItem.level], idleTurns: 0 }
          newlyDemoted ??= storedKind
        } else {
          updatedInventory[storedKind] = { ...otherItem, idleTurns }
        }
      })
    }

    updatedInventory[kind] = {
      ...currentItem,
      count: currentItem.count + 1,
      idleTurns: 0,
    }
    setInventory(updatedInventory)
    setRetrieving({ kind, level: currentItem.level })
    setFastServe(false)
    setFastKind(null)
    setDemotedKind(null)
    setIsServing(true)
    setTotalWait((value) => value + waitTime[currentItem.level])
    setSeconds(0)

    window.setTimeout(() => {
      setRetrieving(null)
      setIsServing(false)
      setFastServe(wasFast)
      setFastKind(wasFast ? kind : null)
      setDemotedKind(newlyDemoted)
      finishTurn(updatedInventory)
      if (wasFast) window.setTimeout(() => setFastServe(false), 1500)
    }, 850)
  }, [customer.kind, finishTurn, inventory, isComplete, isServing, isStored, mode, storedKinds])

  useEffect(() => {
    if (mode !== 'auto' || !autoPlaying || seconds > 0 || isServing || isComplete) return
    const timer = window.setTimeout(retrieveCurrentFile, 450)
    return () => window.clearTimeout(timer)
  }, [mode, autoPlaying, seconds, isServing, isComplete, retrieveCurrentFile])

  const handleDrop = (event: DragEvent<HTMLDivElement>, level: Level) => {
    event.preventDefault()
    const kind = event.dataTransfer.getData('text/plain') as BoxKind
    if (boxKinds.includes(kind) && storedKinds.includes(kind)) moveTo(kind, level)
  }
  const onBoxDrag = (event: DragEvent<HTMLButtonElement>, kind: BoxKind) => event.dataTransfer.setData('text/plain', kind)
  const onBoxClick = (kind: BoxKind) => {
    if (mode === 'manual') setSelected((value) => value === kind ? null : kind)
  }
  const resetGame = () => {
    setInventory(initialInventory)
    setStoredKinds(initialStoredKinds)
    setTurn(0)
    setIsServing(false)
    setRetrieving(null)
    setFastServe(false)
    setFastKind(null)
    setDemotedKind(null)
    setSeconds(waitTime[initialInventory[customerOrders[0].kind].level])
    setTotalWait(0)
    setSelected(null)
    setAutoPlaying(true)
  }

  const dialogText = isComplete
    ? 'AMAZON S3 range tes objets selon leur usage. Après cinq demandes sans accès, un objet descend en RARE. Après deux autres demandes sans accès, il passe en GLACIER. La suite au prochain post !'
    : isServing && retrieving
        ? `Le vendeur récupère les ${fileNames[retrieving.kind]} pour le client !`
        : demotedKind
            ? `Les ${fileNames[demotedKind]} sont moins demandées : elles descendent vers ${levelLabel[inventory[demotedKind].level]} !`
            : fastServe
              ? `Les ${fileNames[fastKind ?? customer.kind]} sont récupérées en un éclair !`
              : `Un client veut récupérer les ${fileNames[customer.kind]}. Elles sont ${item.level === 'archive' ? 'tout au fond !' : item.level === 'rare' ? 'dans les rayons du milieu !' : 'à côté du comptoir !'}`

  const stepLabel = `CLIENT ${Math.min(turn + 1, customerOrders.length)} / ${customerOrders.length}`

  return <div className="shop-game game-surface">
    <DialogBox text={dialogText} className="shop-dialog" />
    <div className="shop-toolbar">
      <div className="mode-toggle" role="group" aria-label="Mode de jeu">
        <button className={mode === 'auto' ? 'active' : ''} onClick={() => setMode('auto')}>AUTOMATIQUE</button>
        <button className={mode === 'manual' ? 'active' : ''} onClick={() => setMode('manual')}>MANUEL</button>
      </div>
      <div className="shop-toolbar-actions">
        {mode === 'auto' && <button className="auto-control" onClick={() => setAutoPlaying((playing) => !playing)} aria-label={autoPlaying ? 'Mettre le jeu automatique en pause' : 'Reprendre le jeu automatique'}>{autoPlaying ? 'Ⅱ PAUSE AUTO' : '▶ REPRENDRE'}</button>}
        <div className="speed-indicator"><span>VITESSE</span><b>» x2</b></div>
      </div>
    </div>
    <LayoutGroup id="s3-shop">
      <div className="shop-scene">
        <div className="distance-arrow"><span>LOIN</span><i /><span>PROCHE</span></div>
        <div className="shelves-column">
          {(['archive', 'rare', 'rapide'] as const).map((level) => <Shelf key={level} label={levelLabel[level]} distance={level === 'archive' ? 'STOCKAGE FROID' : level === 'rare' ? 'STOCKAGE ÉCONOME' : 'ACCÈS RAPIDE'} className={`shelf-${level}`} onDrop={(event) => handleDrop(event, level)}>
            {boxKinds.filter((kind) => storedKinds.includes(kind) && inventory[kind].level === level).map((kind) => <Box key={kind} kind={kind} count={inventory[kind].count} draggable={mode === 'manual'} selected={selected === kind} onClick={() => onBoxClick(kind)} onDragStart={(event) => onBoxDrag(event, kind)} />)}
          </Shelf>)}
        </div>
        <div className="shop-characters">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={customerKey} className="customer-arrival" initial={{ x: 42, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -42, opacity: 0 }} transition={{ duration: 0.4 }}>
              <Customer color={customer.color}>
                <span className="customer-demand">{isServing ? 'REÇU !' : isComplete ? '♥' : `${fileIcons[customer.kind]} ${fileNames[customer.kind]}`}</span>
              </Customer>
            </motion.div>
          </AnimatePresence>
          <Clerk />
          <div className="clerk-label">TON VENDEUR</div>
        </div>
        {retrieving && <motion.div className="delivery-flight" initial={{ left: '59%', top: retrieving.level === 'archive' ? '15%' : retrieving.level === 'rare' ? '41%' : '66%', opacity: 0, scale: 0.65 }} animate={{ left: '84%', top: '68%', opacity: 1, scale: 1, rotate: [0, 10, 0] }} transition={{ duration: 0.8, ease: 'easeInOut' }} aria-hidden="true">{fileIcons[retrieving.kind]}</motion.div>}
        <div className="shop-counter-sign">AMAZON S3 <span>OBJETS · BUCKETS · CLÉS</span></div>
        {fastServe && <span className="counter-heart" aria-label="Service rapide">♥</span>}
      </div>
    </LayoutGroup>
    {mode === 'manual' && !isServing && !isComplete && <div className="shop-actions" role="group" aria-label="Action du client">
      <PixelButton disabled={seconds > 0 || !isStored} onClick={retrieveCurrentFile}>RÉCUPÉRER L’OBJET ↑</PixelButton>
    </div>}
    {mode === 'manual' && selected && !isServing && <div className="manual-move" aria-live="polite"><span>BOÎTE SÉLECTIONNÉE : {fileNames[selected]}</span><div>{(['archive', 'rare', 'rapide'] as const).map((level) => <button key={level} onClick={() => { moveTo(selected, level); setSelected(null) }}>{levelLabel[level]}</button>)}</div></div>}
    <div className="shop-status">
      <div className="waiting-copy"><span>ATTENTE</span><b>{String(seconds).padStart(2, '0')} s</b><div className="waiting-track"><span style={{ width: `${Math.min(100, (seconds / targetWait) * 100)}%` }} /></div></div>
      <span className="turn-count">{stepLabel}</span>
      {mode === 'auto' && <PixelButton disabled={isServing || (!isComplete && (autoPlaying || seconds > 0))} onClick={() => {
        if (isComplete) resetGame()
        else retrieveCurrentFile()
      }}>{isComplete ? 'REJOUER ↻' : isServing ? 'SERVICE...' : autoPlaying ? 'SIMULATION AUTO...' : seconds > 0 ? 'ATTENTE...' : 'CONTINUER →'}</PixelButton>}
      {mode === 'manual' && isComplete && <PixelButton onClick={resetGame}>REJOUER ↻</PixelButton>}
    </div>
    {isComplete && <div className="shop-result" aria-live="polite"><span>ATTENTE CUMULÉE</span><strong>{totalWait} s</strong><small>{mode === 'auto' ? 'Après cinq demandes sans accès, un objet descend de STANDARD à RARE. En RARE, deux demandes sans accès supplémentaires le font passer en GLACIER. Il ne remonte pas lorsqu’il est consulté.' : 'En mode manuel, déplace les objets entre les étagères pour choisir leur classe. Les récupérer ne les fait pas remonter.'}</small></div>}
    <div className="game-legend"><span>LA BOUTIQUE = S3</span><i /> <span>RAPIDE = STANDARD</span><i /> <span>RARE = STANDARD-IA</span><i /> <span>ARCHIVE = GLACIER</span></div>
    <div className="game-tip"><b>{mode === 'manual' ? 'À TOI DE JOUER' : 'ACCÈS AUX DONNÉES'}</b><span>{mode === 'manual' ? 'Les objets sont déjà rangés dans les étagères. Récupère ceux demandés et déplace les boîtes pour choisir leur classe. Les récupérer ne les fait pas remonter.' : 'Après cinq demandes sans accès, un objet descend de STANDARD à RARE. S’il est ensuite ignoré pendant deux autres demandes, il descend en GLACIER.'}</span></div>
    <div className="shelf-accessible" aria-live="polite">{isComplete ? 'Simulation terminée.' : `Client ${turn + 1} : ${fileNames[customer.kind]} · objet déjà présent dans S3, classe ${levelLabel[item.level]} · ${mode === 'manual' ? 'à récupérer' : 'récupération automatique'}.`}</div>
  </div>
}
