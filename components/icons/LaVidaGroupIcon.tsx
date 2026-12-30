export default function LaVidaGroupIcon() {
  return (
    <svg
      className="brandmark__svg"
      viewBox="0 0 260 64"
      role="img"
      aria-label="Real Ethio - find your new home"
      style={{ width: "170px", height: "auto" }}
    >
      <title>Real Ethio</title>
      {/* Left pitched house */}
      <polygon points="8,34 19,22 30,34" fill="#d92525" />
      <rect x="10" y="34" width="18" height="22" rx="1.5" fill="#d92525" />
      {/* Center tall tower */}
      <rect x="31" y="8" width="24" height="48" rx="2" fill="#d92525" />
      <rect x="35" y="13" width="6" height="6" fill="#ffffff" />
      <rect x="44" y="13" width="6" height="6" fill="#ffffff" />
      <rect x="35" y="22" width="6" height="6" fill="#ffffff" />
      <rect x="44" y="22" width="6" height="6" fill="#ffffff" />
      <rect x="35" y="31" width="6" height="6" fill="#ffffff" />
      <rect x="44" y="31" width="6" height="6" fill="#ffffff" />
      <rect x="38" y="42" width="10" height="14" fill="#ffffff" />
      {/* Right medium building */}
      <rect x="58" y="24" width="18" height="32" rx="2" fill="#d92525" />
      <rect x="61" y="29" width="5" height="5" fill="#ffffff" />
      <rect x="68" y="29" width="5" height="5" fill="#ffffff" />
      <rect x="61" y="37" width="5" height="5" fill="#ffffff" />
      <rect x="68" y="37" width="5" height="5" fill="#ffffff" />
      <rect x="61" y="45" width="5" height="5" fill="#ffffff" />
      <rect x="68" y="45" width="5" height="5" fill="#ffffff" />
      {/* Tagline & Wordmark */}
      <text x="148" y="24" fontFamily="Mulish, sans-serif" fontSize="11" fontWeight="600" fill="currentColor" opacity="0.85">
        find your new home
      </text>
      <text x="84" y="54" fontFamily="Mulish, sans-serif" fontSize="34" fontWeight="700" letterSpacing="-1" fill="currentColor">
        RealEthio
      </text>
    </svg>
  );
}
