import { useState, useEffect } from 'react';

const CITIES = [
  { name: 'Hyderabad',  x: 52, y: 62, businesses: '2.1L+', growth: '+34%' },
  { name: 'Mumbai',     x: 32, y: 55, businesses: '3.8L+', growth: '+28%' },
  { name: 'Delhi',      x: 50, y: 23, businesses: '4.2L+', growth: '+31%' },
  { name: 'Pune',       x: 35, y: 58, businesses: '1.4L+', growth: '+41%' },
  { name: 'Ahmedabad',  x: 28, y: 42, businesses: '1.9L+', growth: '+38%' },
  { name: 'Bengaluru',  x: 48, y: 74, businesses: '2.7L+', growth: '+45%' },
  { name: 'Chennai',    x: 55, y: 75, businesses: '1.6L+', growth: '+29%' },
  { name: 'Kolkata',    x: 75, y: 42, businesses: '1.2L+', growth: '+22%' },
];

export default function IndiaHeatmap() {
  const [activeCity, setActiveCity] = useState(null);
  const [pulseCity, setPulseCity] = useState(0);
  const [lineActive, setLineActive] = useState([]);

  useEffect(() => {
    const id = setInterval(() => {
      setPulseCity(i => (i + 1) % CITIES.length);
    }, 1400);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const generateLines = () => {
      const a = Math.floor(Math.random() * CITIES.length);
      let b = Math.floor(Math.random() * CITIES.length);
      while (b === a) b = Math.floor(Math.random() * CITIES.length);
      setLineActive([a, b]);
      setTimeout(() => setLineActive([]), 2200);
    };
    const id = setInterval(generateLines, 2800);
    return () => clearInterval(id);
  }, []);

  const getLineCoords = (idxA, idxB) => {
    const a = CITIES[idxA];
    const b = CITIES[idxB];
    return { x1: a.x, y1: a.y, x2: b.x, y2: b.y };
  };

  return (
    <section className="heatmap-section" id="india-map">
      <div className="container">
        <div className="heatmap-inner">
          <div className="heatmap-left">
            <div className="section-tag">🇮🇳 India Adoption</div>
            <h2 className="section-title">
              Spreading Across <span>Every City</span>
            </h2>
            <p className="section-sub">
              From metro powerhouses to emerging Tier-2 cities — PraNaga is the billing software of choice for Indian SMEs everywhere.
            </p>

            <div className="city-list">
              {CITIES.map((c, i) => (
                <div
                  key={i}
                  className={`city-row${activeCity === i ? ' city-active' : ''}`}
                  onMouseEnter={() => setActiveCity(i)}
                  onMouseLeave={() => setActiveCity(null)}
                >
                  <span className={`city-pulse-dot${pulseCity === i ? ' city-pulse-dot-active' : ''}`} />
                  <span className="city-name">{c.name}</span>
                  <span className="city-biz">{c.businesses}</span>
                  <span className="city-growth">{c.growth}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="heatmap-right">
            <div className="india-map-wrap">
              {/* India SVG silhouette */}
              <svg viewBox="0 0 100 110" className="india-svg" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#1a56db" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#1a56db" stopOpacity="0" />
                  </radialGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* India outline — simplified path */}
                <path
                  d="M 37 5 L 45 3 L 55 5 L 62 10 L 68 8 L 72 14 L 78 16 L 82 22 L 80 28 L 76 30 L 80 36 L 82 42 L 78 46 L 74 44 L 70 50 L 68 56 L 72 60 L 70 66 L 66 70 L 60 76 L 56 82 L 52 88 L 50 96 L 48 88 L 44 82 L 40 76 L 36 70 L 34 64 L 30 60 L 26 56 L 22 50 L 20 44 L 18 38 L 16 32 L 20 26 L 24 22 L 22 16 L 28 12 L 34 8 Z"
                  fill="url(#mapGlow)"
                  stroke="#1a56db"
                  strokeWidth="0.8"
                  strokeOpacity="0.3"
                />

                {/* Connection lines */}
                {lineActive.length === 2 && (() => {
                  const { x1, y1, x2, y2 } = getLineCoords(lineActive[0], lineActive[1]);
                  return (
                    <line
                      x1={x1} y1={y1} x2={x2} y2={y2}
                      stroke="#1a56db"
                      strokeWidth="0.5"
                      strokeOpacity="0.5"
                      strokeDasharray="2 1"
                      className="map-connection-line"
                    />
                  );
                })()}

                {/* City nodes */}
                {CITIES.map((c, i) => (
                  <g key={i} transform={`translate(${c.x}, ${c.y})`}
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => setActiveCity(i)}
                    onMouseLeave={() => setActiveCity(null)}
                  >
                    {/* Outer pulse ring */}
                    {(pulseCity === i || activeCity === i) && (
                      <circle
                        r="5"
                        fill="none"
                        stroke="#1a56db"
                        strokeWidth="0.7"
                        strokeOpacity="0.5"
                        className="city-ring-anim"
                      />
                    )}
                    {/* Inner dot */}
                    <circle
                      r={activeCity === i ? 3.2 : 2}
                      fill={activeCity === i ? '#1a56db' : '#2970f5'}
                      opacity={activeCity === i ? 1 : 0.8}
                      filter="url(#glow)"
                      style={{ transition: 'r 0.2s, opacity 0.2s' }}
                    />
                    {/* Label */}
                    <text
                      x="0" y="-4"
                      textAnchor="middle"
                      fill="#1a56db"
                      fontSize="3.2"
                      fontFamily="Poppins, sans-serif"
                      fontWeight="600"
                      opacity={activeCity === i ? 1 : 0.7}
                    >
                      {c.name}
                    </text>
                  </g>
                ))}
              </svg>

              {/* City tooltip */}
              {activeCity !== null && (
                <div className="city-tooltip">
                  <strong>{CITIES[activeCity].name}</strong>
                  <span>{CITIES[activeCity].businesses} businesses</span>
                  <span className="tooltip-growth">{CITIES[activeCity].growth} this year</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .heatmap-section {
          padding: 56px 0 60px;
          background: var(--gray-50);
          overflow: hidden;
        }
        .heatmap-inner {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(32px, 5vw, 80px);
          align-items: center;
        }
        @media (max-width: 800px) {
          .heatmap-inner { grid-template-columns: 1fr; }
        }
        .heatmap-left {
          display: flex; flex-direction: column; gap: 16px;
        }
        .city-list {
          display: flex; flex-direction: column; gap: 6px;
          margin-top: 8px;
        }
        .city-row {
          display: flex; align-items: center; gap: 12px;
          padding: 10px 14px;
          border-radius: 10px;
          border: 1px solid transparent;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: 'Poppins', sans-serif;
        }
        .city-row:hover, .city-active {
          background: white;
          border-color: var(--blue-200);
          box-shadow: 0 4px 16px rgba(26,86,219,0.08);
        }
        .city-pulse-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: var(--blue-300);
          flex-shrink: 0;
          transition: all 0.3s;
        }
        .city-pulse-dot-active {
          background: var(--blue-500);
          box-shadow: 0 0 0 4px rgba(26,86,219,0.2);
          animation: city-blink 0.6s ease;
        }
        @keyframes city-blink {
          0%   { box-shadow: 0 0 0 0 rgba(26,86,219,0.5); }
          100% { box-shadow: 0 0 0 8px rgba(26,86,219,0); }
        }
        .city-name {
          font-size: 0.88rem; font-weight: 600; color: var(--gray-800);
          flex: 1;
        }
        .city-biz {
          font-size: 0.8rem; font-weight: 700; color: var(--blue-500);
        }
        .city-growth {
          font-size: 0.75rem; font-weight: 700; color: var(--accent-green);
          background: #ecfdf5; border-radius: 99px; padding: 2px 8px;
        }

        /* Map */
        .heatmap-right {
          display: flex; align-items: center; justify-content: center;
        }
        .india-map-wrap {
          position: relative;
          width: clamp(240px, 40vw, 360px);
        }
        .india-svg {
          width: 100%;
          height: auto;
          filter: drop-shadow(0 8px 32px rgba(26,86,219,0.15));
        }
        .city-ring-anim {
          animation: ring-expand 1.2s ease-out infinite;
        }
        @keyframes ring-expand {
          0%   { r: 2; opacity: 0.8; }
          100% { r: 7; opacity: 0; }
        }
        .map-connection-line {
          animation: line-draw 0.6s ease-in;
        }
        @keyframes line-draw {
          from { opacity: 0; }
          to   { opacity: 0.5; }
        }
        .city-tooltip {
          position: absolute;
          top: 10px; right: -10px;
          background: white;
          border: 1px solid var(--blue-200);
          border-radius: 10px;
          padding: 10px 14px;
          display: flex; flex-direction: column; gap: 3px;
          box-shadow: 0 8px 24px rgba(26,86,219,0.15);
          animation: fadeInUp 0.2s ease;
          pointer-events: none;
          z-index: 10;
          min-width: 130px;
        }
        .city-tooltip strong {
          font-family: 'Poppins', sans-serif;
          font-size: 0.82rem; font-weight: 700; color: var(--gray-900);
        }
        .city-tooltip span {
          font-family: 'Poppins', sans-serif;
          font-size: 0.75rem; color: var(--gray-500);
        }
        .tooltip-growth {
          color: var(--accent-green) !important;
          font-weight: 700 !important;
        }
      `}</style>
    </section>
  );
}
