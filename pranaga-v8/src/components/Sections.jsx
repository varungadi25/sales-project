import { ArrowRight, Smartphone, CheckCircle } from 'lucide-react';

export function CTASection() {
  return (
    <section className="cta-section" id="get-started">
      <div className="container">
        <div className="cta-inner">
          <div className="cta-content">
            <div className="section-tag" style={{background:'rgba(255,255,255,0.15)', borderColor:'rgba(255,255,255,0.2)', color:'white'}}>🚀 Get Started Today</div>
            <h2 className="section-title" style={{color:'white', fontFamily:"'Poppins',sans-serif"}}>
              Ready to Transform<br /><span style={{color:'rgba(255,255,255,0.7)'}}>Your Business?</span>
            </h2>
            <p style={{fontFamily:"'Poppins',sans-serif", color:'rgba(255,255,255,0.75)', fontSize:'0.95rem', lineHeight:'1.7', maxWidth:'460px'}}>
              Join 1 Crore+ Indian businesses using PraNaga. Start your 14-day free trial — no credit card, no commitments.
            </p>
            <div style={{display:'flex', gap:'12px', flexWrap:'wrap', marginTop:'4px'}}>
              <a href="#" className="cta-btn-white">Start Free Trial <ArrowRight size={15} /></a>
              <a href="#" className="cta-btn-ghost">Schedule Demo</a>
            </div>
            <div style={{display:'flex', gap:'18px', flexWrap:'wrap', marginTop:'12px'}}>
              {['No credit card required', '14-day free trial', 'Cancel anytime'].map((t,i) => (
                <span key={i} style={{display:'flex', alignItems:'center', gap:'5px', fontFamily:"'Poppins',sans-serif", fontSize:'0.78rem', color:'rgba(255,255,255,0.6)'}}>
                  <CheckCircle size={12} style={{color:'rgba(255,255,255,0.45)'}} /> {t}
                </span>
              ))}
            </div>
          </div>
          <div className="cta-visual">
            <div className="cta-phone-mock">
              <div className="phone-screen">
                <div className="phone-header"><span className="phone-status">9:41</span></div>
                <div className="phone-content">
                  <div className="phone-card">
                    <span style={{fontSize:'0.62rem', color:'#94a3b8', fontWeight:600, fontFamily:"'Poppins',sans-serif"}}>Today's Sales</span>
                    <span style={{fontSize:'1.3rem', fontWeight:800, color:'#1e293b', fontFamily:"'Poppins',sans-serif"}}>₹48,200</span>
                    <span style={{fontSize:'0.6rem', color:'#10b981', fontWeight:700, fontFamily:"'Poppins',sans-serif"}}>↑ 12% vs yesterday</span>
                  </div>
                  <div style={{display:'flex', gap:'6px'}}>
                    <div className="phone-mini-btn" style={{background:'#1a56db', color:'white', flex:1}}>+ Invoice</div>
                    <div className="phone-mini-btn" style={{background:'#f1f5f9', color:'#475569', flex:1}}>Inventory</div>
                  </div>
                  <div className="phone-recent">
                    {['Sharma Traders', 'Patel & Sons'].map((n,i) => (
                      <div key={i} style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'7px 0', borderBottom: i===0 ? '1px solid #f1f5f9' : 'none'}}>
                        <span style={{fontSize:'0.65rem', fontWeight:600, color:'#334155', fontFamily:"'Poppins',sans-serif"}}>{n}</span>
                        <span style={{fontSize:'0.62rem', fontWeight:700, color:'#10b981', fontFamily:"'Poppins',sans-serif"}}>Paid</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="app-badges">
              <a href="#" className="app-badge"><Smartphone size={15} /><div><div style={{fontSize:'0.58rem',opacity:0.7,fontFamily:"'Poppins',sans-serif"}}>Get it on</div><div style={{fontSize:'0.78rem',fontWeight:700,fontFamily:"'Poppins',sans-serif"}}>Google Play</div></div></a>
              <a href="#" className="app-badge"><Smartphone size={15} /><div><div style={{fontSize:'0.58rem',opacity:0.7,fontFamily:"'Poppins',sans-serif"}}>Download on</div><div style={{fontSize:'0.78rem',fontWeight:700,fontFamily:"'Poppins',sans-serif"}}>App Store</div></div></a>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .cta-section {
          background: linear-gradient(135deg, var(--blue-800), var(--blue-600));
          padding: 56px 0 60px;
          position: relative; overflow: hidden;
        }
        .cta-section::before {
          content: ''; position: absolute; top: -100px; right: -100px;
          width: 450px; height: 450px;
          background: radial-gradient(circle, rgba(255,255,255,0.06), transparent);
          border-radius: 50%;
        }
        .cta-inner {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: clamp(28px, 5vw, 70px); align-items: center; position: relative; z-index: 1;
        }
        @media (max-width: 800px) { .cta-inner { grid-template-columns: 1fr; } }
        .cta-content { display: flex; flex-direction: column; gap: 14px; }
        .cta-btn-white {
          display: inline-flex; align-items: center; gap: 7px;
          background: white; color: var(--blue-600);
          padding: 12px 26px; border-radius: var(--radius-full);
          font-family: 'Poppins', sans-serif; font-weight: 700; font-size: 0.9rem;
          text-decoration: none; transition: all 0.2s;
        }
        .cta-btn-white:hover { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(0,0,0,0.18); }
        .cta-btn-ghost {
          display: inline-flex; align-items: center; gap: 7px;
          background: rgba(255,255,255,0.1); color: white;
          border: 1.5px solid rgba(255,255,255,0.3);
          padding: 11px 22px; border-radius: var(--radius-full);
          font-family: 'Poppins', sans-serif; font-weight: 700; font-size: 0.9rem;
          text-decoration: none; transition: all 0.2s;
        }
        .cta-btn-ghost:hover { background: rgba(255,255,255,0.18); transform: translateY(-2px); }
        .cta-visual { display: flex; flex-direction: column; align-items: center; gap: 14px; }
        .cta-phone-mock {
          background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2);
          border-radius: 26px; padding: 7px;
          width: clamp(180px, 38%, 230px);
          animation: float 6s ease-in-out infinite;
        }
        .phone-screen { background: white; border-radius: 20px; overflow: hidden; }
        .phone-header { background: var(--gray-900); padding: 7px 14px; text-align: center; }
        .phone-status { font-size: 0.68rem; font-weight: 700; color: white; font-family: 'Poppins', sans-serif; }
        .phone-content { padding: 10px; display: flex; flex-direction: column; gap: 9px; }
        .phone-card { background: var(--blue-50); border-radius: 9px; padding: 11px; display: flex; flex-direction: column; gap: 2px; }
        .phone-mini-btn { padding: 6px 9px; border-radius: 7px; font-size: 0.65rem; font-weight: 700; text-align: center; cursor: pointer; font-family: 'Poppins', sans-serif; }
        .phone-recent { display: flex; flex-direction: column; }
        .app-badges { display: flex; gap: 9px; }
        .app-badge {
          display: flex; align-items: center; gap: 7px;
          background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.2);
          color: white; padding: 9px 14px; border-radius: var(--radius-md);
          text-decoration: none; transition: all 0.2s;
        }
        .app-badge:hover { background: rgba(255,255,255,0.2); transform: translateY(-2px); }
      `}</style>
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            {/* Fixed: "In Our Story" — all same size */}
            <div className="section-tag" style={{fontFamily:"'Poppins',sans-serif", fontSize:'0.75rem', fontWeight:700, letterSpacing:'0.06em'}}>
              🇮🇳 Our Story
            </div>
            <h2 className="section-title" style={{fontFamily:"'Poppins',sans-serif"}}>
              Built for <span>Bharat</span>
            </h2>
            <p className="about-text">
              PraNaga was founded in 2019 in Hyderabad by a team of entrepreneurs who experienced firsthand the pain of managing billing, inventory, and GST compliance with outdated tools.
            </p>
            <p className="about-text">
              We built PraNaga with one mission: make world-class business software accessible to every Indian SME — from the kirana store owner in Tier-3 cities to the multi-outlet restaurant chain in metros.
            </p>
            <div className="about-values">
              {[
                { title: 'Made in India', desc: 'Designed specifically for Indian tax laws, languages, and business practices.' },
                { title: 'Privacy First', desc: 'Your business data is encrypted and never shared with third parties.' },
                { title: 'Always Compliant', desc: 'Our tax engine updates automatically with every GST rule change.' },
              ].map((v, i) => (
                <div key={i} className="about-value">
                  <div className="value-dot" />
                  <div>
                    <h4 className="value-title">{v.title}</h4>
                    <p className="value-desc">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="about-numbers">
            {[
              { num: '2019',     label: 'Founded' },
              { num: '1 Cr+',   label: 'SMEs Onboarded' },
              { num: '28+',     label: 'States Covered' },
              { num: '200+',    label: 'Team Members' },
              { num: '₹500 Cr+',label: 'Invoices Processed Daily' },
              { num: '99.9%',   label: 'Uptime SLA' },
            ].map((item, i) => (
              <div key={i} className="about-num-card">
                <span className="about-num">{item.num}</span>
                <span className="about-num-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        .about-section {
          padding: 52px 0 56px;
          background: var(--gray-50);
        }
        .about-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: clamp(32px, 5vw, 70px); align-items: center;
        }
        @media (max-width: 800px) { .about-grid { grid-template-columns: 1fr; } }
        .about-content { display: flex; flex-direction: column; gap: 14px; }
        .about-text {
          font-family: 'Poppins', sans-serif;
          font-size: 0.9rem; color: var(--gray-500); line-height: 1.75;
        }
        .about-values { display: flex; flex-direction: column; gap: 14px; margin-top: 4px; }
        .about-value { display: flex; gap: 12px; align-items: flex-start; }
        .value-dot {
          width: 8px; height: 8px; background: var(--blue-500);
          border-radius: 50%; flex-shrink: 0; margin-top: 6px;
        }
        .value-title { font-family: 'Poppins', sans-serif; font-size: 0.88rem; font-weight: 700; color: var(--gray-800); margin-bottom: 2px; }
        .value-desc  { font-family: 'Poppins', sans-serif; font-size: 0.8rem; color: var(--gray-500); line-height: 1.6; }
        .about-numbers {
          display: grid; grid-template-columns: repeat(2, 1fr);
          gap: clamp(10px, 1.2vw, 16px);
        }
        .about-num-card {
          background: white; border: 1px solid var(--gray-200);
          border-radius: var(--radius-lg);
          padding: clamp(16px, 2vw, 24px) clamp(12px, 1.5vw, 20px);
          display: flex; flex-direction: column; gap: 3px;
          transition: all 0.22s ease;
        }
        .about-num-card:hover { border-color: var(--blue-200); box-shadow: var(--shadow-md); transform: translateY(-2px); }
        .about-num {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(1.2rem, 2vw, 1.7rem);
          font-weight: 800; color: var(--blue-500);
        }
        .about-num-label {
          font-family: 'Poppins', sans-serif;
          font-size: 0.75rem; color: var(--gray-400); font-weight: 500;
        }
      `}</style>
    </section>
  );
}
