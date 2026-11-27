import { useEffect, useState } from 'react'

export function DialogBox({ text, className = '' }: { text: string; className?: string }) {
  const [shown, setShown] = useState('')
  useEffect(() => {
    setShown('')
    let index = 0
    const timer = window.setInterval(() => {
      index += 1
      setShown(text.slice(0, index))
      if (index >= text.length) window.clearInterval(timer)
    }, 17)
    return () => window.clearInterval(timer)
  }, [text])
  return <div className={`dialog-box ${className}`} role="status" aria-label={text}><span aria-hidden="true"><span className="dialog-star">✦</span>{shown}<span className="type-cursor">▌</span></span></div>
}
