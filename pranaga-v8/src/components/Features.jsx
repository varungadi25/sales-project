import { useState } from 'react';
import { FileText, Package, BarChart2, CreditCard, Scan, Users, Globe, Lock, Zap, Star, X, ArrowRight, CheckCircle } from 'lucide-react';

const FEATURES = [
  {
    icon: FileText, color: '#1a56db', bg: '#eff6ff',
    title: 'GST Invoicing in 20 Seconds',
    desc: 'Auto-fill GSTIN details, calculate tax slabs, generate IRN instantly. Fully compliant with CBIC portal.',
    badge: 'Most Used',
    tagline: 'India\'s fastest GST billing engine',
    points: [
      { icon: '⚡', title: 'Auto GSTIN Lookup', detail: 'Type any GSTIN and party details auto-fill from the GST portal in under 2 seconds — no manual entry, zero errors.' },
      { icon: '🧾', title: 'IRN & QR Code Generation', detail: 'e-Invoice IRN generated directly via NIC API. QR code embedded automatically — fully compliant with CBIC norms.' },
      { icon: '📊', title: 'Smart Tax Slab Engine', detail: 'Automatically applies the correct GST rate (0%, 5%, 12%, 18%, 28%) based on HSN/SAC code. Handles IGST, CGST, SGST splits.' },
    ],
  },
  {
    icon: Package, color: '#7c3aed', bg: '#f5f3ff',
    title: 'Smart Inventory Management',
    desc: 'Real-time stock tracking with low-stock alerts, batch tracking, expiry management, and multi-location support.',
    tagline: 'Never run out. Never overstock.',
    points: [
      { icon: '📦', title: 'Real-Time Stock Ledger', detail: 'Every sale, purchase, and return instantly updates your stock. View movement history per item with date-wise drill-down.' },
      { icon: '🔔', title: 'Intelligent Low-Stock Alerts', detail: 'Set reorder levels per item. Get WhatsApp and push notifications before you run out — never lose a sale.' },
      { icon: '🏭', title: 'Multi-Location & Batch Tracking', detail: 'Manage inventory across multiple warehouses or branches. Track batches, expiry dates, and MRP separately per lot.' },
    ],
  },
  {
    icon: BarChart2, color: '#0891b2', bg: '#ecfeff',
    title: 'Live Business Analytics',
    desc: 'Visual dashboards for revenue trends, customer insights, top products, and custom date-range reports.',
    tagline: 'Your business. In real time.',
    points: [
      { icon: '📈', title: 'Revenue & Profit Dashboard', detail: 'Hourly, daily, weekly, and monthly revenue charts. Compare periods side-by-side and identify peak selling hours.' },
      { icon: '🏆', title: 'Top Products & Customers', detail: 'Instantly see which products drive the most revenue and which customers are your biggest buyers — ranked and sorted.' },
      { icon: '📅', title: 'Custom Date-Range Reports', detail: 'Generate GST reports, P&L statements, party ledgers, and stock summaries for any date range in one click.' },
    ],
  },
  {
    icon: CreditCard, color: '#059669', bg: '#ecfdf5',
    title: 'Seamless Payment Collection',
    desc: 'Accept UPI, cards, net banking. Auto-reconcile payments with invoices. WhatsApp payment reminders.',
    badge: 'New',
    tagline: 'Get paid faster. Every time.',
    points: [
      { icon: '💳', title: 'UPI, Cards & Net Banking', detail: 'Generate payment links for any invoice. Customers pay via UPI, Debit/Credit Card, or Net Banking — all in one QR.' },
      { icon: '🔄', title: 'Auto Payment Reconciliation', detail: 'Payments automatically match to invoices. Outstanding ledger updates in real-time — zero manual tracking needed.' },
      { icon: '💬', title: 'WhatsApp Payment Reminders', detail: 'Send branded payment reminders and invoice PDFs directly to customers on WhatsApp — boost collection rates by 40%.' },
    ],
  },
  {
    icon: Scan, color: '#d97706', bg: '#fffbeb',
    title: 'OCR Document Scanner',
    desc: 'Scan purchase bills and POs — AI auto-extracts vendor name, items, amounts. Zero manual entry.',
    badge: 'AI Powered',
    tagline: 'Turn any paper into data.',
    points: [
      { icon: '🤖', title: 'AI-Powered Data Extraction', detail: 'Point your camera at any purchase bill. Our AI extracts vendor name, item list, quantities, rates, and tax — instantly.' },
      { icon: '📄', title: 'PDF & Image Support', detail: 'Upload scanned PDFs, photos, or WhatsApp forwarded bills. PraNaga reads them all with 98%+ accuracy.' },
      { icon: '✅', title: 'One-Click Purchase Entry', detail: 'Review extracted data, edit if needed, and confirm. A complete purchase entry is created — no typing, no delays.' },
    ],
  },
  {
    icon: Users, color: '#dc2626', bg: '#fef2f2',
    title: 'Customer & Vendor CRM',
    desc: 'Maintain complete party ledgers, credit limits, outstanding tracking, and communication history.',
    tagline: 'Every relationship, organized.',
    points: [
      { icon: '📒', title: 'Complete Party Ledgers', detail: 'Full transaction history per customer and vendor — every invoice, payment, return, and credit note in one place.' },
      { icon: '💰', title: 'Credit Limit Management', detail: 'Set credit limits per party. Auto-alerts when a customer exceeds their limit. Prevent over-exposure with smart controls.' },
      { icon: '📞', title: 'Communication History', detail: 'Log calls, notes, and follow-ups per contact. Know exactly when you last spoke to a customer and what was discussed.' },
    ],
  },
  {
    icon: Globe, color: '#7c3aed', bg: '#f5f3ff',
    title: 'E-Way Bill & E-Invoice',
    desc: 'Generate e-way bills and e-invoices directly from PraNaga. API-integrated with GST portal.',
    tagline: 'Compliance, automated.',
    points: [
      { icon: '🚛', title: 'One-Click E-Way Bill', detail: 'Generate and cancel e-way bills for any invoice directly from PraNaga — API connected to NIC portal, no separate login.' },
      { icon: '🔗', title: 'Live GST Portal Sync', detail: 'GSTR-1, GSTR-3B data auto-populated. Reconcile with GST portal in minutes, not hours. Reduce CA fees significantly.' },
      { icon: '📋', title: 'Bulk E-Invoice Generation', detail: 'Generate IRN for hundreds of invoices in one batch. Perfect for distributors and manufacturers with high invoice volumes.' },
    ],
  },
  {
    icon: Lock, color: '#0891b2', bg: '#ecfeff',
    title: 'Enterprise-Grade Security',
    desc: 'AES-256 encryption, role-based access, two-factor authentication, and daily encrypted backups.',
    tagline: 'Your data is a fortress.',
    points: [
      { icon: '🔐', title: 'AES-256 Encryption', detail: 'All data encrypted at rest and in transit using AES-256 — the same standard used by banks and government portals.' },
      { icon: '👥', title: 'Role-Based Access Control', detail: 'Create staff accounts with custom permissions. Cashier, accountant, manager — each sees only what they need to see.' },
      { icon: '☁️', title: 'Daily Encrypted Backups', detail: 'Automatic daily backups to multiple geo-redundant servers. Restore any day\'s data in seconds — never lose a transaction.' },
    ],
  },
  {
    icon: Zap, color: '#1a56db', bg: '#eff6ff',
    title: 'Works Offline Too',
    desc: 'Billing never stops even without internet. Auto-sync when back online. Desktop & mobile support.',
    tagline: 'Internet or not — you\'re always open.',
    points: [
      { icon: '📶', title: 'Full Offline Billing', detail: 'Create invoices, accept payments, and manage inventory even without internet. No interruptions, ever.' },
      { icon: '🔄', title: 'Smart Auto-Sync', detail: 'The moment internet returns, all offline transactions sync instantly to the cloud — with conflict resolution built-in.' },
      { icon: '📱', title: 'Android, iOS & Desktop', detail: 'Native apps for Android and iOS, plus a full-featured desktop app for Windows and Mac. One account, all devices.' },
    ],
  },
];

export default function Features() {
  const [activeModal, setActiveModal] = useState(null);

  const openModal = (feature) => setActiveModal(feature);
  const closeModal = () => setActiveModal(null);

  return (
    <section className="feat-section" id="features">
      <div className="container">
        <div className="feat-hdr">
          <div className="section-tag" style={{background:'#1a56db', color:'white', border:'none'}}>
            <Star size={12} fill="currentColor" />
            Features
          </div>
          <h2 className="section-title">One Platform. <span>All Features.</span></h2>
          <p className="section-sub" style={{margin:'0 auto'}}>
            From billing to analytics, PraNaga covers every business operation so you never need another tool.
          </p>
        </div>

        <div className="feat-grid">
          {FEATURES.map((f, i) => (
            <div key={i} className="feat-card" onClick={() => openModal(f)}>
              {f.badge && <span className="feat-badge">{f.badge}</span>}
              <div className="feat-icon" style={{background: f.bg, color: f.color}}>
                <f.icon size={22} strokeWidth={1.8} />
              </div>
              <h3 className="feat-title">{f.title}</h3>
              <p className="feat-desc">{f.desc}</p>
              <span className="feat-arrow">Learn more →</span>
            </div>
          ))}
        </div>
      </div>

      {/* Feature Modal Overlay */}
      {activeModal && (
        <div className="feat-overlay" onClick={(e) => e.target === e.currentTarget && closeModal()}>
          <div className="feat-modal">
            {/* Blurred bg decoration */}
            <div className="feat-modal-blur" style={{background: activeModal.color}} />

            {/* Close button */}
            <button className="feat-modal-close" onClick={closeModal} aria-label="Close">
              <X size={18} />
            </button>

            {/* Header */}
            <div className="feat-modal-header">
              <div className="feat-modal-icon" style={{background: activeModal.bg, color: activeModal.color}}>
                <activeModal.icon size={28} strokeWidth={1.8} />
              </div>
              <div>
                {activeModal.badge && (
                  <span className="feat-modal-badge" style={{background: activeModal.color}}>{activeModal.badge}</span>
                )}
                <h2 className="feat-modal-title">{activeModal.title}</h2>
                <p className="feat-modal-tagline" style={{color: activeModal.color}}>{activeModal.tagline}</p>
              </div>
            </div>

            <p className="feat-modal-desc">{activeModal.desc}</p>

            {/* Key Points */}
            <div className="feat-modal-points">
              {activeModal.points.map((pt, i) => (
                <div key={i} className="feat-modal-point">
                  <div className="feat-modal-point-icon">{pt.icon}</div>
                  <div className="feat-modal-point-body">
                    <h4 className="feat-modal-point-title">{pt.title}</h4>
                    <p className="feat-modal-point-detail">{pt.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="feat-modal-cta">
              <button
                className="feat-modal-btn"
                style={{background: activeModal.color}}
                onClick={closeModal}
              >
                Start Free Trial <ArrowRight size={15} />
              </button>
              <button className="feat-modal-back" onClick={closeModal}>
                ← Back
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .feat-section {
          padding: 56px 0 60px;
          background: var(--bg-primary);
        }
        .feat-hdr {
          text-align: center;
          margin-bottom: 40px;
        }
        .feat-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: clamp(12px, 1.5vw, 22px);
        }
        @media (max-width: 1100px) { .feat-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 600px)  { .feat-grid { grid-template-columns: 1fr; } }

        .feat-card {
          border-radius: 16px;
          border: 1px solid var(--border-color);
          background: var(--bg-card);
          padding: clamp(18px, 2.5vw, 28px);
          display: flex; flex-direction: column; gap: 10px;
          position: relative; overflow: hidden;
          transition: all 0.25s ease;
          cursor: pointer;
        }
        .feat-card:hover {
          border-color: var(--blue-200);
          box-shadow: 0 10px 36px rgba(26,86,219,0.1);
          transform: translateY(-3px);
        }
        .feat-badge {
          position: absolute; top: 14px; right: 14px;
          background: var(--blue-500); color: white;
          font-family: 'Poppins', sans-serif;
          font-size: 0.62rem; font-weight: 700; letter-spacing: 0.05em;
          padding: 3px 9px; border-radius: 99px;
        }
        .feat-icon {
          width: 50px; height: 50px;
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          transition: transform 0.22s ease;
        }
        .feat-card:hover .feat-icon { transform: scale(1.08) rotate(-2deg); }
        .feat-title {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(0.92rem, 1.3vw, 1.03rem);
          font-weight: 700; color: var(--gray-900); line-height: 1.3;
        }
        .feat-desc {
          font-family: 'Poppins', sans-serif;
          font-size: 0.83rem; color: var(--gray-500); line-height: 1.65;
          flex: 1;
        }
        .feat-arrow {
          font-family: 'Poppins', sans-serif;
          font-size: 0.78rem; font-weight: 700;
          color: var(--blue-500);
          opacity: 0; transform: translateX(-6px);
          transition: all 0.22s ease;
          display: block;
        }
        .feat-card:hover .feat-arrow { opacity: 1; transform: translateX(0); }

        /* ── MODAL ── */
        .feat-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.65);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          z-index: 3000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: featFadeIn 0.22s ease;
        }
        @keyframes featFadeIn { from { opacity: 0; } to { opacity: 1; } }

        .feat-modal {
          background: var(--bg-card);
          border-radius: 24px;
          width: 100%;
          max-width: 560px;
          padding: clamp(24px, 4vw, 40px);
          position: relative;
          overflow: hidden;
          box-shadow: 0 40px 100px rgba(0,0,0,0.3);
          animation: featSlideUp 0.3s cubic-bezier(0.34,1.56,0.64,1);
          max-height: 90vh;
          overflow-y: auto;
        }
        @keyframes featSlideUp {
          from { transform: translateY(40px) scale(0.95); opacity: 0; }
          to   { transform: translateY(0)    scale(1);    opacity: 1; }
        }

        .feat-modal-blur {
          position: absolute;
          top: -80px; right: -80px;
          width: 280px; height: 280px;
          border-radius: 50%;
          opacity: 0.08;
          filter: blur(60px);
          pointer-events: none;
        }

        .feat-modal-close {
          position: absolute;
          top: 16px; right: 16px;
          width: 34px; height: 34px;
          display: flex; align-items: center; justify-content: center;
          border-radius: 50%;
          background: var(--gray-200);
          border: none;
          cursor: pointer;
          color: var(--gray-500);
          transition: all 0.18s;
          z-index: 10;
        }
        .feat-modal-close:hover {
          background: var(--gray-200);
          color: var(--gray-800);
          transform: scale(1.08);
        }

        .feat-modal-header {
          display: flex;
          align-items: flex-start;
          gap: 18px;
          margin-bottom: 14px;
          position: relative;
          z-index: 1;
        }
        .feat-modal-icon {
          width: 58px; height: 58px; flex-shrink: 0;
          border-radius: 16px;
          display: flex; align-items: center; justify-content: center;
        }
        .feat-modal-badge {
          display: inline-block;
          color: white;
          font-family: 'Poppins', sans-serif;
          font-size: 0.6rem; font-weight: 700; letter-spacing: 0.06em;
          padding: 2px 8px; border-radius: 99px;
          margin-bottom: 4px;
        }
        .feat-modal-title {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(1.1rem, 2vw, 1.3rem);
          font-weight: 800; color: var(--gray-900); line-height: 1.25;
          margin: 0 0 4px;
        }
        .feat-modal-tagline {
          font-family: 'Poppins', sans-serif;
          font-size: 0.82rem; font-weight: 600;
          margin: 0;
        }

        .feat-modal-desc {
          font-family: 'Poppins', sans-serif;
          font-size: 0.88rem; color: var(--gray-500); line-height: 1.7;
          margin: 0 0 22px;
          padding-bottom: 22px;
          border-bottom: 1px solid var(--gray-100);
          position: relative; z-index: 1;
        }

        .feat-modal-points {
          display: flex;
          flex-direction: column;
          gap: 18px;
          margin-bottom: 28px;
          position: relative; z-index: 1;
        }
        .feat-modal-point {
          display: flex;
          gap: 16px;
          align-items: flex-start;
        }
        .feat-modal-point-icon {
          font-size: 1.4rem;
          line-height: 1;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .feat-modal-point-title {
          font-family: 'Poppins', sans-serif;
          font-size: 0.92rem; font-weight: 700;
          color: var(--gray-900); margin: 0 0 4px;
        }
        .feat-modal-point-detail {
          font-family: 'Poppins', sans-serif;
          font-size: 0.82rem; color: var(--gray-500);
          line-height: 1.65; margin: 0;
        }

        .feat-modal-cta {
          display: flex;
          align-items: center;
          gap: 14px;
          position: relative; z-index: 1;
        }
        .feat-modal-btn {
          display: inline-flex;
          align-items: center; gap: 8px;
          color: white;
          padding: 12px 24px;
          border-radius: 99px;
          font-family: 'Poppins', sans-serif;
          font-size: 0.9rem; font-weight: 700;
          border: none; cursor: pointer;
          transition: all 0.2s;
        }
        .feat-modal-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(0,0,0,0.2);
          filter: brightness(1.08);
        }
        .feat-modal-back {
          font-family: 'Poppins', sans-serif;
          font-size: 0.85rem; font-weight: 600;
          color: var(--gray-500);
          background: none; border: none;
          cursor: pointer;
          transition: color 0.18s;
          padding: 0;
        }
        .feat-modal-back:hover { color: var(--gray-800); }
      `}</style>
    </section>
  );
}
