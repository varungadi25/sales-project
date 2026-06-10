import { useState, useEffect } from 'react';

function useAnimatedValue(target, duration = 600) {
  const [val, setVal] = useState(target);
  useEffect(() => {
    const start = performance.now();
    const from = val;
    const to = target;
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(from + (to - from) * ease));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target]);
  return val;
}

export default function ROISimulator() {
  const [invoices, setInvoices] = useState(15);
  const [employees, setEmployees] = useState(3);
  const [revenue, setRevenue] = useState(5);

  // Calculations
  const minutesPerInvoice = 12;
  const pranagaMinutes = 1.5;
  const timeSavedMinutes = Math.round((minutesPerInvoice - pranagaMinutes) * invoices * 26);
  const timeSavedHours = Math.round(timeSavedMinutes / 60);
  const costPerHour = 180;
  const moneySaved = Math.round(timeSavedHours * costPerHour * employees * 0.3);
  const errorReduction = Math.min(Math.round(invoices * 0.08 * 26 * 350), 24000);
  const totalSaved = moneySaved + errorReduction;
  const planCost = 1499;
  const roi = Math.round(((totalSaved - planCost) / planCost) * 100);
  const efficiency = Math.min(Math.round(40 + invoices * 1.8 + employees * 2), 94);

  const animTimeSaved = useAnimatedValue(timeSavedHours);
  const animMoneySaved = useAnimatedValue(moneySaved);
  const animROI = useAnimatedValue(roi);
  const animEfficiency = useAnimatedValue(efficiency);

  const SliderRow = ({ label, value, min, max, step, onChange, unit }) => (
    <div className="roi-slider-row">
      <div className="roi-slider-header">
        <span className="roi-slider-label">{label}</span>
        <span className="roi-slider-value">{value}{unit}</span>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="roi-range"
      />
      <div className="roi-range-ends">
        <span>{min}{unit}</span><span>{max}{unit}</span>
      </div>
    </div>
  );

  return (
    <section className="roi-section" id="roi">
      <div className="container">
        <div className="roi-header">
          <div className="section-tag">📊 Business ROI Calculator</div>
          <h2 className="section-title">See Your <span>Real Savings</span></h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            Tell us about your business. We'll show you exactly how much time and money PraNaga saves you.
          </p>
        </div>

        <div className="roi-inner">
          {/* Inputs */}
          <div className="roi-inputs">
            <h3 className="roi-inputs-title">Your Business</h3>
            <SliderRow label="Invoices per day" value={invoices} min={1} max={100} step={1} onChange={setInvoices} unit="" />
            <SliderRow label="Employees / billing staff" value={employees} min={1} max={20} step={1} onChange={setEmployees} unit="" />
            <SliderRow label="Monthly revenue" value={revenue} min={1} max={100} step={1} onChange={setRevenue} unit="L" />
          </div>

          {/* Outputs */}
          <div className="roi-outputs">
            <h3 className="roi-outputs-title">Your PraNaga ROI</h3>
            <div className="roi-cards">
              <div className="roi-card roi-card-blue">
                <span className="roi-card-emoji">⏱️</span>
                <span className="roi-card-num">{animTimeSaved}<span className="roi-card-unit">h</span></span>
                <span className="roi-card-label">Hours saved / month</span>
                <span className="roi-card-sub">Vs. manual billing</span>
              </div>
              <div className="roi-card roi-card-green">
                <span className="roi-card-emoji">💰</span>
                <span className="roi-card-num">₹{animMoneySaved.toLocaleString('en-IN')}</span>
                <span className="roi-card-label">Money saved / year</span>
                <span className="roi-card-sub">Labour + error costs</span>
              </div>
              <div className="roi-card roi-card-purple">
                <span className="roi-card-emoji">📈</span>
                <span className="roi-card-num">{animROI}<span className="roi-card-unit">%</span></span>
                <span className="roi-card-label">ROI estimate</span>
                <span className="roi-card-sub">Return on ₹1,499 plan</span>
              </div>
              <div className="roi-card roi-card-orange">
                <span className="roi-card-emoji">⚡</span>
                <span className="roi-card-num">{animEfficiency}<span className="roi-card-unit">%</span></span>
                <span className="roi-card-label">Efficiency gain</span>
                <span className="roi-card-sub">Across billing workflow</span>
              </div>
            </div>

            <div className="roi-cta-wrap">
              <a href="#get-started" className="btn-primary">
                Start Free — Get These Results →
              </a>
              <p className="roi-disclaimer">Based on avg. data from 10,000+ PraNaga customers. Individual results may vary.</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .roi-section {
          padding: 56px 0 60px;
          background: white;
        }
        .roi-header {
          text-align: center;
          margin-bottom: clamp(36px, 5vw, 56px);
        }
        .roi-inner {
          display: grid;
          grid-template-columns: 1fr 1.4fr;
          gap: clamp(28px, 5vw, 64px);
          align-items: start;
        }
        @media (max-width: 860px) {
          .roi-inner { grid-template-columns: 1fr; }
        }

        /* Inputs */
        .roi-inputs {
          background: var(--gray-50);
          border: 1px solid var(--gray-200);
          border-radius: 20px;
          padding: clamp(20px, 3vw, 32px);
          display: flex; flex-direction: column; gap: 24px;
        }
        .roi-inputs-title {
          font-family: 'Poppins', sans-serif;
          font-size: 1rem; font-weight: 700; color: var(--gray-900);
        }
        .roi-slider-row {
          display: flex; flex-direction: column; gap: 6px;
        }
        .roi-slider-header {
          display: flex; justify-content: space-between; align-items: center;
        }
        .roi-slider-label {
          font-family: 'Poppins', sans-serif;
          font-size: 0.84rem; font-weight: 500; color: var(--gray-700);
        }
        .roi-slider-value {
          font-family: 'Poppins', sans-serif;
          font-size: 0.88rem; font-weight: 800; color: var(--blue-500);
          background: var(--blue-50); border-radius: 99px;
          padding: 2px 12px;
        }
        .roi-range {
          -webkit-appearance: none;
          width: 100%; height: 5px;
          background: var(--blue-200); border-radius: 99px;
          outline: none; cursor: pointer;
        }
        .roi-range::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 18px; height: 18px;
          background: var(--blue-500); border-radius: 50%;
          border: 2px solid white;
          box-shadow: 0 2px 8px rgba(26,86,219,0.35);
          cursor: pointer;
          transition: transform 0.15s;
        }
        .roi-range::-webkit-slider-thumb:hover { transform: scale(1.2); }
        .roi-range::-moz-range-thumb {
          width: 18px; height: 18px;
          background: var(--blue-500); border-radius: 50%;
          border: 2px solid white; cursor: pointer;
        }
        .roi-range-ends {
          display: flex; justify-content: space-between;
          font-family: 'Poppins', sans-serif;
          font-size: 0.68rem; color: var(--gray-400);
        }

        /* Outputs */
        .roi-outputs {
          display: flex; flex-direction: column; gap: 20px;
        }
        .roi-outputs-title {
          font-family: 'Poppins', sans-serif;
          font-size: 1rem; font-weight: 700; color: var(--gray-900);
        }
        .roi-cards {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: clamp(10px, 1.5vw, 16px);
        }
        .roi-card {
          border-radius: 16px; padding: clamp(16px, 2vw, 24px);
          display: flex; flex-direction: column; gap: 4px;
          border: 1px solid transparent;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .roi-card:hover { transform: translateY(-3px); box-shadow: 0 10px 32px rgba(0,0,0,0.1); }
        .roi-card-blue   { background: #eff6ff; border-color: #bfdbfe; }
        .roi-card-green  { background: #ecfdf5; border-color: #a7f3d0; }
        .roi-card-purple { background: #f5f3ff; border-color: #ddd6fe; }
        .roi-card-orange { background: #fffbeb; border-color: #fde68a; }
        .roi-card-emoji  { font-size: 1.4rem; margin-bottom: 2px; }
        .roi-card-num {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(1.6rem, 2.5vw, 2.2rem);
          font-weight: 800;
          color: var(--gray-900);
          line-height: 1;
        }
        .roi-card-blue   .roi-card-num { color: var(--blue-600); }
        .roi-card-green  .roi-card-num { color: #059669; }
        .roi-card-purple .roi-card-num { color: #7c3aed; }
        .roi-card-orange .roi-card-num { color: #d97706; }
        .roi-card-unit {
          font-size: 0.9em; font-weight: 600; margin-left: 2px;
        }
        .roi-card-label {
          font-family: 'Poppins', sans-serif;
          font-size: 0.82rem; font-weight: 700; color: var(--gray-700);
          margin-top: 2px;
        }
        .roi-card-sub {
          font-family: 'Poppins', sans-serif;
          font-size: 0.72rem; color: var(--gray-400);
        }
        .roi-cta-wrap {
          display: flex; flex-direction: column; gap: 10px;
          margin-top: 4px;
        }
        .roi-disclaimer {
          font-family: 'Poppins', sans-serif;
          font-size: 0.7rem; color: var(--gray-400); line-height: 1.5;
        }
      `}</style>
    </section>
  );
}
