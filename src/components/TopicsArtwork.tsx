import { motion } from 'framer-motion'

export function TopicsArtwork({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <svg className="topics-artwork" viewBox="0 0 420 220" aria-hidden="true" focusable="false">
      <path d="M161 54h10V43h12V30h16V18h24v12h17v13h12v11h10v18H161z" fill="currentColor" opacity=".18" />
      <path d="M155 49h10V38h13V25h16V13h24v12h17v13h12v11h10v18H155z" fill="currentColor" />
      <path d="M178 25h16V13h24v7h-17v12h-23z" fill="#ffd18b" />

      <path d="M206 74v42m-42 43H94v22H68m180-22h70v22h26" fill="none" stroke="currentColor" strokeDasharray="4 6" strokeWidth="2" opacity=".45" />
      <path d="M39 106h4v4h-4zm43-38h3v3h-3zm278 22h4v4h-4zm21 71h3v3h-3zm-248 39h3v3h-3z" fill="currentColor" opacity=".42" />

      <path d="M151 129h110l-9 68-8 9h-76l-8-9z" fill="#0e1725" />
      <path d="M146 121h120l-10 71-9 9h-82l-9-9z" fill="#253247" stroke="currentColor" strokeWidth="3" />
      <path d="M141 113h130v15H141z" fill="currentColor" />
      <path d="M151 116h110v4H151z" fill="#ffd18b" />
      <path d="M179 149h54v31h-54z" fill="#161e2d" stroke="#667791" strokeWidth="2" />
      <path d="M194 156h24v3h-24zm0 8h16v3h-16z" fill="currentColor" />

      <path d="M21 156l24-9 24 9v21l-8 13-16 12-16-12-8-13z" fill="#253247" stroke="currentColor" strokeWidth="2" />
      <path d="m34 174 8 8 15-16" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M344 157h48v41h-48z" fill="#253247" stroke="currentColor" strokeWidth="2" />
      <path d="M340 152h56v10h-56zm19 20h18v4h-18z" fill="currentColor" />
      <path d="M351 187h7m5 0h7m5 0h7" stroke="#667791" strokeWidth="2" />

      {!reduceMotion && (
        <motion.g
          initial="waiting"
          whileInView="active"
          viewport={{ once: true, amount: 0.6 }}
        >
          <motion.rect
            x="202" y="75" width="8" height="8" fill="#ffd18b"
            variants={{ waiting: { opacity: 0, y: 0 }, active: { opacity: [0, 1, 1, 0], y: [0, 4, 26, 38] } }}
            transition={{ duration: 1, times: [0, 0.16, 0.8, 1], ease: 'linear' }}
          />
          <motion.rect
            x="251" y="155" width="8" height="8" fill="currentColor"
            variants={{ waiting: { opacity: 0, x: 0, y: 0 }, active: { opacity: [0, 1, 1, 1, 0], x: [0, 10, 63, 63, 88], y: [0, 0, 0, 22, 22] } }}
            transition={{ delay: 1.12, duration: 1.55, times: [0, 0.12, 0.62, 0.8, 1], ease: 'linear' }}
          />
        </motion.g>
      )}
    </svg>
  )
}
