import { useState, useEffect, useRef } from 'react';
import { Download, Building2, FileText, TrendingUp } from 'lucide-react';

const STEPS = [
  {
    num: 1,
    icon: Download,
    title: 'Download the App',
    desc: 'Get PraNaga free on Android, iOS or Windows. No setup required — runs instantly.',
    emoji: '📱',
    color: '#1a56db',
  },
  {
    num: 2,
    icon: Building2,
    title: 'Add Business Details',
    desc: 'Enter your company name, GSTIN, products & customer list — done in 2 minutes.',
    emoji: '🏢',
    color: '#7c3aed',
  },
  {
    num: 3,
    icon: FileText,
    title: 'Create GST Invoice',
    desc: 'Select party, add items, GST auto-calculates. Share via WhatsApp instantly.',
    emoji: '📄',
    color: '#059669',
  },
  {
    num: 4,
    icon: TrendingUp,
    title: 'Track & Grow',
    desc: 'Monitor sales, stock, cash flow & reports. Make smarter business decisions.',
    emoji: '📈',
    color: '#d97706',
  },
];

export default function BillingMinutes() {
  const [activeStep, setActiveStep] = useState(0);
  const [animated, setAnimated] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true); },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!animated) return;
    const interval = setInterval(() => {
      setActiveStep(prev => (prev + 1) % STEPS.length);
    }, 2200);
    return () => clearInterval(interval);
  }, [animated]);

  return (
    <section className="bm-section" id="how-it-works" ref={sectionRef}>
      <div className="container">
        <div className="bm-header">
          <div className="section-tag">🚀 Getting Started</div>
          <h2 className="section-title">
            Start Billing in <span>Minutes</span>
          </h2>
          <p className="section-sub" style={{margin: '0 auto'}}>
            No technical knowledge needed. Set up and start billing your customers in just 4 simple steps.
          </p>
        </div>

        {/* Timeline Desktop */}
        <div className="bm-timeline">
          {/* Connecting line */}
          <div className="bm-line-track">
            <div
              className="bm-line-fill"
              style={{width: `${(activeStep / (STEPS.length - 1)) * 100}%`}}
            />
          </div>

          {STEPS.map((step, i) => (
            <div
              key={i}
              className={`bm-step ${i <= activeStep ? 'bm-step-active' : ''} ${i === activeStep ? 'bm-step-current' : ''}`}
              onClick={() => setActiveStep(i)}
              style={{'--step-color': step.color}}
            >
              <div className="bm-step-circle">
                <span className="bm-step-num">{step.num}</span>
                <div className="bm-step-ring" />
              </div>
              <div className="bm-step-emoji">{step.emoji}</div>
              <h4 className="bm-step-title">{step.title}</h4>
              <p className="bm-step-desc">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Active Step Card (mobile-friendly) */}
        <div className="bm-active-card">
          {(() => {
            const s = STEPS[activeStep];
            return (
              <div className="bm-card-inner" style={{'--card-color': s.color}}>
                <div className="bm-card-num">Step {s.num} of {STEPS.length}</div>
                <div className="bm-card-icon-wrap">
                  <s.icon size={28} strokeWidth={1.6} />
                </div>
                <div className="bm-card-text">
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
                <div className="bm-card-dots">
                  {STEPS.map((_, i) => (
                    <button
                      key={i}
                      className={`bm-dot ${i === activeStep ? 'bm-dot-active' : ''}`}
                      onClick={() => setActiveStep(i)}
                      style={i === activeStep ? {background: s.color} : {}}
                    />
                  ))}
                </div>
              </div>
            );
          })()}
        </div>
      </div>

      <style>{`
        .bm-section {
          padding: 52px 0 56px;
          background: white;
          font-family: 'Poppins', sans-serif;
        }
        .bm-header {
          text-align: center;
          margin-bottom: clamp(48px, 7vw, 80px);
        }

        /* Timeline */
        .bm-timeline {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0;
          position: relative;
          margin-bottom: 40px;
        }
        @media (max-width: 760px) { .bm-timeline { display: none; } }
        .bm-line-track {
          position: absolute;
          top: 36px;
          left: calc(12.5%);
          right: calc(12.5%);
          height: 3px;
          background: var(--gray-200);
          z-index: 0;
          border-radius: 99px;
          overflow: hidden;
        }
        .bm-line-fill {
          height: 100%;
          background: linear-gradient(90deg, #1a56db, #7c3aed, #059669);
          border-radius: 99px;
          transition: width 0.6s cubic-bezier(0.4,0,0.2,1);
        }

        .bm-step {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          padding: 0 16px 24px;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          z-index: 1;
        }
        .bm-step-circle {
          width: 72px; height: 72px;
          border-radius: 50%;
          background: var(--gray-100);
          display: flex; align-items: center; justify-content: center;
          position: relative;
          transition: all 0.4s cubic-bezier(0.34,1.56,0.64,1);
          border: 3px solid var(--gray-200);
        }
        .bm-step-active .bm-step-circle {
          background: var(--step-color);
          border-color: var(--step-color);
          box-shadow: 0 8px 24px rgba(0,0,0,0.15);
        }
        .bm-step-current .bm-step-circle {
          transform: scale(1.15);
        }
        .bm-step-ring {
          position: absolute;
          inset: -6px;
          border-radius: 50%;
          border: 2px solid transparent;
          transition: border-color 0.3s ease;
        }
        .bm-step-current .bm-step-ring {
          border-color: var(--step-color);
          opacity: 0.4;
        }
        .bm-step-num {
          font-family: 'Poppins', sans-serif;
          font-size: 1.4rem;
          font-weight: 800;
          color: var(--gray-400);
          transition: color 0.3s ease;
        }
        .bm-step-active .bm-step-num { color: white; }
        .bm-step-emoji {
          font-size: 1.6rem;
          transition: transform 0.3s ease;
        }
        .bm-step-current .bm-step-emoji { transform: scale(1.2); }
        .bm-step-title {
          font-family: 'Poppins', sans-serif;
          font-size: 0.98rem;
          font-weight: 700;
          color: var(--gray-500);
          text-align: center;
          transition: color 0.3s ease;
          line-height: 1.3;
        }
        .bm-step-active .bm-step-title { color: var(--step-color); }
        .bm-step-desc {
          font-size: 0.8rem;
          color: var(--gray-400);
          text-align: center;
          line-height: 1.6;
          transition: color 0.3s ease;
          font-family: 'Poppins', sans-serif;
        }
        .bm-step-active .bm-step-desc { color: var(--gray-600); }

        /* Active Card (mobile + desktop accent) */
        .bm-active-card {
          display: flex;
          justify-content: center;
        }
        @media (min-width: 761px) { .bm-active-card { margin-top: 8px; } }
        .bm-card-inner {
          background: linear-gradient(135deg, var(--card-color), color-mix(in srgb, var(--card-color) 70%, #000));
          border-radius: var(--radius-xl);
          padding: 28px 32px;
          display: flex;
          align-items: center;
          gap: 20px;
          width: 100%;
          max-width: 700px;
          position: relative;
          overflow: hidden;
          transition: all 0.4s ease;
        }
        .bm-card-inner::before {
          content: '';
          position: absolute;
          top: -40px; right: -40px;
          width: 160px; height: 160px;
          background: rgba(255,255,255,0.08);
          border-radius: 50%;
        }
        .bm-card-num {
          position: absolute;
          top: 12px; right: 16px;
          font-size: 0.7rem;
          font-weight: 700;
          color: rgba(255,255,255,0.5);
          letter-spacing: 0.06em;
          font-family: 'Poppins', sans-serif;
        }
        .bm-card-icon-wrap {
          width: 60px; height: 60px;
          background: rgba(255,255,255,0.15);
          border-radius: var(--radius-md);
          display: flex; align-items: center; justify-content: center;
          color: white;
          flex-shrink: 0;
        }
        .bm-card-text { flex: 1; }
        .bm-card-text h3 {
          font-family: 'Poppins', sans-serif;
          font-size: 1.15rem;
          font-weight: 800;
          color: white;
          margin-bottom: 5px;
        }
        .bm-card-text p {
          font-size: 0.88rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.6;
          font-family: 'Poppins', sans-serif;
        }
        .bm-card-dots { display: flex; gap: 6px; flex-shrink: 0; }
        .bm-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: rgba(255,255,255,0.35);
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          padding: 0;
        }
        .bm-dot-active {
          width: 22px !important;
          border-radius: 99px !important;
        }
        @media (max-width: 760px) {
          .bm-card-inner { flex-direction: column; text-align: center; padding: 28px 20px; }
          .bm-card-dots { margin-top: 4px; }
        }
      `}</style>
    </section>
  );
}
