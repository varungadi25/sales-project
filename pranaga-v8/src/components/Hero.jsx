import { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowRight, Play, Shield, TrendingUp, CheckCircle, Store, ShoppingBag, Pill, UtensilsCrossed, Shirt } from 'lucide-react';

const STATS = [
  { value: '1 Cr+',   label: 'Businesses Onboarded' },
  { value: '4.8★',    label: 'App Store Rating' },
  { value: '₹499',    label: 'Starting / Year' },
  { value: '100%',    label: 'GST Compliant' },
];

const STATUS_COLOR = { Paid: '#10b981', Pending: '#f59e0b', Overdue: '#ef4444' };

// ── TIME-BASED SIMULATION ENGINE ──────────────────────────────────────────────
// Returns a 0–1 progress factor for current time within business hours

function getTimeProgress() {
  const now = new Date();
  const h = now.getHours();
  const m = now.getMinutes();
  const totalMins = h * 60 + m;

  // Business: 9:00 AM (540) → 11:00 PM (1380)
  const open  = 9 * 60;   // 540
  const close = 23 * 60;  // 1380
  const span  = close - open; // 840 mins

  if (totalMins < open)  return 0;
  if (totalMins > close) return 1;
  return (totalMins - open) / span;
}

// Per-session multiplier: breakfast weak, lunch strong, dinner strongest
function getSessionMultiplier() {
  const h = new Date().getHours();
  if (h < 9)  return 0;
  if (h < 12) return 0.08 + (h - 9) * 0.04;          // 0.08–0.20
  if (h < 15) return 0.45 + (h - 12) * 0.10;         // 0.45–0.75  (lunch rush)
  if (h < 18) return 0.60 + (h - 15) * 0.05;         // 0.60–0.75  (afternoon)
  if (h < 22) return 0.80 + (h - 18) * 0.05;         // 0.80–1.00  (dinner rush)
  return 0.95;                                         // closing
}

// Format Indian number with commas
function fmtINR(n) {
  return '₹' + Math.round(n).toLocaleString('en-IN');
}

// Compute live metrics for a category given its day-end targets
function computeMetrics(cat) {
  const prog = getTimeProgress();
  const mult = getSessionMultiplier();

  // Each category has day-end realistic targets
  // We scale by current time progress, with realistic fluctuation
  const seed   = Math.sin(Date.now() / 180000) * 0.03; // slow drift

  const sales  = Math.round(cat.targetSales  * prog * (1 + seed));
  const cost   = Math.round(cat.targetCost   * prog * (1 + seed * 0.8));
  const pend   = Math.round(cat.targetPend   * mult);
  const profit = Math.max(0, sales - cost - Math.round(sales * 0.05)); // 5% operating

  return [
    { label: cat.metric1Label, val: fmtINR(sales),  color: '#1a56db', icon: '📈' },
    { label: cat.metric2Label, val: fmtINR(cost),   color: '#6b7280', icon: '📦' },
    { label: 'Pending',        val: fmtINR(pend),   color: '#f59e0b', icon: '📋' },
    { label: 'Net Profit',     val: fmtINR(profit), color: '#10b981', icon: '⭐' },
  ];
}

// Category definitions with realistic day-end targets
const CATEGORY_DEFS = [
  {
    key: 'retail',
    label: 'Retail',
    emoji: '🛍',
    name: 'RETAIL',
    color: '#7c3aed',
    colorLight: 'rgba(124,58,237,0.12)',
    colorShadow: 'rgba(124,58,237,0.35)',
    tagline: 'Every sale counted,\nevery rupee tracked.',
    metric1Label: 'Sales Today',
    metric2Label: 'Expenses',
    targetSales: 52000,
    targetCost:  8500,
    targetPend:  14000,
    invoices: [
      { id: '#INV-0041', name: 'Sharma Traders',   amount: '₹14,750', status: 'Paid' },
      { id: '#INV-0040', name: 'Patel & Sons',      amount: '₹8,200',  status: 'Pending' },
      { id: '#INV-0039', name: 'Mehta Enterprises', amount: '₹22,400', status: 'Paid' },
      { id: '#INV-0038', name: 'Gupta Electronics', amount: '₹5,600',  status: 'Overdue' },
    ],
    statusIndicators: [
      { label: 'Paid', count: 2, color: '#10b981' },
      { label: 'Pending', count: 1, color: '#f59e0b' },
      { label: 'Overdue', count: 1, color: '#ef4444' },
    ],
  },
  {
    key: 'supermarket',
    label: 'Supermarket',
    emoji: '🛒',
    name: 'SUPERMARKET',
    color: '#0891b2',
    colorLight: 'rgba(8,145,178,0.12)',
    colorShadow: 'rgba(8,145,178,0.35)',
    tagline: 'Fresh stock, fresh bills,\nzero confusion.',
    metric1Label: 'Sales Today',
    metric2Label: 'Purchase',
    targetSales: 128000,
    targetCost:  78000,
    targetPend:  22000,
    invoices: [
      { id: '#SM-0112', name: 'Fresh Mart Hyderabad', amount: '₹18,400', status: 'Paid' },
      { id: '#SM-0111', name: 'Daily Essentials',     amount: '₹24,200', status: 'Paid' },
      { id: '#SM-0110', name: 'Organic Valley',       amount: '₹12,600', status: 'Pending' },
      { id: '#SM-0109', name: 'Kirana Wholesale',     amount: '₹34,800', status: 'Paid' },
    ],
    statusIndicators: [
      { label: 'Paid', count: 3, color: '#10b981' },
      { label: 'Pending', count: 1, color: '#f59e0b' },
      { label: 'Overdue', count: 0, color: '#ef4444' },
    ],
  },
  {
    key: 'pharmacy',
    label: 'Pharmacy',
    emoji: '💊',
    name: 'PHARMACY',
    color: '#059669',
    colorLight: 'rgba(5,150,105,0.12)',
    colorShadow: 'rgba(5,150,105,0.35)',
    tagline: 'Prescriptions managed,\nprofits maximised.',
    metric1Label: 'Sales Today',
    metric2Label: 'Purchase',
    targetSales: 68000,
    targetCost:  34000,
    targetPend:  9800,
    invoices: [
      { id: '#RX-0091', name: 'Apollo Hospitals',  amount: '₹28,500', status: 'Paid' },
      { id: '#RX-0090', name: 'City Clinic',        amount: '₹6,400',  status: 'Pending' },
      { id: '#RX-0089', name: 'Walk-in Customer',   amount: '₹1,250',  status: 'Paid' },
      { id: '#RX-0088', name: 'MedPlus Wholesale',  amount: '₹14,800', status: 'Paid' },
    ],
    statusIndicators: [
      { label: 'Paid', count: 3, color: '#10b981' },
      { label: 'Pending', count: 1, color: '#f59e0b' },
      { label: 'Overdue', count: 0, color: '#ef4444' },
    ],
  },
  {
    key: 'restaurant',
    label: 'Restaurant',
    emoji: '🍽',
    name: 'RESTAURANT',
    color: '#dc2626',
    colorLight: 'rgba(220,38,38,0.12)',
    colorShadow: 'rgba(220,38,38,0.35)',
    tagline: 'From table to profit —\nall in one tap.',
    metric1Label: 'Orders Today',
    metric2Label: 'Food Cost',
    targetSales: 58000,
    targetCost:  16000,
    targetPend:  6200,
    invoices: [
      { id: '#TBL-0024', name: 'Table 4 – Dine',  amount: '₹1,840',  status: 'Paid' },
      { id: '#TBL-0023', name: 'Zomato Order',     amount: '₹2,650',  status: 'Paid' },
      { id: '#TBL-0022', name: 'Swiggy Batch',     amount: '₹5,300',  status: 'Pending' },
      { id: '#TBL-0021', name: 'Corporate Lunch',  amount: '₹12,000', status: 'Paid' },
    ],
    statusIndicators: [
      { label: 'Paid', count: 3, color: '#10b981' },
      { label: 'Pending', count: 1, color: '#f59e0b' },
      { label: 'Overdue', count: 0, color: '#ef4444' },
    ],
  },
  {
    key: 'clothing',
    label: 'Clothing',
    emoji: '👕',
    name: 'CLOTHING',
    color: '#d97706',
    colorLight: 'rgba(217,119,6,0.12)',
    colorShadow: 'rgba(217,119,6,0.35)',
    tagline: 'Style your sales,\ntrack every SKU.',
    metric1Label: 'Sales Today',
    metric2Label: 'Purchase',
    targetSales: 44000,
    targetCost:  19000,
    targetPend:  5400,
    invoices: [
      { id: '#CLT-0088', name: 'Trendy Casuals',   amount: '₹12,400', status: 'Paid' },
      { id: '#CLT-0087', name: 'Ethnic Collection', amount: '₹18,200', status: 'Paid' },
      { id: '#CLT-0086', name: 'Bulk Kurti Order',  amount: '₹4,600',  status: 'Pending' },
      { id: '#CLT-0085', name: 'School Uniforms',   amount: '₹8,800',  status: 'Paid' },
    ],
    statusIndicators: [
      { label: 'Paid', count: 3, color: '#10b981' },
      { label: 'Pending', count: 1, color: '#f59e0b' },
      { label: 'Overdue', count: 0, color: '#ef4444' },
    ],
  },
];

// Build CATEGORIES with live metrics injected at runtime
const CATEGORIES = CATEGORY_DEFS.map(cat => ({
  ...cat,
  metrics: computeMetrics(cat),
  invoices: cat.invoices,
}));

const TRUST_BADGES = [
  { text: 'GST Ready' },
  { text: 'Multi Store Support' },
  { text: 'Inventory Tracking' },
];

function useAnimatedNumber(target, duration = 1000) {
  const [display, setDisplay] = useState(target);
  const prevRef = useRef(target);
  const rafRef = useRef(null);

  useEffect(() => {
    const prev = prevRef.current;
    prevRef.current = target;
    if (prev === target) return;

    const extract = (v) => {
      const match = v.match(/^([₹]?)([0-9,]+)([^0-9,]*)$/);
      if (!match) return null;
      return { prefix: match[1], num: parseInt(match[2].replace(/,/g, ''), 10), suffix: match[3] };
    };

    const pParsed = extract(prev);
    const tParsed = extract(target);
    if (!pParsed || !tParsed) { setDisplay(target); return; }

    const startTime = performance.now();
    const from = pParsed.num;
    const to   = tParsed.num;

    const animate = (now) => {
      const t = Math.min((now - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      const current = Math.round(from + (to - from) * ease);
      setDisplay(pParsed.prefix + current.toLocaleString('en-IN') + tParsed.suffix);
      if (t < 1) rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration]);

  return display;
}

function AnimatedMetric({ label, val, color, icon }) {
  const displayed = useAnimatedNumber(val);
  return (
    <div className="dash-metric">
      <div className="dm-top-row">
        <span className="dm-icon">{icon}</span>
        <span className="dm-val" style={{ color }}>{displayed}</span>
      </div>
      <span className="dm-label">{label}</span>
    </div>
  );
}

export default function Hero() {
  const [catIdx, setCatIdx]       = useState(0);
  const [fadeState, setFadeState] = useState('in');
  const [liveInvoices, setLiveInvoices] = useState(CATEGORIES[0].invoices);
  const [liveMetrics,  setLiveMetrics]  = useState(computeMetrics(CATEGORIES[0]));
  const autoRef = useRef(null);

  const switchTo = useCallback((idx, fromAuto = false) => {
    if (idx === catIdx && !fromAuto) return;
    setFadeState('out');
    setTimeout(() => {
      setCatIdx(idx);
      setLiveInvoices(CATEGORIES[idx].invoices);
      setLiveMetrics(computeMetrics(CATEGORIES[idx]));
      setFadeState('in');
    }, 380);
  }, [catIdx]);

  // Auto-cycle tabs every 3 s
  const startAuto = useCallback(() => {
    clearInterval(autoRef.current);
    autoRef.current = setInterval(() => {
      setCatIdx(prev => {
        const next = (prev + 1) % CATEGORIES.length;
        setFadeState('out');
        setTimeout(() => {
          setLiveInvoices(CATEGORIES[next].invoices);
          setLiveMetrics(computeMetrics(CATEGORIES[next]));
          setFadeState('in');
        }, 380);
        return next;
      });
    }, 3200);
  }, []);

  useEffect(() => { startAuto(); return () => clearInterval(autoRef.current); }, [startAuto]);

  const handleCatClick = (idx) => {
    clearInterval(autoRef.current);
    switchTo(idx);
    // Resume auto after 8 s of inactivity
    setTimeout(startAuto, 8000);
  };

  // ── REAL-TIME METRIC REFRESH every 8 seconds ──
  useEffect(() => {
    const id = setInterval(() => {
      setCatIdx(cur => {
        setLiveMetrics(computeMetrics(CATEGORIES[cur]));
        return cur;
      });
    }, 8000);
    return () => clearInterval(id);
  }, []);

  // ── LIVE INVOICE STATUS FLIPS every 9 s ──
  useEffect(() => {
    const id = setInterval(() => {
      setLiveInvoices(prev => {
        const idx = Math.floor(Math.random() * prev.length);
        const next = [...prev];
        const statuses = ['Paid', 'Pending', 'Overdue'];
        const others = statuses.filter(s => s !== next[idx].status);
        // Lean toward Paid (realistic)
        const newStatus = Math.random() < 0.65 ? 'Paid' : others[Math.floor(Math.random() * others.length)];
        next[idx] = { ...next[idx], status: newStatus };
        return next;
      });
    }, 9000);
    return () => clearInterval(id);
  }, []);

  const category = CATEGORIES[catIdx];

  return (
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true">
        <div className="hblob hblob1" />
        <div className="hblob hblob2" />
        <div className="hero-grid" />
      </div>

      <div className="container hero-inner">
        {/* ── LEFT ── */}
        <div className="hero-left">
          <div className="hero-tag">
            <span className="hero-dot" />
            Smart Billing &amp; Inventory Platform
          </div>

          <h1 className="hero-h1">
            Grow Your <span className="hblue">Business</span>{' '}
            With Modern{' '}
            <span className="hunderline">Billing Software</span>
          </h1>

          <p className="hero-desc">
            PraNaga helps stores, restaurants, and startups manage billing,
            inventory, GST invoices, customer records, analytics, and payments
            in one powerful dashboard.
          </p>

          <div className="hero-ctas">
            <a href="#get-started" className="btn-primary hero-main-btn">
              Start Free Trial <ArrowRight size={17} strokeWidth={2.5} />
            </a>
            <button className="hero-watch-demo">
              <span className="play-wrap"><Play size={13} fill="currentColor" /></span>
              Watch Demo
            </button>
          </div>

          <div className="trust-badges-grid">
            {TRUST_BADGES.map((b, i) => (
              <div key={i} className="trust-badge-pill">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                <span>{b.text}</span>
              </div>
            ))}
          </div>

          <div className="hero-stats-row">
            {STATS.map((s, i) => (
              <div key={i} className="hero-stat-item">
                <span className="hstat-val">{s.value}</span>
                <span className="hstat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT DASHBOARD ── */}
        <div className="hero-right">

          {/* Category Pills */}
          <div className="category-pills">
            {CATEGORIES.map((cat, i) => (
              <button
                key={cat.key}
                className={`cat-pill ${i === catIdx ? 'cat-pill-active' : ''}`}
                style={i === catIdx ? {
                  background: cat.color,
                  borderColor: cat.color,
                  boxShadow: `0 4px 18px ${cat.colorShadow}`,
                } : {}}
                onClick={() => handleCatClick(i)}
              >
                <span className="cat-pill-emoji">{cat.emoji}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Dashboard Card */}
          <div className={`dash-card dash-fade-${fadeState}`}>
            <div className="dash-hdr">
              <div className="dash-dots">
                <span style={{background:'#ef4444'}} />
                <span style={{background:'#f59e0b'}} />
                <span style={{background:'#10b981'}} />
              </div>
              <span className="dash-name">PraNaga – {category.name}</span>
              <button className="dash-new" style={{background: category.color}}>+ New Invoice</button>
            </div>

            <div className="overview-header">
              <div className="overview-title-row">
                <span className="overview-title">TODAY'S OVERVIEW</span>
                <div className="live-badge">
                  <span className="live-dot" />
                  <span className="live-text">Live</span>
                </div>
              </div>
            </div>

            <div className="dash-metrics-row">
              {liveMetrics.map((m, i) => (
                <AnimatedMetric key={i} {...m} />
              ))}
            </div>

            <p className="dash-lbl">🧾 Recent Invoices</p>
            <div className="dash-invoices">
              {liveInvoices.map((inv, i) => (
                <div key={i} className={`dash-row dash-row-${i}`}>
                  <span className="inv-id" style={{color: category.color}}>{inv.id}</span>
                  <span className="inv-name">{inv.name}</span>
                  <span className="inv-amt">{inv.amount}</span>
                  <span className="inv-status" style={{color: STATUS_COLOR[inv.status]}}>{inv.status}</span>
                </div>
              ))}
            </div>

            <div className="status-indicators-row">
              {category.statusIndicators.map((si, i) => (
                <div key={i} className="status-indicator-item">
                  <div className="si-dot" style={{background: si.color}} />
                  <span className="si-label" style={{color: si.color}}>{si.label}</span>
                  <span className="si-count">{si.count}</span>
                </div>
              ))}
            </div>

            <div className="dash-activity">
              <div className="activity-left">
                <span className="activity-dot" />
                <span className="activity-text">Syncing transactions…</span>
              </div>
              <div className="gst-badge">
                GST Auto-Calculated <span className="gst-check">✓</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: calc(var(--navbar-h) + 40px) 0 60px;
          position: relative;
          overflow: hidden;
          background: var(--bg-primary);
          width: 100%;
        }
        .hero-bg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
        .hblob {
          position: absolute; border-radius: 50%;
          filter: blur(80px); opacity: 0.45;
        }
        .hblob1 {
          width: clamp(280px, 40vw, 560px); height: clamp(280px, 40vw, 560px);
          background: radial-gradient(circle, #bfdbfe, transparent);
          top: -80px; right: -80px;
          animation: float 8s ease-in-out infinite;
        }
        .hblob2 {
          width: clamp(200px, 28vw, 380px); height: clamp(200px, 28vw, 380px);
          background: radial-gradient(circle, #dbeafe, transparent);
          bottom: 0; left: 0;
          animation: float 10s ease-in-out infinite reverse;
        }
        .hero-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(26,86,219,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(26,86,219,0.04) 1px, transparent 1px);
          background-size: 44px 44px;
        }

        .hero-inner {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(24px, 4vw, 60px);
          align-items: center;
          position: relative;
          z-index: 1;
          width: 100%;
        }
        @media (max-width: 900px) {
          .hero-inner { grid-template-columns: 1fr; gap: 40px; }
          .hero-left  { order: 1; }
          .hero-right { order: 2; }
        }

        .hero-left { display: flex; flex-direction: column; gap: 0; }

        .hero-tag {
          display: inline-flex; align-items: center; gap: 8px;
          background: var(--bg-card); border: 1px solid var(--blue-200);
          color: var(--blue-600);
          font-family: 'Poppins', sans-serif;
          font-size: 0.75rem; font-weight: 600; letter-spacing: 0.05em;
          padding: 6px 16px; border-radius: var(--radius-full);
          margin-bottom: 20px;
          box-shadow: 0 2px 8px rgba(26,86,219,0.1);
          animation: fadeInUp 0.5s ease;
          width: fit-content;
        }
        .hero-dot {
          width: 7px; height: 7px;
          background: var(--accent-green);
          border-radius: 50%;
          animation: pulse-glow 2s infinite;
        }

        .hero-h1 {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(1.7rem, 3.5vw, 3.1rem);
          font-weight: 800; line-height: 1.15;
          color: var(--gray-900);
          margin-bottom: 18px;
          animation: fadeInUp 0.6s 0.1s ease both;
        }
        .hblue { color: var(--blue-500); }
        .hunderline { position: relative; color: var(--gray-900); }
        .hunderline::after {
          content: ''; position: absolute; bottom: 3px; left: 0; right: 0;
          height: 3px; background: var(--blue-300); border-radius: 2px;
        }

        .hero-desc {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(0.82rem, 1.3vw, 1rem);
          color: var(--gray-500); line-height: 1.75;
          margin-bottom: 28px; max-width: 100%;
          animation: fadeInUp 0.6s 0.2s ease both;
        }

        .hero-ctas {
          display: flex; align-items: center; gap: 14px; flex-wrap: wrap;
          margin-bottom: 24px;
          animation: fadeInUp 0.6s 0.3s ease both;
        }
        .hero-main-btn {
          display: inline-flex; align-items: center; gap: 8px;
          background: var(--blue-500); color: white;
          font-family: 'Poppins', sans-serif; font-size: 0.93rem; font-weight: 700;
          padding: 13px 26px; border-radius: 99px;
          border: none; cursor: pointer; text-decoration: none;
          transition: all 0.2s;
          box-shadow: 0 4px 20px rgba(26,86,219,0.35);
        }
        .hero-main-btn:hover { background: #1e40af; transform: translateY(-1px); box-shadow: 0 6px 24px rgba(26,86,219,0.45); }

        .hero-watch-demo {
          display: inline-flex; align-items: center; gap: 10px;
          font-family: 'Poppins', sans-serif; font-size: 0.88rem; font-weight: 600;
          color: var(--text-primary);
          background: var(--bg-card);
          border: 1.5px solid var(--border-color);
          border-radius: 99px;
          padding: 11px 22px;
          cursor: pointer;
          transition: all 0.22s;
          box-shadow: 0 2px 8px rgba(0,0,0,0.06);
        }
        .hero-watch-demo:hover {
          border-color: var(--blue-500);
          color: var(--blue-600);
          box-shadow: 0 0 0 2px rgba(26,86,219,0.15);
        }
        .hero-watch-demo:hover .play-wrap { background: var(--blue-500); color: white; }
        .play-wrap {
          width: 30px; height: 30px;
          background: var(--gray-100); border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          color: var(--blue-500);
          transition: all 0.22s;
          flex-shrink: 0;
        }

        .trust-badges-grid {
          display: flex; flex-wrap: wrap; gap: 8px;
          margin-bottom: 28px;
          animation: fadeInUp 0.6s 0.4s ease both;
        }
        .trust-badge-pill {
          display: inline-flex; align-items: center; gap: 6px;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 99px;
          padding: 6px 14px;
          font-family: 'Poppins', sans-serif;
          font-size: 0.73rem; font-weight: 500; color: var(--gray-700);
          box-shadow: 0 1px 4px rgba(16,185,129,0.08);
        }

        .hero-stats-row {
          display: flex; align-items: flex-start;
          gap: clamp(16px, 3vw, 40px); flex-wrap: wrap;
          animation: fadeInUp 0.6s 0.5s ease both;
          padding-top: 4px;
        }
        .hero-stat-item { display: flex; flex-direction: column; gap: 2px; }
        .hstat-val {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(1.2rem, 2vw, 1.6rem);
          font-weight: 800; color: var(--blue-500); line-height: 1;
        }
        .hstat-label {
          font-family: 'Poppins', sans-serif;
          font-size: 0.73rem; font-weight: 400; color: var(--gray-500);
        }

        .hero-right {
          position: relative;
          animation: fadeInUp 0.7s 0.3s ease both;
          display: flex; flex-direction: column; gap: 10px;
        }

        .category-pills {
          display: flex; align-items: center; gap: 6px;
          flex-wrap: nowrap; overflow-x: auto;
          padding: 4px 0;
          scrollbar-width: none;
        }
        .category-pills::-webkit-scrollbar { display: none; }
        .cat-pill {
          display: inline-flex; align-items: center; gap: 6px;
          font-family: 'Poppins', sans-serif;
          font-size: 0.78rem; font-weight: 600;
          padding: 8px 16px;
          border-radius: 99px;
          border: 1.5px solid var(--border-color);
          background: var(--bg-card); color: var(--text-secondary);
          cursor: pointer; white-space: nowrap;
          transition: all 0.22s cubic-bezier(0.34,1.56,0.64,1);
          box-shadow: 0 2px 6px rgba(0,0,0,0.05);
        }
        .cat-pill:hover {
          border-color: var(--blue-300);
          color: var(--blue-600);
          transform: translateY(-1px);
          box-shadow: 0 4px 14px rgba(26,86,219,0.15);
        }
        .cat-pill-active {
          color: white !important;
          transform: translateY(-1px);
        }
        .cat-pill-emoji { font-size: 1rem; }

        .dash-fade-in  { opacity: 1; transform: translateY(0);    transition: opacity 0.38s ease, transform 0.38s ease; }
        .dash-fade-out { opacity: 0; transform: translateY(-8px); transition: opacity 0.38s ease, transform 0.38s ease; }

        .dash-card {
          background: var(--bg-card);
          border-radius: 20px;
          box-shadow: var(--shadow-lg);
          border: 1px solid var(--border-color);
          animation: float 7s ease-in-out infinite;
          overflow: hidden;
        }

        .dash-hdr {
          display: flex; align-items: center; gap: 10px;
          padding: 14px 18px;
          background: var(--bg-secondary);
          border-bottom: 1px solid var(--border-color);
        }
        .dash-dots { display: flex; gap: 5px; flex-shrink: 0; }
        .dash-dots span { width: 10px; height: 10px; border-radius: 50%; display: block; }
        .dash-name {
          font-family: 'Poppins', sans-serif;
          font-size: 0.8rem; font-weight: 600; color: var(--gray-600);
          flex: 1; text-align: center;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .dash-new {
          font-family: 'Poppins', sans-serif;
          font-size: 0.72rem; font-weight: 700;
          background: var(--blue-500); color: white;
          padding: 5px 12px; border-radius: 99px;
          border: none; cursor: pointer; white-space: nowrap; flex-shrink: 0;
        }

        .overview-header { padding: 14px 18px 8px; }
        .overview-title-row { display: flex; align-items: center; gap: 10px; }
        .overview-title {
          font-family: 'Poppins', sans-serif;
          font-size: 0.78rem; font-weight: 700; color: var(--gray-700);
          letter-spacing: 0.06em;
        }
        .live-badge {
          display: inline-flex; align-items: center; gap: 5px;
          background: #ecfdf5;
          border: 1px solid #a7f3d0;
          border-radius: 99px;
          padding: 3px 10px;
        }
        .live-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #10b981;
          animation: pulse-live 1.4s infinite;
          flex-shrink: 0;
        }
        .live-text {
          font-family: 'Poppins', sans-serif;
          font-size: 0.65rem; font-weight: 700; color: #10b981;
        }
        @keyframes pulse-live {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.4; transform: scale(0.7); }
        }

        .dash-metrics-row {
          display: grid; grid-template-columns: repeat(4,1fr);
          gap: 8px; padding: 0 18px 14px;
        }
        @media (max-width: 480px) { .dash-metrics-row { grid-template-columns: repeat(2,1fr); } }
        .dash-metric {
          background: var(--gray-50);
          border: 1px solid var(--gray-100);
          border-radius: 10px;
          padding: 10px 10px 8px;
          display: flex; flex-direction: column; gap: 3px;
          align-items: flex-start;
        }
        .dm-top-row {
          display: flex; align-items: center; gap: 6px;
          white-space: nowrap;
        }
        .dm-icon { font-size: 0.9rem; flex-shrink: 0; }
        .dm-val {
          font-family: 'Poppins', sans-serif;
          font-size: 0.88rem; font-weight: 800;
          transition: color 0.3s; line-height: 1.1;
          white-space: nowrap;
        }
        .dm-label {
          font-family: 'Poppins', sans-serif;
          font-size: 0.6rem; color: var(--gray-400); font-weight: 500;
        }

        .dash-lbl {
          font-family: 'Poppins', sans-serif;
          font-size: 0.78rem; font-weight: 700; color: var(--gray-700);
          padding: 4px 18px 8px;
        }

        .dash-invoices {
          padding: 0 18px 10px;
          display: flex; flex-direction: column; gap: 5px;
        }
        .dash-row {
          display: grid; grid-template-columns: auto 1fr auto auto;
          gap: 10px; align-items: center;
          padding: 7px 10px; border-radius: 6px; background: var(--gray-50);
          font-family: 'Poppins', sans-serif; font-size: 0.75rem;
          animation: slideRowIn 0.4s ease both;
        }
        .dash-row-0 { animation-delay: 0ms; }
        .dash-row-1 { animation-delay: 60ms; }
        .dash-row-2 { animation-delay: 120ms; }
        .dash-row-3 { animation-delay: 180ms; }
        @keyframes slideRowIn {
          from { opacity: 0; transform: translateX(-8px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        .inv-id   { color: var(--blue-500); font-weight: 700; }
        .inv-name { color: var(--gray-700); font-weight: 400; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .inv-amt  { font-weight: 700; color: var(--gray-800); text-align: right; }
        .inv-status { font-weight: 700; font-size: 0.7rem; transition: color 0.4s; }

        .status-indicators-row {
          display: flex; align-items: center; gap: 16px;
          padding: 8px 18px 10px;
          border-top: 1px solid var(--gray-100);
        }
        .status-indicator-item { display: flex; align-items: center; gap: 5px; }
        .si-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .si-label {
          font-family: 'Poppins', sans-serif;
          font-size: 0.68rem; font-weight: 600;
        }
        .si-count {
          font-family: 'Poppins', sans-serif;
          font-size: 0.68rem; font-weight: 700;
          color: var(--gray-500);
          background: var(--gray-100);
          border-radius: 99px;
          padding: 1px 6px;
        }

        .dash-activity {
          display: flex; align-items: center; justify-content: space-between;
          padding: 8px 18px 12px;
          border-top: 1px solid var(--gray-100);
        }
        .activity-left { display: flex; align-items: center; gap: 7px; }
        .activity-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: var(--accent-green);
          animation: pulse-live 1.4s infinite;
          flex-shrink: 0;
        }
        .activity-text {
          font-family: 'Poppins', sans-serif;
          font-size: 0.67rem; color: var(--gray-400); font-weight: 500;
        }
        .gst-badge {
          font-family: 'Poppins', sans-serif;
          font-size: 0.67rem; font-weight: 700;
          color: #10b981;
          display: flex; align-items: center; gap: 3px;
        }
        .gst-check { font-size: 0.75rem; font-weight: 900; }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-8px); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(16,185,129,0.4); }
          50%       { box-shadow: 0 0 0 5px rgba(16,185,129,0); }
        }
      `}</style>
    </section>
  );
}
