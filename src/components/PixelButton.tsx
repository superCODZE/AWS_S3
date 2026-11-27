import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'plain'
}

export function PixelButton({ children, variant = 'primary', className = '', ...props }: Props) {
  return <button className={`pixel-button ${variant} ${className}`} {...props}>{children}</button>
}
