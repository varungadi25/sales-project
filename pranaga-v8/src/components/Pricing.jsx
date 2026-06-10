import { CheckCircle, Zap, Building2, Globe } from 'lucide-react';

const PLANS = [
  {
    name: 'Starter',
    icon: Zap,
    price: '₹499',
    period: '/year',
    desc: 'Perfect for solo entrepreneurs and small kirana stores.',
    color: '#1a56db',
    features: [
      'Up to 500 invoices/month',
      'GST billing & e-invoicing',
      'Inventory management (1 location)',
      'Basic analytics & reports',
      'WhatsApp invoice sharing',
      'Android & iOS app',
      'Email support',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Business',
    icon: Building2,
    price: '₹1,499',
    period: '/year',
    desc: 'For growing businesses with multiple staff and outlets.',
    color: '#1a56db',
    features: [
      'Unlimited invoices',
      'GST + E-way bill + E-invoice',
      'Multi-location inventory',
      'Advanced analytics & P&L',
      'Customer & vendor CRM',
      'Up to 5 user accounts',
      'OCR document scanner',
      'Priority phone & chat support',
      'Custom invoice templates',
    ],
    cta: 'Get Started',
    popular: true,
  },
  {
    name: 'Enterprise',
    icon: Globe,
    price: 'Custom',
    period: '',
    desc: 'For large chains, franchises, and enterprise deployments.',
    color: '#7c3aed',
    features: [
      'Everything in Business',
      'Unlimited user accounts',
      'API access & integrations',
      'Custom modules & workflows',
      'Dedicated account manager',
      'On-premise deployment option',
      'White-label branding',
      'SLA-backed 99.9% uptime',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section className="pricing-section" id="pricing">
      <div className="container">
        <div className="pricing-header">
          <div className="section-tag">💰 Transparent Pricing</div>
          <h2 className="section-title">Simple Plans, <span>No Surprises</span></h2>
          <p className="section-sub">
            Start free for 14 days. No credit card required. Cancel anytime.
            All plans include GST compliance.
          </p>
        </div>

        <div className="plans-grid">
          {PLANS.map((plan, i) => (
            <div
              key={i}
              className={`plan-card${plan.popular ? ' plan-popular' : ''}`}
            >
              {plan.popular && (
                <div className="plan-popular-badge">⭐ Most Popular</div>
              )}
              <div className="plan-header">
                <div className="plan-icon" style={{background: plan.popular ? 'rgba(255,255,255,0.2)' : 'var(--blue-50)', color: plan.popular ? 'white' : plan.color}}>
                  <plan.icon size={22} strokeWidth={1.8} />
                </div>
                <h3 className="plan-name">{plan.name}</h3>
                <p className="plan-desc">{plan.desc}</p>
                <div className="plan-price">
                  <span className="plan-price-val">{plan.price}</span>
                  <span className="plan-price-period">{plan.period}</span>
                </div>
              </div>
              <ul className="plan-features">
                {plan.features.map((f, fi) => (
                  <li key={fi} className="plan-feature">
                    <CheckCircle size={15} strokeWidth={2.5} />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#get-started"
                className={plan.popular ? 'btn-plan-primary' : 'btn-plan-outline'}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="pricing-note">
          All prices excluding GST. Enterprise plans billed annually.
          PraNaga is not affiliated with any government portal.
          GST compliance accuracy subject to data entered by the user.
        </p>
      </div>

      <style>{`
        .pricing-section {
          padding: 52px 0 56px;
          background: var(--bg-secondary);
        }
        .pricing-header {
          text-align: center;
          margin-bottom: clamp(40px, 6vw, 64px);
        }
        .pricing-header .section-sub { margin: 0 auto; }

        .plans-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: clamp(16px, 2vw, 28px);
          align-items: start;
        }
        @media (max-width: 1000px) { .plans-grid { grid-template-columns: 1fr; max-width: 480px; margin: 0 auto; } }

        .plan-card {
          background: var(--bg-card);
          border: 1.5px solid var(--gray-200);
          border-radius: var(--radius-xl);
          padding: clamp(24px, 3vw, 36px);
          display: flex;
          flex-direction: column;
          gap: 24px;
          transition: all 0.28s ease;
          position: relative;
        }
        .plan-card:hover {
          box-shadow: var(--shadow-lg);
          transform: translateY(-4px);
        }
        .plan-popular {
          background: linear-gradient(145deg, var(--blue-700), var(--blue-600));
          border-color: var(--blue-400);
          color: white;
          transform: scale(1.02);
        }
        .plan-popular:hover { transform: scale(1.02) translateY(-4px); }
        .plan-popular-badge {
          position: absolute;
          top: -14px; left: 50%; transform: translateX(-50%);
          background: var(--accent-orange);
          color: white;
          font-size: 0.72rem;
          font-weight: 800;
          padding: 4px 16px;
          border-radius: var(--radius-full);
          white-space: nowrap;
        }
        .plan-header { display: flex; flex-direction: column; gap: 10px; }
        .plan-icon {
          width: 48px; height: 48px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .plan-name {
          font-family: 'Poppins', sans-serif;
          font-size: 1.3rem;
          font-weight: 800;
        }
        .plan-popular .plan-name { color: white; }
        .plan-desc {
          font-size: 0.85rem;
          color: var(--gray-500);
          line-height: 1.5;
        }
        .plan-popular .plan-desc { color: rgba(255,255,255,0.75); }
        .plan-price {
          display: flex;
          align-items: baseline;
          gap: 4px;
          margin-top: 4px;
        }
        .plan-price-val {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(1.8rem, 3vw, 2.2rem);
          font-weight: 800;
          color: var(--gray-900);
        }
        .plan-popular .plan-price-val { color: white; }
        .plan-price-period {
          font-size: 0.85rem;
          color: var(--gray-400);
          font-weight: 500;
        }
        .plan-popular .plan-price-period { color: rgba(255,255,255,0.7); }
        .plan-features {
          display: flex;
          flex-direction: column;
          gap: 10px;
          flex: 1;
        }
        .plan-feature {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 0.88rem;
          color: var(--gray-600);
          line-height: 1.4;
        }
        .plan-popular .plan-feature { color: rgba(255,255,255,0.9); }
        .plan-feature svg { color: var(--accent-green); flex-shrink: 0; margin-top: 1px; }
        .plan-popular .plan-feature svg { color: rgba(255,255,255,0.8); }

        .btn-plan-primary {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 13px 24px;
          background: white;
          color: var(--blue-600);
          border-radius: var(--radius-full);
          font-weight: 700;
          font-size: 0.9rem;
          font-family: 'Poppins', sans-serif;
          text-decoration: none;
          transition: all 0.22s ease;
        }
        .btn-plan-primary:hover {
          background: var(--blue-50);
          transform: translateY(-1px);
        }
        .btn-plan-outline {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 13px 24px;
          background: transparent;
          color: var(--blue-500);
          border: 1.5px solid var(--blue-300);
          border-radius: var(--radius-full);
          font-weight: 700;
          font-size: 0.9rem;
          font-family: 'Poppins', sans-serif;
          text-decoration: none;
          transition: all 0.22s ease;
        }
        .btn-plan-outline:hover {
          background: var(--blue-50);
          border-color: var(--blue-500);
          transform: translateY(-1px);
        }
        .pricing-note {
          text-align: center;
          font-size: 0.76rem;
          color: var(--gray-400);
          margin-top: 40px;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.6;
        }
      `}</style>
    </section>
  );
}
