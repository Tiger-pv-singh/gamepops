export function GamePopLogo({ size = 44 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="47" fill="#FFFFFF" stroke="#F4A3C0" strokeWidth="3.5" />
      <circle cx="50" cy="50" r="42" fill="#FFF7FA" stroke="#F9C8D9" strokeWidth="1" />
      {/* Tiny heart at top */}
      <path
        d="M50 22.5C48.5 19.8 44.5 19.8 44.5 23C44.5 25.5 50 28.5 50 28.5C50 28.5 55.5 25.5 55.5 23C55.5 19.8 51.5 19.8 50 22.5Z"
        stroke="#E84C88"
        strokeWidth="1.6"
        fill="#FFD6E5"
      />
      {/* Script wordmark */}
      <text
        x="50"
        y="46"
        textAnchor="middle"
        fill="#E84C88"
        fontFamily="'Caveat', cursive"
        fontWeight="700"
        fontSize="24"
      >
        game
      </text>
      <text
        x="50"
        y="65"
        textAnchor="middle"
        fill="#E84C88"
        fontFamily="'Caveat', cursive"
        fontWeight="700"
        fontSize="25"
      >
        pop
      </text>
      {/* Sparkle */}
      <path d="M77 56L78.5 59.5L82 61L78.5 62.5L77 66L75.5 62.5L72 61L75.5 59.5L77 56Z" fill="#F4A3C0" />
      {/* Mini pink controller at bottom */}
      <rect x="37" y="71" width="26" height="13" rx="6.5" fill="#F9C8D9" stroke="#E84C88" strokeWidth="1.4" />
      <path d="M43 77.5H47M45 75.5V79.5" stroke="#E84C88" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="55.5" cy="76.5" r="1.2" fill="#E84C88" />
      <circle cx="58" cy="78.8" r="1.2" fill="#E84C88" />
    </svg>
  );
}
