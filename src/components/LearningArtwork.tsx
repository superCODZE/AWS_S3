export function LearningArtwork({ kind }: { kind: 'course' | 'shop' | 'quiz' }) {
  return (
    <svg className="path-artwork" viewBox="0 0 240 124" aria-hidden="true" focusable="false">
      <path d="M49 109h142v4H49z" fill="#0e1725" />
      {kind === 'course' && (
        <>
          <path d="M57 48h49l14 9 14-9h49v53h-47l-16 9-16-9H57z" fill="currentColor" />
          <path d="M63 42h43l14 8 14-8h43v53h-43l-14 8-14-8H63z" fill="#fff0d5" />
          <path d="M120 50v52M75 58h30m-30 9h24m-24 9h31m29-18h30m-24 9h24m-31 9h31" fill="none" stroke="#81664d" strokeWidth="2" />
          <path d="M145 42h9v14l-4.5-4-4.5 4z" fill="currentColor" />
          <path className="path-page-scan" d="M74 57h31v3H74zM135 57h31v3h-31z" fill="currentColor" />
          <g className="path-art-float" fill="currentColor">
            <path d="M101 21h6v-6h8V9h10v6h8v6h6v8h-38z" />
            <path d="M115 12h10v3h-10z" fill="#fff0d5" />
          </g>
          <path d="M79 18h4v4h-4zM158 24h4v4h-4zM169 13h3v3h-3z" fill="currentColor" opacity=".48" />
        </>
      )}
      {kind === 'shop' && (
        <>
          <path d="M47 37h146v70H47z" fill="var(--night)" stroke="currentColor" strokeWidth="3" />
          <path d="M45 66h150v5H45zm0 34h150v6H45z" fill="currentColor" />
          <path d="M58 48h30v18H58zm42 34h40v18h-40zm53-34h29v18h-29z" fill="currentColor" fillOpacity=".22" stroke="currentColor" strokeWidth="1.5" />
          <path d="M69 48h7v8h-7zm48 34h6v9h-6zm47-34h7v8h-7zM62 61h7v2h-7zm43 32h9v2h-9zm52-32h7v2h-7z" fill="currentColor" />
          <path d="M120 5v34m-6-7 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" opacity=".48" />
          <g className="path-art-crate">
            <path d="M102 16h36v20h-36z" fill="currentColor" stroke="#ffd38b" strokeWidth="2" />
            <path d="M117 16h6v10h-6zM107 29h8v3h-8z" fill="#192333" />
          </g>
        </>
      )}
      {kind === 'quiz' && (
        <>
          <path d="M61 19h118v77h-48v10h14v6H95v-6h14V96H61z" fill="var(--night)" stroke="currentColor" strokeWidth="2.5" />
          <path d="M69 27h102v58H69z" fill="#253247" />
          <path d="M79 38h29v3H79zm0 9h37v3H79zm0 9h21v3H79z" fill="#aab7ca" />
          <path d="M79 67h82v10H79z" fill="#111a29" />
          <path className="path-art-fill" d="M79 67h82v10H79z" fill="currentColor" />
          <path d="M99 67v10m20-10v10m20-10v10" stroke="#253247" strokeWidth="2" />
          <path d="M129 34h28v26h-28z" fill="currentColor" opacity=".17" />
          <path className="path-art-check" d="m135 46 6 6 11-12" fill="none" stroke="currentColor" strokeWidth="3.5" />
          <path d="M159 89h6v3h-6zM114 107h12v2h-12z" fill="currentColor" />
        </>
      )}
    </svg>
  )
}
