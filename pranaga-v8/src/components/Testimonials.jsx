import { useState, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';

const ALL_TESTIMONIALS = [
  { name: 'Rajesh Sharma',   city: 'Hyderabad',  industry: 'Retail',       initials: 'RS', color: '#1a56db', stars: 5, text: 'PraNaga ne meri dukan ka billing completely transform kar diya. GST filings jo pehle 2 din lagti thi ab 2 ghante mein hoti hai. Inventory alerts bahut useful hain.' },
  { name: 'Priya Mehta',     city: 'Bengaluru',  industry: 'Restaurant',   initials: 'PM', color: '#7c3aed', stars: 5, text: 'Table management and KOT system is excellent. Our billing errors dropped to zero and customers love the fast checkout. Best investment for our restaurant.' },
  { name: 'Suresh Patel',    city: 'Ahmedabad',  industry: 'Pharmacy',     initials: 'SP', color: '#059669', stars: 5, text: 'Batch tracking and expiry management has saved us from huge losses. The e-invoice generation is instant and perfectly formatted for our buyers.' },
  { name: 'Anjali Reddy',    city: 'Hyderabad',  industry: 'Fashion',      initials: 'AR', color: '#d97706', stars: 5, text: "Size and variant management for clothing is something I was looking for years. PraNaga's inventory handles it perfectly. Customer records help me give personalized service." },
  { name: 'Mohammed Ali',    city: 'Chennai',    industry: 'Electronics',  initials: 'MA', color: '#0891b2', stars: 5, text: 'The analytics dashboard gives me real-time profit visibility. I can see which products are selling, which are sitting idle, and plan procurement accordingly.' },
  { name: 'Deepika Nair',    city: 'Kochi',      industry: 'CA & Finance', initials: 'DN', color: '#dc2626', stars: 5, text: 'I recommend PraNaga to all my SME clients. The GST compliance is rock solid, export formats match GSTR requirements perfectly. Saves hours every month.' },
  { name: 'Vikram Joshi',    city: 'Pune',       industry: 'Supermarket',    initials: 'VJ', color: '#4f46e5', stars: 5, text: 'Managing 200+ vendors was a nightmare before PraNaga. Now everything is in one place — purchase orders, payments, ledger. Outstanding tool.' },
  { name: 'Lakshmi Rao',     city: 'Bengaluru',  industry: 'Supermarket',      initials: 'LR', color: '#0f766e', stars: 5, text: 'Perishable inventory management is a game changer. Expiry alerts have reduced our wastage by 40%. WhatsApp billing is loved by our customers.' },
  { name: 'Arjun Singh',     city: 'Delhi',      industry: 'Jewellery',    initials: 'AS', color: '#b45309', stars: 5, text: 'Gold rate auto-update and making charges calculation saves so much time. Customer records with purchase history helps us build loyalty.' },
  { name: 'Sneha Kulkarni',  city: 'Mumbai',     industry: 'Clinic',       initials: 'SK', color: '#0284c7', stars: 5, text: 'Patient billing and GST receipts in seconds. The dashboard gives me a clear picture of revenue daily. Support team is extremely responsive.' },
  { name: 'Ravi Nambiar',    city: 'Kolkata',    industry: 'Distributor',  initials: 'RN', color: '#9333ea', stars: 5, text: 'Route planning and distribution tracking within billing software — I never thought this was possible. PraNaga delivers beyond expectations.' },
  { name: 'Fatima Shaikh',   city: 'Mumbai',     industry: 'Apparel',      initials: 'FS', color: '#be185d', stars: 5, text: 'We export to buyers abroad and needed GST export invoices. PraNaga handles it perfectly with zero errors. Our accountant is very happy.' },
];

function TestiCard({ t, style }) {
  return (
    <div className="testi-card" style={style}>
      <div className="testi-quote-icon"><Quote size={20} fill="currentColor" /></div>
      <div className="testi-stars">
        {Array.from({ length: t.stars }).map((_, si) => (
          <Star key={si} size={14} fill="#f59e0b" color="#f59e0b" />
        ))}
      </div>
      <p className="testi-text">"{t.text}"</p>
      <div className="testi-author">
        <div className="testi-avatar" style={{ background: t.color }}>{t.initials}</div>
        <div>
          <p className="testi-name">{t.name}</p>
          <p className="testi-role">{t.industry} · {t.city}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [visibleIdxs, setVisibleIdxs] = useState([0, 1, 2, 3, 5, 6]);
  const [fadingOut, setFadingOut] = useState([]);

  useEffect(() => {
    const cycle = () => {
      // Swap one random slot
      const slot = Math.floor(Math.random() * 6);
      setFadingOut([slot]);
      setTimeout(() => {
        setVisibleIdxs(prev => {
          const next = [...prev];
          const usedSet = new Set(next);
          const unused = ALL_TESTIMONIALS
            .map((_, i) => i)
            .filter(i => !usedSet.has(i));
          if (unused.length === 0) return prev;
          const pick = unused[Math.floor(Math.random() * unused.length)];
          next[slot] = pick;
          return next;
        });
        setFadingOut([]);
      }, 500);
    };
    const id = setInterval(cycle, 3500);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="container">
        <div className="testi-header">
          <div className="section-tag">
            <Star size={12} fill="currentColor" />
            Customer Stories
          </div>
          <h2 className="section-title">
            Trusted by <span>1 Crore+</span> Indian Businesses
          </h2>
          <p className="section-sub">
            Real customers, real results. See why businesses across India choose PraNaga
            for their billing and inventory needs.
          </p>
        </div>

        <div className="testi-grid">
          {visibleIdxs.map((tIdx, slot) => (
            <TestiCard
              key={`${slot}-${tIdx}`}
              t={ALL_TESTIMONIALS[tIdx]}
              style={{
                opacity: fadingOut.includes(slot) ? 0 : 1,
                transform: fadingOut.includes(slot) ? 'translateY(6px) scale(0.98)' : 'translateY(0) scale(1)',
                transition: 'opacity 0.45s ease, transform 0.45s ease',
              }}
            />
          ))}
        </div>

        {/* Live activity indicator */}
        <div className="testi-live-bar">
          <span className="testi-live-dot" />
          <span className="testi-live-text">
            Customers sharing their experience right now
          </span>
        </div>
      </div>

      <style>{`
        .testimonials-section {
          padding: 52px 0 56px;
          background: var(--bg-primary);
        }
        .testi-header {
          text-align: center;
          margin-bottom: clamp(40px, 6vw, 64px);
        }
        .testi-header .section-sub { margin: 0 auto; }
        .testi-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: clamp(14px, 2vw, 24px);
        }
        @media (max-width: 1000px) { .testi-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 600px)  { .testi-grid { grid-template-columns: 1fr; } }
        .testi-card {
          background: var(--bg-secondary);
          border: 1px solid var(--gray-200);
          border-radius: var(--radius-xl);
          padding: clamp(20px, 2.5vw, 30px);
          display: flex;
          flex-direction: column;
          gap: 14px;
          transition: all 0.28s ease, opacity 0.45s ease, transform 0.45s ease;
        }
        .testi-card:hover {
          background: var(--bg-card);
          box-shadow: 0 10px 40px rgba(0,0,0,0.09);
          transform: translateY(-4px) !important;
          border-color: var(--blue-200);
        }
        .testi-quote-icon { color: var(--blue-300); }
        .testi-stars { display: flex; gap: 2px; }
        .testi-text {
          font-size: 0.88rem;
          color: var(--gray-600);
          line-height: 1.7;
          flex: 1;
        }
        .testi-author {
          display: flex;
          align-items: center;
          gap: 12px;
          padding-top: 12px;
          border-top: 1px solid var(--gray-200);
        }
        .testi-avatar {
          width: 40px; height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 0.85rem;
          font-weight: 800;
          flex-shrink: 0;
        }
        .testi-name {
          font-size: 0.88rem;
          font-weight: 700;
          color: var(--gray-800);
        }
        .testi-role {
          font-size: 0.76rem;
          color: var(--gray-400);
          margin-top: 1px;
        }
        .testi-live-bar {
          display: flex; align-items: center; justify-content: center;
          gap: 8px; margin-top: 28px;
        }
        .testi-live-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: var(--accent-green);
          animation: pulse-live 1.6s infinite;
        }
        @keyframes pulse-live {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.4; transform: scale(0.7); }
        }
        .testi-live-text {
          font-family: 'Poppins', sans-serif;
          font-size: 0.76rem; color: var(--gray-400); font-weight: 500;
        }
      `}</style>
    </section>
  );
}
