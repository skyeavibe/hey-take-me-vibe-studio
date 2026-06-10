export default function CoconutBottle() {
  return (
    <div className="bottle-wrapper">
      <div className="bottle-shadow" />
      <svg className="coconut-bottle" viewBox="0 0 120 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bottleGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
            <stop offset="30%" stopColor="rgba(255,255,255,0.05)" />
            <stop offset="70%" stopColor="rgba(255,255,255,0.02)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.25)" />
          </linearGradient>
          <linearGradient id="liquidGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8f5e9" />
            <stop offset="100%" stopColor="#a5d6a7" />
          </linearGradient>
          <linearGradient id="labelGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2e7d32" />
            <stop offset="100%" stopColor="#1b5e20" />
          </linearGradient>
          <filter id="bottleShadow">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="rgba(0,0,0,0.15)" />
          </filter>
        </defs>

        <g filter="url(#bottleShadow)">
          <rect x="25" y="20" width="70" height="18" rx="4" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <rect x="30" y="38" width="60" height="8" rx="2" fill="rgba(255,255,255,0.15)" />

          <path d="M35 46 L32 60 L88 60 L85 46 Z" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />

          <path d="M30 60 L25 230 Q25 240 35 240 L85 240 Q95 240 95 230 L90 60 Z"
                fill="url(#bottleGrad)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />

          <path d="M30 100 L90 100 L90 230 Q90 235 85 235 L35 235 Q30 235 30 230 Z"
                fill="url(#liquidGrad)" opacity="0.6" />

          <rect x="30" y="130" width="60" height="45" rx="3" fill="url(#labelGrad)" opacity="0.8" />
          <text x="60" y="150" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold" fontFamily="sans-serif">COCO</text>
          <text x="60" y="162" textAnchor="middle" fill="#c8e6c9" fontSize="6" fontFamily="sans-serif">PURE</text>
          <text x="60" y="173" textAnchor="middle" fill="#a5d6a7" fontSize="4" fontFamily="sans-serif">COCONUT WATER</text>

          <rect x="40" y="195" width="40" height="30" rx="10" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
          <text x="60" y="213" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="10" fontFamily="sans-serif">🥥</text>
        </g>
      </svg>
    </div>
  );
}
