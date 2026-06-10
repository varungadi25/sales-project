import { useState } from 'react';
import { HelpCircle, ChevronDown, Search } from 'lucide-react';

const FAQS = [
  {
    q: 'Is PraNaga really free to start?',
    a: 'Yes! PraNaga offers a 14-day free trial with full access to all features — no credit card required. After the trial, choose from our flexible plans starting at just ₹499/year.',
    cat: 'Pricing',
  },
  {
    q: 'Does PraNaga work offline?',
    a: 'Absolutely. PraNaga\'s desktop and mobile apps work fully offline. You can create invoices, manage inventory, and record expenses without internet. All data auto-syncs the moment you\'re back online.',
    cat: 'Technical',
  },
  {
    q: 'Is PraNaga 100% GST compliant?',
    a: 'Yes — PraNaga is fully GST compliant and supports all invoice types: B2B, B2C, exports, reverse charge, and more. It auto-calculates CGST, SGST, and IGST, and generates GSTR-1 and GSTR-3B reports in the correct format.',
    cat: 'GST',
  },
  {
    q: 'Can I manage multiple businesses from one account?',
    a: 'Yes! PraNaga lets you manage unlimited businesses under a single login. Switch between them in one tap — perfect for CAs, franchises, and business owners with multiple outlets.',
    cat: 'Account',
  },
  {
    q: 'How safe is my business data?',
    a: 'Your data is protected with AES-256 encryption (bank-grade security), role-based access control, two-factor authentication, and daily encrypted cloud backups. We are ISO 27001 certified and never share your data with third parties.',
    cat: 'Security',
  },
  {
    q: 'Which devices and platforms does PraNaga support?',
    a: 'PraNaga runs on Android smartphones & tablets, iPhone & iPad (iOS), Windows desktop/laptop, and via web browser. Your data stays perfectly in sync across all your devices in real-time.',
    cat: 'Technical',
  },
  {
    q: 'Can I send invoices directly on WhatsApp?',
    a: 'Yes! With one tap, PraNaga shares a beautiful PDF invoice directly through WhatsApp, Email, or SMS. Customers can pay directly via a UPI link embedded in the invoice.',
    cat: 'Features',
  },
  {
    q: 'How do I migrate my existing data to PraNaga?',
    a: 'We make migration easy. Import your customer list, product catalog, and opening stock from Excel/CSV files. Our onboarding team provides free 1-on-1 help to get you set up within a day.',
    cat: 'Getting Started',
  },
];

const CATS = ['All', ...new Set(FAQS.map(f => f.cat))];

const CAT_COLORS = {
  'Pricing': '#1a56db',
  'Technical': '#7c3aed',
  'GST': '#059669',
  'Account': '#d97706',
  'Security': '#dc2626',
  'Features': '#0891b2',
  'Getting Started': '#10b981',
};

export default function FAQSection() {
  const [open, setOpen] = useState(null);
  const [activeCat, setActiveCat] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = FAQS.filter(f => {
    const matchCat = activeCat === 'All' || f.cat === activeCat;
    const matchSearch = !search || f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <section className="faq-section" id="faq">
      <div className="container">
        <div className="faq-header">
          <div className="section-tag">
            <HelpCircle size={12} /> Frequently Asked
          </div>
          <h2 className="section-title">
            Got Questions? <span>We've Got Answers.</span>
          </h2>
          <p className="section-sub" style={{margin:'0 auto'}}>
            Everything you need to know about PraNaga — straight and simple.
          </p>
        </div>

        {/* Search */}
        <div className="faq-search-wrap">
          <Search size={16} className="faq-search-icon" />
          <input
            type="text"
            className="faq-search"
            placeholder="Search questions..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {/* Category Filters */}
        <div className="faq-cats">
          {CATS.map(c => (
            <button
              key={c}
              className={`faq-cat-btn ${activeCat === c ? 'faq-cat-active' : ''}`}
              style={activeCat === c && c !== 'All' ? {background: CAT_COLORS[c], borderColor: CAT_COLORS[c]} : {}}
              onClick={() => setActiveCat(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Accordion */}
        <div className="faq-list">
          {filtered.length === 0 ? (
            <div className="faq-empty">
              <span>🔍</span>
              <p>No questions found. Try a different search or category.</p>
            </div>
          ) : filtered.map((f, i) => {
            const isOpen = open === i;
            const color = CAT_COLORS[f.cat] || '#1a56db';
            return (
              <div
                key={i}
                className={`faq-item ${isOpen ? 'faq-item-open' : ''}`}
                style={isOpen ? {'--faq-color': color} : {}}
              >
                <button
                  className="faq-q"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-q-text">{f.q}</span>
                  <div className="faq-q-right">
                    <span className="faq-cat-tag" style={{background: `${color}18`, color}}>
                      {f.cat}
                    </span>
                    <span className="faq-chevron-wrap">
                      <ChevronDown size={18} className={`faq-chevron ${isOpen ? 'faq-chevron-open' : ''}`} strokeWidth={2.5} />
                    </span>
                  </div>
                </button>
                {isOpen && (
                  <div className="faq-a">
                    <p>{f.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="faq-bottom">
          <p>Still have questions?</p>
          <a href="mailto:support@pranaga.in" className="faq-contact-btn">
            💬 Chat with our Expert
          </a>
        </div>
      </div>

      <style>{`
        .faq-section {
          padding: 52px 0 56px;
          background: var(--bg-primary);
          font-family: 'Poppins', sans-serif;
        }
        .faq-header {
          text-align: center;
          margin-bottom: clamp(32px, 5vw, 52px);
        }

        .faq-search-wrap {
          position: relative;
          max-width: 500px;
          margin: 0 auto 28px;
        }
        .faq-search-icon {
          position: absolute;
          left: 16px; top: 50%;
          transform: translateY(-50%);
          color: var(--gray-400);
        }
        .faq-search {
          width: 100%;
          padding: 13px 16px 13px 44px;
          border: 1.5px solid var(--gray-200);
          border-radius: var(--radius-full);
          font-size: 0.92rem;
          font-family: 'Poppins', sans-serif;
          color: var(--gray-800);
          outline: none;
          transition: border-color 0.2s ease;
          background: var(--bg-secondary);
        }
        .faq-search:focus { border-color: var(--blue-400); background: var(--bg-card); box-shadow: 0 0 0 3px rgba(26,86,219,0.08); }

        .faq-cats {
          display: flex; flex-wrap: wrap; gap: 8px; justify-content: center;
          margin-bottom: 36px;
        }
        .faq-cat-btn {
          padding: 7px 18px;
          border-radius: var(--radius-full);
          border: 1.5px solid var(--gray-200);
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--gray-600);
          background: var(--bg-secondary);
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: 'Poppins', sans-serif;
        }
        .faq-cat-btn:hover { border-color: var(--gray-300); background: var(--bg-card); }
        .faq-cat-active { color: white !important; box-shadow: 0 4px 12px rgba(0,0,0,0.15); }
        .faq-cat-btn.faq-cat-active:first-child {
          background: var(--blue-500) !important;
          border-color: var(--blue-500) !important;
        }

        .faq-list { display: flex; flex-direction: column; gap: 8px; max-width: 800px; margin: 0 auto; }

        .faq-item {
          border: 1.5px solid var(--gray-200);
          border-radius: var(--radius-lg);
          overflow: hidden;
          transition: all 0.28s ease;
          background: var(--bg-card);
        }
        .faq-item:hover { border-color: var(--gray-300); box-shadow: 0 4px 16px rgba(0,0,0,0.06); }
        .faq-item-open {
          border-color: var(--faq-color) !important;
          box-shadow: 0 6px 24px rgba(0,0,0,0.08) !important;
        }

        .faq-q {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 18px 20px;
          background: none;
          border: none;
          cursor: pointer;
          text-align: left;
          font-family: 'Poppins', sans-serif;
          transition: background 0.2s ease;
        }
        .faq-q:hover { background: var(--bg-secondary); }
        .faq-item-open .faq-q { background: var(--bg-secondary); }
        .faq-q-text {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--gray-800);
          line-height: 1.45;
          flex: 1;
        }
        .faq-item-open .faq-q-text { color: var(--faq-color); }
        .faq-q-right {
          display: flex; align-items: center; gap: 10px; flex-shrink: 0;
        }
        .faq-cat-tag {
          font-size: 0.68rem;
          font-weight: 700;
          padding: 3px 10px;
          border-radius: var(--radius-full);
          letter-spacing: 0.04em;
          white-space: nowrap;
          font-family: 'Poppins', sans-serif;
        }
        @media (max-width: 520px) { .faq-cat-tag { display: none; } }
        .faq-chevron-wrap {
          width: 30px; height: 30px;
          background: var(--gray-100);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          transition: background 0.2s ease;
        }
        .faq-item-open .faq-chevron-wrap { background: var(--faq-color); }
        .faq-chevron {
          color: var(--gray-500);
          transition: transform 0.28s cubic-bezier(0.4,0,0.2,1);
        }
        .faq-item-open .faq-chevron { color: white; }
        .faq-chevron-open { transform: rotate(180deg); }

        .faq-a {
          padding: 0 20px 18px 20px;
          animation: fadeInUp 0.22s ease;
        }
        .faq-a p {
          font-size: 0.9rem;
          color: var(--gray-600);
          line-height: 1.8;
          font-family: 'Poppins', sans-serif;
        }

        .faq-empty {
          text-align: center;
          padding: 48px 20px;
          display: flex; flex-direction: column; align-items: center; gap: 12px;
        }
        .faq-empty span { font-size: 2rem; }
        .faq-empty p { font-size: 0.92rem; color: var(--gray-400); font-family: 'Poppins', sans-serif; }

        .faq-bottom {
          text-align: center;
          margin-top: 48px;
          display: flex; flex-direction: column; align-items: center; gap: 14px;
        }
        .faq-bottom p {
          font-size: 0.95rem;
          color: var(--gray-500);
          font-family: 'Poppins', sans-serif;
        }
        .faq-contact-btn {
          display: inline-flex; align-items: center; gap: 8px;
          background: var(--blue-500);
          color: white;
          padding: 12px 28px;
          border-radius: var(--radius-full);
          font-size: 0.92rem;
          font-weight: 700;
          text-decoration: none;
          transition: all 0.22s ease;
          font-family: 'Poppins', sans-serif;
          box-shadow: 0 6px 22px rgba(26,86,219,0.28);
        }
        .faq-contact-btn:hover { background: var(--blue-400); transform: translateY(-2px); }
      `}</style>
    </section>
  );
}
