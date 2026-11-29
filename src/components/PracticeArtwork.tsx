import { motion } from 'framer-motion'

export function PracticeArtwork({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <svg className="practice-artwork" viewBox="0 0 420 260" aria-hidden="true" focusable="false">
      <path d="M62 232h296v8H62zM86 242h248v4H86z" fill="#0d1421" />
      <path d="M122 24h189l27 25v133l-23 50H111l-23-34V54z" fill="#0e1725" />
      <path d="M109 20h188l28 25v128l-22 55H97l-22-34V50z" fill="#28364c" stroke="currentColor" strokeWidth="3" />
      <path d="M109 20h188l28 25H84z" fill="currentColor" />
      <path d="M103 52h194v105H103z" fill="#111a29" stroke="#607490" strokeWidth="3" />
      <path d="M112 61h176v87H112z" fill="#1b283b" />
      <path d="M112 75h176m-176 18h176m-176 18h176m-176 18h176" stroke="#293951" strokeWidth="2" />
      <path d="M171 105h8V95h11V85h16v10h12v10h9v15h-56z" fill="currentColor" />
      <path d="M190 85h16v4h-12v6h-4z" fill="#ffd18b" />
      <path d="M126 73h18m-18 7h10m130 54h12m-24 0h6" stroke="#627894" strokeWidth="2" />
      <path d="M88 169h223l-19 35H108z" fill="#42536d" stroke="currentColor" strokeWidth="2" />
      <path d="M98 207h195v12H98z" fill="#1b2739" />
      <path d="M172 216h56m-49 5h42" stroke="#61728d" strokeWidth="2" />
      <path d="M138 182h34v9h-34z" fill="#121c2c" />
      <path d="M153 183v-24" stroke="#162235" strokeWidth="6" />
      <path d="M145 150h16v14h-16zM234 178h18v10h-18zm33 0h18v10h-18z" fill="currentColor" />
      <path d="M145 150h16v3h-16zM234 178h18v2h-18zm33 0h18v2h-18z" fill="#ffd18b" />
      <path d="M42 84h7v7h-7zm12 61h4v4h-4zm302-81h5v5h-5zm15 76h6v6h-6z" fill="currentColor" opacity=".5" />
      <motion.path
        d="M113 62h174v5H113z"
        fill="#ffb84d"
        initial={reduceMotion ? false : { opacity: 0, y: 0 }}
        whileInView={reduceMotion ? undefined : { opacity: [0, 0.55, 0.45, 0], y: [0, 12, 62, 80] }}
        viewport={{ once: true }}
        transition={{ duration: 1.9, ease: 'linear' }}
        opacity="0"
      />
    </svg>
  )
}
