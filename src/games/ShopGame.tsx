import { useCallback, useEffect, useState } from 'react'
import type { DragEvent } from 'react'
import { LayoutGroup } from 'framer-motion'
import { Clerk, Customer, Shelf, type BoxKind, Box } from '../components/Sprites'
import { DialogBox } from '../components/DialogBox'
import { PixelButton } from '../components/PixelButton'

type Level = 'archive' | 'rare' | 'rapide'
type Inventory = Record<BoxKind, { level: Level; count: number }>
const initialInventory: Inventory = {
  photo: { level: 'archive', count: 0 }, document: { level: 'rare', count: 0 }, video: { level: 'archive', count: 0 }, music: { level: 'rapide', count: 0 }, folder: { level: 'rare', count: 0 },
}
const customers: { kind: BoxKind; color: string }[] = [{ kind: 'photo', color: 'blue' }, { kind: 'document', color: 'violet' }, { kind: 'video', color: 'pink' }, { kind: 'photo', color: 'blue' }, { kind: 'photo', color: 'blue' }, { kind: 'photo', color: 'blue' }, { kind: 'folder', color: 'violet' }, { kind: 'music', color: 'pink' }]
const fileNames: Record<BoxKind, string> = { photo: 'PHOTOS', document: 'DOCUMENTS', video: 'VIDÉOS', music: 'MUSIQUE', folder: 'DOSSIERS' }
const waitTime: Record<Level, number> = { archive: 9, rare: 6, rapide: 3 }
const levelLabel: Record<Level, string> = { archive: 'ARCHIVE', rare: 'RARE', rapide: 'RAPIDE' }

export function ShopGame() {
  const [inventory, setInventory] = useState<Inventory>(initialInventory)
  const [turn, setTurn] = useState(0)
  const [mode, setMode] = useState<'auto' | 'manual'>('auto')
  const [autoPlaying, setAutoPlaying] = useState(true)
  const [fastServe, setFastServe] = useState(false)
  const [fastKind, setFastKind] = useState<BoxKind | null>(null)
  const [movedKind, setMovedKind] = useState<BoxKind | null>(null)
  const [seconds, setSeconds] = useState(waitTime.archive)
  const [selected, setSelected] = useState<BoxKind | null>(null)
  const customer = customers[turn % customers.length]
  const item = inventory[customer.kind]
  const isComplete = turn >= 8
  const boxKinds = Object.keys(inventory) as BoxKind[]

  useEffect(() => {
    if (seconds <= 0 || (mode === 'auto' && !autoPlaying)) return
    const timer = window.setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 500)
    return () => window.clearInterval(timer)
  }, [seconds, mode, autoPlaying])

  const moveTo = (kind: BoxKind, level: Level) => {
    setInventory((previous) => ({ ...previous, [kind]: { ...previous[kind], level } }))
    if (kind === customer.kind && !isComplete) setSeconds(waitTime[level])
  }
  const serveCustomer = useCallback(() => {
    if (isComplete) return
    const currentItem = inventory[customer.kind]
    const wasFast = currentItem.level === 'rapide' && currentItem.count > 0
    const nextCount = currentItem.count + 1
    const shouldUpgrade = nextCount >= 3 && currentItem.level !== 'rapide'
    setInventory((previous) => ({ ...previous, [customer.kind]: { ...previous[customer.kind], count: nextCount, level: shouldUpgrade ? 'rapide' : previous[customer.kind].level } }))
    setFastServe(wasFast)
    setFastKind(wasFast ? customer.kind : null)
    setMovedKind(null)
    if (wasFast) window.setTimeout(() => setFastServe(false), 1500)
    const nextKind = customers[(turn + 1) % customers.length].kind
    const nextLevel = nextKind === customer.kind && shouldUpgrade ? 'rapide' : inventory[nextKind].level
    setSeconds(waitTime[nextLevel])
    if (shouldUpgrade) {
      window.setTimeout(() => {
        setMovedKind(customer.kind)
      }, 800)
    }
    setTurn((value) => value + 1)
  }, [customer, inventory, isComplete, turn])
  useEffect(() => {
    if (mode !== 'auto' || !autoPlaying || seconds > 0 || isComplete) return
    const timer = window.setTimeout(serveCustomer, 500)
    return () => window.clearTimeout(timer)
  }, [mode, autoPlaying, seconds, isComplete, serveCustomer])
  const handleDrop = (event: DragEvent<HTMLDivElement>, level: Level) => {
    event.preventDefault()
    const kind = event.dataTransfer.getData('text/plain') as BoxKind
    if (boxKinds.includes(kind)) moveTo(kind, level)
  }
  const onBoxDrag = (event: DragEvent<HTMLButtonElement>, kind: BoxKind) => event.dataTransfer.setData('text/plain', kind)
  const onBoxClick = (kind: BoxKind) => {
    if (mode === 'manual') setSelected((value) => value === kind ? null : kind)
    else setSelected(kind)
  }
  const dialogText = isComplete
    ? 'AMAZON S3 range tes objets selon leur usage. Très demandé = accès rapide. Peu demandé = stockage moins cher. Intelligent-Tiering le fait tout seul. La suite au prochain post !'
    : movedKind
      ? `Les ${fileNames[movedKind]} sont maintenant près du comptoir !`
    : fastServe
      ? `Les ${fileNames[fastKind ?? customer.kind]} sont servies en un éclair !`
      : mode === 'manual'
        ? `Mode manuel : déplace les boîtes pour réduire l’attente. Où rangerais-tu les ${fileNames[customer.kind]} ?`
        : `Un client veut les ${fileNames[customer.kind]}. Elles sont ${item.level === 'archive' ? 'tout au fond !' : item.level === 'rare' ? 'dans les rayons du milieu !' : 'à côté du comptoir !'}`
  const targetWait = waitTime[item.level]

  return <div className="shop-game game-surface">
    <DialogBox text={dialogText} className="shop-dialog" />
    <div className="shop-toolbar"><div className="mode-toggle" role="group" aria-label="Mode de jeu"><button className={mode === 'auto' ? 'active' : ''} onClick={() => setMode('auto')}>AUTOMATIQUE</button><button className={mode === 'manual' ? 'active' : ''} onClick={() => setMode('manual')}>MANUEL</button></div><div className="shop-toolbar-actions">{mode === 'auto' && <button className="auto-control" onClick={() => setAutoPlaying((playing) => !playing)} aria-label={autoPlaying ? 'Mettre le jeu automatique en pause' : 'Reprendre le jeu automatique'}>{autoPlaying ? 'Ⅱ PAUSE AUTO' : '▶ REPRENDRE'}</button>}<div className="speed-indicator"><span>VITESSE</span><b>» x2</b></div></div></div>
    <LayoutGroup id="s3-shop">
    <div className="shop-scene">
      <div className="distance-arrow"><span>LOIN</span><i /><span>PROCHE</span></div>
      <div className="shelves-column">
        {(['archive', 'rare', 'rapide'] as const).map((level) => <Shelf key={level} label={levelLabel[level]} distance={level === 'archive' ? 'STOCKAGE FROID' : level === 'rare' ? 'STOCKAGE ÉCONOME' : 'ACCÈS RAPIDE'} className={`shelf-${level}`} onDrop={(event) => handleDrop(event, level)}>
          {boxKinds.filter((kind) => inventory[kind].level === level).map((kind) => <Box key={kind} kind={kind} count={inventory[kind].count} draggable={mode === 'manual'} selected={selected === kind} onClick={() => onBoxClick(kind)} onDragStart={(event) => onBoxDrag(event, kind)} />)}
        </Shelf>)}
      </div>
      <div className="shop-characters"><Customer color={customer.color}><span className="customer-demand">{isComplete ? '♥' : `? ${fileNames[customer.kind]}`}</span></Customer><Clerk /><div className="clerk-label">TON VENDEUR</div></div>
      <div className="shop-counter-sign">AMAZON S3 <span>OBJETS · BUCKETS · CLÉS</span></div>
      {fastServe && <span className="counter-heart" aria-label="Service rapide">♥</span>}
    </div>
      </LayoutGroup>
    {mode === 'manual' && selected && <div className="manual-move" aria-live="polite"><span>BOÎTE SÉLECTIONNÉE : {fileNames[selected]}</span><div>{(['archive', 'rare', 'rapide'] as const).map((level) => <button key={level} onClick={() => { moveTo(selected, level); setSelected(null) }}>{levelLabel[level]}</button>)}</div></div>}
    <div className="shop-status"><div className="waiting-copy"><span>ATTENTE</span><b>{String(seconds).padStart(2, '0')} s</b><div className="waiting-track"><span style={{ width: `${Math.min(100, (seconds / targetWait) * 100)}%` }} /></div></div><span className="turn-count">CLIENT {Math.min(turn + 1, 8)} / 8</span><PixelButton disabled={!isComplete && (mode === 'auto' || seconds > 0)} onClick={() => { if (isComplete) { setTurn(0); setInventory(initialInventory); setFastServe(false); setFastKind(null); setMovedKind(null); setSeconds(9); setAutoPlaying(true) } else { serveCustomer() } }}>{isComplete ? 'REJOUER ↻' : mode === 'manual' ? seconds > 0 ? 'ATTENTE...' : 'SERVIR LE CLIENT →' : autoPlaying ? 'LE VENDEUR RANGE...' : 'AUTO EN PAUSE'}</PixelButton></div>
    <div className="game-legend"><span>LA BOUTIQUE = S3</span><i /> <span>RAPIDE = STANDARD</span><i /> <span>RARE = STANDARD-IA</span><i /> <span>ARCHIVE = GLACIER</span></div>
    <div className="game-tip"><b>ASTUCE DE JEU</b><span>Glisse une boîte vers une autre étagère ou sélectionne-la puis choisis sa destination. Les demandes répétées rapprochent automatiquement l’objet du comptoir.</span></div>
    <div className="shelf-accessible" aria-live="polite">Prochaine demande : {fileNames[customer.kind]} · Étagère {levelLabel[item.level]} · environ {waitTime[item.level]} secondes.</div>
  </div>
}
