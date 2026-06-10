import { useState, useEffect, useCallback } from 'react';
import { X, ArrowRight, Gift } from 'lucide-react';

export default function ScrollPopup() {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleScroll = useCallback(() => {
    if (dismissed) return;
    const scrollPct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    if (scrollPct > 65) {
      setShow(true);
      window.removeEventListener('scroll', handleScroll);
    }
  }, [dismissed]);

  useEffect(() => {
    const timer = setTimeout(() => {
      window.addEventListener('scroll', handleScroll, { passive: true });
    }, 3000);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  const dismiss = () => {
    setShow(false);
    setDismissed(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(dismiss, 2500);
  };

  if (!show || dismissed) return null;

  return (
    <div className="scroll-popup-overlay" role="dialog" aria-label="Special offer">
      <div className="scroll-popup">
        <button className="scroll-popup-close" onClick={dismiss} aria-label="Close offer">
          <X size={16} />
        </button>

        <div className="sp-icon">
          <Gift size={28} strokeWidth={1.8} />
        </div>

        {submitted ? (
          <div className="sp-success">
            <div className="sp-check">✓</div>
            <h3>You're in! 🎉</h3>
            <p>Check your inbox for your exclusive discount code.</p>
          </div>
        ) : (
          <>
            <div className="sp-badge">Limited Time Offer</div>
            <h3 className="sp-title">Get 3 Months Free on Any Plan!</h3>
            <p className="sp-desc">
              Subscribe now and get an exclusive 25% discount + 3 months free.
              Offer valid for new accounts only.
            </p>
            <form className="sp-form" onSubmit={handleSubmit}>
              <input
                type="email"
                className="sp-input"
                placeholder="Enter your email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="sp-submit">
                Claim Offer <ArrowRight size={15} strokeWidth={2.5} />
              </button>
            </form>
            <p className="sp-fine">No spam. Unsubscribe anytime. T&C apply.</p>
          </>
        )}
      </div>

      <style>{`
        .scroll-popup-overlay {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 1500;
          animation: slideInRight 0.4s cubic-bezier(0.34,1.56,0.64,1);
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(40px) scale(0.9); }
          to   { opacity: 1; transform: translateX(0) scale(1); }
        }
        .scroll-popup {
          background: white;
          border-radius: var(--radius-xl);
          padding: 28px 28px 22px;
          width: clamp(280px, 85vw, 360px);
          box-shadow: 0 24px 80px rgba(0,0,0,0.18), 0 4px 20px rgba(26,86,219,0.12);
          border: 1px solid var(--gray-200);
          display: flex;
          flex-direction: column;
          gap: 14px;
          position: relative;
        }
        .scroll-popup-close {
          position: absolute;
          top: 12px; right: 12px;
          width: 28px; height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: var(--gray-100);
          color: var(--gray-500);
          cursor: pointer;
          border: none;
          transition: all var(--transition);
        }
        .scroll-popup-close:hover { background: var(--gray-200); }
        .sp-icon {
          width: 52px; height: 52px;
          background: var(--blue-50);
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--blue-500);
        }
        .sp-badge {
          display: inline-flex;
          background: var(--accent-orange);
          color: white;
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 3px 10px;
          border-radius: var(--radius-full);
          width: fit-content;
        }
        .sp-title {
          font-family: 'Poppins', sans-serif;
          font-size: 1.1rem;
          font-weight: 800;
          color: var(--gray-900);
          line-height: 1.25;
        }
        .sp-desc {
          font-size: 0.82rem;
          color: var(--gray-500);
          line-height: 1.6;
        }
        .sp-form {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .sp-input {
          width: 100%;
          padding: 10px 14px;
          border: 1.5px solid var(--gray-200);
          border-radius: var(--radius-md);
          font-size: 0.88rem;
          font-family: 'Poppins', sans-serif;
          outline: none;
          transition: border-color var(--transition);
          color: var(--gray-800);
        }
        .sp-input:focus {
          border-color: var(--blue-400);
          box-shadow: 0 0 0 3px rgba(26,86,219,0.1);
        }
        .sp-submit {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: var(--blue-500);
          color: white;
          border: none;
          border-radius: var(--radius-full);
          padding: 11px;
          font-size: 0.9rem;
          font-weight: 700;
          font-family: 'Poppins', sans-serif;
          cursor: pointer;
          transition: all var(--transition);
        }
        .sp-submit:hover {
          background: var(--blue-400);
          transform: translateY(-1px);
          box-shadow: var(--shadow-blue);
        }
        .sp-fine {
          font-size: 0.7rem;
          color: var(--gray-400);
          text-align: center;
        }
        .sp-success {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          text-align: center;
          padding: 10px 0;
        }
        .sp-check {
          width: 50px; height: 50px;
          background: var(--accent-green);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.4rem;
          font-weight: 800;
          animation: scaleIn 0.4s cubic-bezier(0.34,1.56,0.64,1);
        }
        .sp-success h3 {
          font-family: 'Poppins', sans-serif;
          font-size: 1.05rem;
          font-weight: 800;
          color: var(--gray-900);
        }
        .sp-success p {
          font-size: 0.82rem;
          color: var(--gray-400);
          line-height: 1.5;
        }
      `}</style>
    </div>
  );
}
