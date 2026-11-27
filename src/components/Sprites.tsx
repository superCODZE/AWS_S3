import type { DragEvent, ReactNode } from 'react'
import { motion } from 'framer-motion'

export type BoxKind = 'photo' | 'document' | 'video' | 'music' | 'folder'

const icons: Record<BoxKind, string> = { photo: '▧', document: '▤', video: '▶', music: '♫', folder: '▰' }
const titles: Record<BoxKind, string> = { photo: 'PHOTOS', document: 'DOCS', video: 'VIDÉOS', music: 'MUSIQUE', folder: 'DOSSIERS' }

export function Box({ kind, count, onClick, draggable = false, onDragStart, selected = false }: {
  kind: BoxKind; count: number; onClick?: () => void; draggable?: boolean
  onDragStart?: (event: DragEvent<HTMLButtonElement>) => void; selected?: boolean
}) {
  return (
    <motion.div className="box-motion-frame" layout layoutId={`s3-box-${kind}`} transition={{ layout: { duration: 0.8, ease: 'easeInOut' } }}>
      <button className={`pixel-box box-${kind}${selected ? ' selected' : ''}`} onClick={onClick} draggable={draggable} onDragStart={onDragStart} aria-label={`${titles[kind]}, ${count} accès`} type="button">
        <span className="box-icon" aria-hidden="true">{icons[kind]}</span><span className="box-name">{titles[kind]}</span><span className="box-count">x{count}</span>
      </button>
    </motion.div>
  )
}

export function Shelf({ label, distance, children, onDrop, className = '' }: { label: string; distance: string; children: ReactNode; onDrop?: (event: DragEvent<HTMLDivElement>) => void; className?: string }) {
  return <div className={`shelf-row ${className}`} onDragOver={(event) => event.preventDefault()} onDrop={onDrop} role="group" aria-label={`Étagère ${label}, ${distance}`}><div className="shelf-label"><b>{label}</b><small>{distance}</small></div><div className="shelf-surface">{children}</div></div>
}

export function Customer({ color = 'blue', children }: { color?: string; children?: ReactNode }) {
  return <div className={`customer customer-${color}`} role="img" aria-label="Client pixel art"><span className="customer-hair" /><span className="customer-face" /><span className="customer-body" />{children}</div>
}

export function Clerk() {
  return <div className="clerk" role="img" aria-label="Vendeur avec une casquette orange"><span className="clerk-hat" /><span className="clerk-head" /><span className="clerk-shirt" /><span className="clerk-apron" /></div>
}
