import { useState } from 'react'
import type { DragEvent } from 'react'
import { PixelButton } from '../components/PixelButton'

export function BucketBuilder() {
  const [fileName, setFileName] = useState('')
  const [key, setKey] = useState('photos/2026/vacances.jpg')
  const [bucket, setBucket] = useState('ma-boutique-s3')
  const [uploaded, setUploaded] = useState(false)
  const safeKey = key.trim().replace(/^\/+/, '')
  const file = fileName || safeKey.split('/').pop() || 'vacances.jpg'
  const url = `https://${bucket || 'mon-bucket'}.s3.amazonaws.com/${safeKey || 'ma-cle'}`
  const acceptFile = (file: File | undefined) => {
    if (!file) return
    setFileName(file.name)
    setUploaded(false)
  }
  const onFileDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    acceptFile(event.dataTransfer.files[0])
  }
  return <section className="game-surface bucket-game">
    <div className="bucket-controls"><label>Nom du bucket<input value={bucket} onChange={(event) => setBucket(event.target.value)} aria-label="Nom du bucket" /></label><label>Clé de l’objet<input value={key} onChange={(event) => setKey(event.target.value)} aria-label="Clé de l’objet" /></label><label className="file-picker">Choisir un fichier<input type="file" onChange={(event) => acceptFile(event.target.files?.[0])} /></label><PixelButton onClick={() => setUploaded(true)}>DÉPOSER DANS LE BUCKET ↗</PixelButton></div>
    <div className={`drop-zone${uploaded ? ' uploaded' : ''}`} onDragOver={(event) => event.preventDefault()} onDrop={onFileDrop} role="region" aria-label="Zone pour déposer un fichier"><span className="drop-icon">{uploaded ? '✓' : '⬆'}</span><b>{uploaded ? 'OBJET AJOUTÉ À LA SIMULATION' : 'DÉPOSE TON FICHIER ICI'}</b><p>{file} <span>→</span> {bucket || 'mon-bucket'}</p><small>Glisse un fichier ou choisis-le ci-dessus. Simulation locale — rien n’est envoyé.</small></div>
    <div className="bucket-object-panel"><div className="object-panel-title"><span>APERÇU DE L’OBJET S3</span><span className="status-pill">● {uploaded ? 'CRÉÉ' : 'PRÊT'}</span></div><dl><div><dt>BUCKET</dt><dd>{bucket || '—'}</dd></div><div><dt>CLÉ</dt><dd className="object-key">{safeKey || '—'}<small>Un nom complet, pas un chemin de dossiers</small></dd></div><div><dt>OBJET</dt><dd>📄 {file}<small>Fichier + métadonnées</small></dd></div><div><dt>MÉTADONNÉES</dt><dd>Content-Type : {file.endsWith('.jpg') || file.endsWith('.png') ? 'image/jpeg' : 'application/octet-stream'}<small>Taille : simulée · Propriétaire : toi</small></dd></div><div><dt>URL HTTP SIMULÉE</dt><dd className="object-url">{url}</dd></div></dl></div>
    <div className="key-explainer"><span className="prefix-token">photos/</span><div><b>Ce n’est pas un dossier !</b><p>Dans S3, les séparateurs dans une clé sont simplement des caractères. Le bucket contient un objet dont le nom complet est <code>{safeKey || 'ma-cle'}</code>.</p></div></div>
  </section>
}
