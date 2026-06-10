import { useState } from 'react';
import { Send, MapPin, Palette, Receipt, ArrowRight, CheckCircle } from 'lucide-react';

const TABS = [
  {
    id: 'estimate',
    icon: Send,
    label: 'Send Estimate & Quotations',
    color: '#1a56db',
    bg: '#eff6ff',
    headline: 'Win More Business with Instant Estimates',
    subline: 'Create professional quotations in seconds, convert them to GST invoices with one click.',
    bullets: [
      'Auto-fill customer details from your contacts list',
      'Send via WhatsApp, Email, or SMS instantly',
      'Set due dates and auto-follow-up reminders',
      'Convert estimates → Sales Invoice in 1 click',
      'Custom branding with your logo & business colors',
    ],
    visual: {
      title: 'Quotation Preview',
      badge: 'ESTIMATE',
      badgeColor: '#1a56db',
      client: 'Sharma Electronics',
      items: [
        { name: 'LED TV 55"', qty: 2, price: '₹45,000' },
        { name: 'Installation', qty: 1, price: '₹2,500' },
      ],
      total: '₹96,350',
      subtext: 'incl. 18% GST',
      cta: 'Send via WhatsApp',
      ctaIcon: '📲',
    }
  },
  {
    id: 'track',
    icon: MapPin,
    label: 'Track Orders',
    color: '#7c3aed',
    bg: '#f5f3ff',
    headline: 'Know Where Every Order Stands, Always',
    subline: 'Real-time order pipeline from placement to delivery — zero confusion, zero delays.',
    bullets: [
      'Visual order pipeline with status stages',
      'Automatic customer notifications at each step',
      'Driver & delivery tracking on map',
      'Partial fulfillment & backorder management',
      'One-tap mark as Delivered with digital POD',
    ],
    visual: {
      title: 'Order Tracker',
      badge: 'LIVE',
      badgeColor: '#7c3aed',
      client: 'Mehta Enterprises',
      stages: ['Placed', 'Packed', 'Dispatched', 'Delivered'],
      activeStage: 2,
      orderId: '#ORD-2847',
      total: '₹34,200',
      cta: 'Notify Customer',
      ctaIcon: '🔔',
    }
  },
  {
    id: 'themes',
    icon: Palette,
    label: 'Choose Best Themes',
    color: '#d97706',
    bg: '#fffbeb',
    headline: 'Stand Out with Premium Invoice Designs',
    subline: 'Pick from 20+ professionally designed templates that make your brand shine.',
    bullets: [
      '20+ premium invoice & bill templates',
      'Fully customizable colors, fonts & layout',
      'Add your logo, signature & terms',
      'Preview before sending — looks exactly right',
      'Industry-specific themes: Retail, Restaurant, Service',
    ],
    visual: {
      title: 'Theme Gallery',
      badge: '20+ THEMES',
      badgeColor: '#d97706',
      themes: [
        { name: 'Classic Blue', color: '#1a56db' },
        { name: 'Modern Dark', color: '#0f172a' },
        { name: 'Fresh Green', color: '#10b981' },
        { name: 'Royal Purple', color: '#7c3aed' },
        { name: 'Warm Amber', color: '#d97706' },
        { name: 'Clean White', color: '#94a3b8' },
      ],
    }
  },
  {
    id: 'expenses',
    icon: Receipt,
    label: 'Record Business Expenses',
    color: '#059669',
    bg: '#ecfdf5',
    headline: 'Every Rupee Spent, Perfectly Tracked',
    subline: 'Scan receipts, auto-categorize expenses, and see your real profit at a glance.',
    bullets: [
      'Snap & scan purchase receipts with OCR',
      'Auto-categorize: Rent, Utilities, Salaries, etc.',
      'Attach expense to specific orders or clients',
      'P&L report: revenue vs expenses in real-time',
      'GST input credit auto-calculated on purchases',
    ],
    visual: {
      title: 'Expense Tracker',
      badge: 'THIS MONTH',
      badgeColor: '#059669',
      expenses: [
        { cat: '🏢 Rent', amount: '₹18,000', pct: 72 },
        { cat: '💡 Utilities', amount: '₹4,200', pct: 34 },
        { cat: '🚗 Transport', amount: '₹6,800', pct: 55 },
        { cat: '📦 Supplies', amount: '₹12,400', pct: 88 },
      ],
      net: '₹2,14,800',
      netLabel: 'Net Profit',
    }
  },
];

function VisualCard({ tab }) {
  if (tab.id === 'estimate') {
    const v = tab.visual;
    return (
      <div className="et-visual-card">
        <div className="et-card-header">
          <span className="et-card-title">{v.title}</span>
          <span className="et-card-badge" style={{background: v.badgeColor}}>{v.badge}</span>
        </div>
        <div className="et-invoice-preview">
          <div className="et-inv-client">
            <span className="et-inv-label">Bill To</span>
            <span className="et-inv-name">{v.client}</span>
          </div>
          <table className="et-inv-table">
            <thead>
              <tr>
                <th>Item</th><th>Qty</th><th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {v.items.map((item, i) => (
                <tr key={i}>
                  <td>{item.name}</td><td>{item.qty}</td><td>{item.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="et-inv-total">
            <span className="et-inv-total-label">Total</span>
            <div>
              <span className="et-inv-total-num">{v.total}</span>
              <span className="et-inv-total-sub">{v.subtext}</span>
            </div>
          </div>
          <button className="et-visual-btn" style={{background: tab.color}}>
            {v.ctaIcon} {v.cta}
          </button>
        </div>
      </div>
    );
  }

  if (tab.id === 'track') {
    const v = tab.visual;
    return (
      <div className="et-visual-card">
        <div className="et-card-header">
          <span className="et-card-title">{v.title}</span>
          <span className="et-card-badge live-badge" style={{background: tab.color}}>{v.badge} <span className="live-dot" /></span>
        </div>
        <div className="et-track-content">
          <div className="et-track-meta">
            <span className="et-track-id">{v.orderId}</span>
            <span className="et-track-client">{v.client}</span>
            <span className="et-track-amt">{v.total}</span>
          </div>
          <div className="et-stages">
            {v.stages.map((s, i) => (
              <div key={i} className={`et-stage ${i <= v.activeStage ? 'done' : ''} ${i === v.activeStage ? 'current' : ''}`}
                style={i <= v.activeStage ? {'--stage-color': tab.color} : {}}>
                <div className="et-stage-dot">
                  {i < v.activeStage ? <CheckCircle size={14} fill={tab.color} color="white" /> : <span>{i + 1}</span>}
                </div>
                <span className="et-stage-label">{s}</span>
                {i < v.stages.length - 1 && <div className="et-stage-line" style={i < v.activeStage ? {background: tab.color} : {}} />}
              </div>
            ))}
          </div>
          <button className="et-visual-btn" style={{background: tab.color}}>
            {v.ctaIcon} {v.cta}
          </button>
        </div>
      </div>
    );
  }

  if (tab.id === 'themes') {
    const v = tab.visual;
    return (
      <div className="et-visual-card">
        <div className="et-card-header">
          <span className="et-card-title">{v.title}</span>
          <span className="et-card-badge" style={{background: tab.color}}>{v.badge}</span>
        </div>
        <div className="et-themes-grid">
          {v.themes.map((t, i) => (
            <div key={i} className={`et-theme-swatch ${i === 0 ? 'selected' : ''}`}
              style={{'--sw-color': t.color}}>
              <div className="et-theme-preview" style={{background: t.color}}>
                <div className="et-theme-lines">
                  <div style={{background:'rgba(255,255,255,0.9)', height:4, width:'60%', borderRadius:2}} />
                  <div style={{background:'rgba(255,255,255,0.5)', height:3, width:'40%', borderRadius:2}} />
                  <div style={{background:'rgba(255,255,255,0.3)', height:3, width:'80%', borderRadius:2}} />
                </div>
              </div>
              <span className="et-theme-name">{t.name}</span>
              {i === 0 && <span className="et-theme-selected-dot">✓</span>}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tab.id === 'expenses') {
    const v = tab.visual;
    return (
      <div className="et-visual-card">
        <div className="et-card-header">
          <span className="et-card-title">{v.title}</span>
          <span className="et-card-badge" style={{background: tab.color}}>{v.badge}</span>
        </div>
        <div className="et-expense-list">
          {v.expenses.map((e, i) => (
            <div key={i} className="et-expense-row">
              <div className="et-exp-meta">
                <span className="et-exp-cat">{e.cat}</span>
                <span className="et-exp-amt">{e.amount}</span>
              </div>
              <div className="et-exp-bar-track">
                <div className="et-exp-bar-fill" style={{width: `${e.pct}%`, background: tab.color}} />
              </div>
            </div>
          ))}
          <div className="et-expense-net" style={{borderColor: tab.color}}>
            <span className="et-net-label">{v.netLabel}</span>
            <span className="et-net-value" style={{color: tab.color}}>{v.net}</span>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export default function EstimateTrack() {
  const [active, setActive] = useState('estimate');
  const tab = TABS.find(t => t.id === active);

  return (
    <section className="et-section" id="workflow">
      <div className="container">
        <div className="et-header">
          <div className="section-tag">⚡ Smart Workflow Tools</div>
          <h2 className="section-title">
            Everything Your Business<br /><span>Needs to Run Smooth</span>
          </h2>
          <p className="section-sub" style={{margin:'0 auto'}}>
            From sending your first estimate to tracking your last order — PraNaga handles it all with elegance.
          </p>
        </div>

        <div className="et-tabs">
          {TABS.map(t => (
            <button
              key={t.id}
              className={`et-tab ${active === t.id ? 'et-tab-active' : ''}`}
              onClick={() => setActive(t.id)}
              style={active === t.id ? {'--tab-color': t.color, '--tab-bg': t.bg} : {}}
            >
              <t.icon size={17} strokeWidth={1.8} />
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        <div className="et-content">
          <div className="et-info">
            <div className="et-icon-wrap" style={{background: tab.bg, color: tab.color}}>
              <tab.icon size={28} strokeWidth={1.6} />
            </div>
            <h3 className="et-headline">{tab.headline}</h3>
            <p className="et-subline">{tab.subline}</p>
            <ul className="et-bullets">
              {tab.bullets.map((b, i) => (
                <li key={i} className="et-bullet">
                  <span className="et-bullet-dot" style={{background: tab.color}} />
                  {b}
                </li>
              ))}
            </ul>
            <a href="#get-started" className="et-cta-btn" style={{background: tab.color}}>
              Try This Feature Free <ArrowRight size={15} />
            </a>
          </div>
          <div className="et-visual">
            <VisualCard tab={tab} />
          </div>
        </div>
      </div>

      <style>{`
        .et-section {
          padding: 52px 0 56px;
          background: var(--gray-50);
          font-family: 'Poppins', sans-serif;
        }
        .et-header {
          text-align: center;
          margin-bottom: clamp(36px, 5vw, 60px);
        }
        .et-tabs {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: clamp(32px, 5vw, 52px);
          background: white;
          border: 1px solid var(--gray-200);
          border-radius: var(--radius-lg);
          padding: 6px;
          width: fit-content;
          max-width: 100%;
        }
        .et-tab {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          border-radius: var(--radius-md);
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--gray-500);
          background: transparent;
          border: none;
          cursor: pointer;
          transition: all 0.22s ease;
          font-family: 'Poppins', sans-serif;
          white-space: nowrap;
        }
        .et-tab:hover { color: var(--gray-800); background: var(--gray-100); }
        .et-tab-active {
          background: var(--tab-bg) !important;
          color: var(--tab-color) !important;
          box-shadow: 0 2px 10px rgba(0,0,0,0.08);
        }
        .et-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(32px, 6vw, 80px);
          align-items: center;
        }
        @media (max-width: 860px) {
          .et-content { grid-template-columns: 1fr; }
          .et-tabs { width: 100%; justify-content: center; }
        }
        .et-info { display: flex; flex-direction: column; gap: 16px; }
        .et-icon-wrap {
          width: 60px; height: 60px;
          border-radius: var(--radius-md);
          display: flex; align-items: center; justify-content: center;
        }
        .et-headline {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(1.4rem, 2.5vw, 1.85rem);
          font-weight: 800;
          color: var(--gray-900);
          line-height: 1.2;
        }
        .et-subline {
          font-size: 0.95rem;
          color: var(--gray-500);
          line-height: 1.7;
          font-family: 'Poppins', sans-serif;
        }
        .et-bullets { display: flex; flex-direction: column; gap: 10px; margin-top: 4px; }
        .et-bullet {
          display: flex; align-items: flex-start; gap: 12px;
          font-size: 0.9rem;
          color: var(--gray-700);
          line-height: 1.5;
          font-family: 'Poppins', sans-serif;
        }
        .et-bullet-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          flex-shrink: 0;
          margin-top: 5px;
        }
        .et-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: white;
          padding: 12px 26px;
          border-radius: var(--radius-full);
          font-size: 0.9rem;
          font-weight: 700;
          text-decoration: none;
          transition: all 0.22s ease;
          width: fit-content;
          margin-top: 8px;
          font-family: 'Poppins', sans-serif;
          box-shadow: 0 6px 20px rgba(0,0,0,0.15);
        }
        .et-cta-btn:hover { opacity: 0.9; transform: translateY(-2px); }

        /* Visual Card */
        .et-visual { display: flex; justify-content: center; }
        .et-visual-card {
          background: white;
          border: 1px solid var(--gray-200);
          border-radius: var(--radius-xl);
          padding: 24px;
          width: 100%;
          max-width: 400px;
          box-shadow: 0 12px 48px rgba(0,0,0,0.1);
          display: flex;
          flex-direction: column;
          gap: 18px;
          font-family: 'Poppins', sans-serif;
        }
        .et-card-header {
          display: flex; justify-content: space-between; align-items: center;
        }
        .et-card-title {
          font-size: 0.92rem;
          font-weight: 700;
          color: var(--gray-800);
          font-family: 'Poppins', sans-serif;
        }
        .et-card-badge {
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          color: white;
          padding: 3px 10px;
          border-radius: var(--radius-full);
          display: flex; align-items: center; gap: 5px;
          font-family: 'Poppins', sans-serif;
        }
        .live-badge { animation: pulse-badge 2s ease-in-out infinite; }
        @keyframes pulse-badge { 0%,100%{opacity:1} 50%{opacity:0.75} }
        .live-dot {
          width: 6px; height: 6px;
          background: #10b981;
          border-radius: 50%;
          display: inline-block;
          animation: blink 1.2s ease-in-out infinite;
        }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }

        /* Invoice Preview */
        .et-invoice-preview { display: flex; flex-direction: column; gap: 14px; }
        .et-inv-client { display: flex; flex-direction: column; gap: 2px; }
        .et-inv-label { font-size: 0.68rem; color: var(--gray-400); font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; }
        .et-inv-name { font-size: 0.95rem; font-weight: 700; color: var(--gray-800); }
        .et-inv-table { width: 100%; border-collapse: collapse; font-size: 0.8rem; }
        .et-inv-table th { text-align: left; padding: 6px 8px; color: var(--gray-400); font-weight: 600; font-size: 0.72rem; border-bottom: 1px solid var(--gray-100); }
        .et-inv-table td { padding: 7px 8px; color: var(--gray-700); border-bottom: 1px solid var(--gray-100); }
        .et-inv-total {
          display: flex; justify-content: space-between; align-items: flex-end;
          padding: 10px 0 0;
          border-top: 2px solid var(--gray-200);
        }
        .et-inv-total-label { font-size: 0.78rem; font-weight: 700; color: var(--gray-500); }
        .et-inv-total-num { font-size: 1.3rem; font-weight: 800; color: var(--gray-900); font-family: 'Poppins', sans-serif; display: block; text-align: right; }
        .et-inv-total-sub { font-size: 0.68rem; color: var(--gray-400); }
        .et-visual-btn {
          width: 100%;
          color: white;
          border: none;
          border-radius: var(--radius-full);
          padding: 11px;
          font-size: 0.88rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.22s ease;
          font-family: 'Poppins', sans-serif;
        }
        .et-visual-btn:hover { opacity: 0.9; transform: translateY(-1px); }

        /* Track */
        .et-track-content { display: flex; flex-direction: column; gap: 16px; }
        .et-track-meta { display: flex; flex-direction: column; gap: 3px; }
        .et-track-id { font-size: 0.75rem; color: var(--gray-400); font-weight: 700; letter-spacing: 0.05em; }
        .et-track-client { font-size: 0.98rem; font-weight: 700; color: var(--gray-800); }
        .et-track-amt { font-size: 0.88rem; color: var(--gray-500); }
        .et-stages { display: flex; justify-content: space-between; position: relative; margin: 8px 0; gap: 0; }
        .et-stage {
          display: flex; flex-direction: column; align-items: center; gap: 6px;
          flex: 1; position: relative;
        }
        .et-stage-dot {
          width: 30px; height: 30px;
          border-radius: 50%;
          background: var(--gray-200);
          display: flex; align-items: center; justify-content: center;
          font-size: 0.7rem; font-weight: 700; color: var(--gray-400);
          transition: all 0.3s ease;
          position: relative; z-index: 2;
        }
        .et-stage.done .et-stage-dot { background: var(--stage-color); color: white; }
        .et-stage.current .et-stage-dot {
          background: var(--stage-color);
          box-shadow: 0 0 0 4px rgba(124,58,237,0.2);
        }
        .et-stage-label { font-size: 0.7rem; color: var(--gray-400); font-weight: 600; text-align: center; }
        .et-stage.done .et-stage-label { color: var(--gray-700); }
        .et-stage-line {
          position: absolute;
          top: 15px; left: 50%;
          width: 100%;
          height: 2px;
          background: var(--gray-200);
          z-index: 1;
          transition: background 0.3s ease;
        }

        /* Themes */
        .et-themes-grid {
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;
        }
        .et-theme-swatch {
          border: 2px solid var(--gray-200);
          border-radius: var(--radius-md);
          overflow: hidden;
          cursor: pointer;
          transition: all 0.22s ease;
          position: relative;
        }
        .et-theme-swatch.selected { border-color: var(--sw-color); box-shadow: 0 4px 16px rgba(0,0,0,0.12); }
        .et-theme-preview {
          height: 56px;
          display: flex; align-items: center; justify-content: center;
          padding: 10px;
        }
        .et-theme-lines { display: flex; flex-direction: column; gap: 4px; width: 100%; }
        .et-theme-name { display: block; font-size: 0.68rem; font-weight: 600; color: var(--gray-600); padding: 6px 8px; text-align: center; }
        .et-theme-selected-dot {
          position: absolute; top: 6px; right: 6px;
          background: var(--sw-color); color: white;
          width: 18px; height: 18px;
          border-radius: 50%;
          font-size: 0.6rem;
          display: flex; align-items: center; justify-content: center;
          font-weight: 800;
        }

        /* Expenses */
        .et-expense-list { display: flex; flex-direction: column; gap: 14px; }
        .et-expense-row { display: flex; flex-direction: column; gap: 5px; }
        .et-exp-meta { display: flex; justify-content: space-between; align-items: center; }
        .et-exp-cat { font-size: 0.85rem; font-weight: 600; color: var(--gray-700); }
        .et-exp-amt { font-size: 0.82rem; font-weight: 700; color: var(--gray-800); }
        .et-exp-bar-track { height: 6px; background: var(--gray-100); border-radius: 99px; overflow: hidden; }
        .et-exp-bar-fill { height: 100%; border-radius: 99px; transition: width 0.6s ease; }
        .et-expense-net {
          display: flex; justify-content: space-between; align-items: center;
          border-top: 2px solid; border-radius: 0;
          padding-top: 12px; margin-top: 4px;
        }
        .et-net-label { font-size: 0.88rem; font-weight: 700; color: var(--gray-500); }
        .et-net-value { font-size: 1.4rem; font-weight: 800; font-family: 'Poppins', sans-serif; }
      `}</style>
    </section>
  );
}
