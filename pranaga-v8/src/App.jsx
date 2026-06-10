import { useState, useEffect, useCallback } from 'react';
import { Search, X, Zap } from 'lucide-react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Features from './components/Features.jsx';
import EstimateTrack from './components/EstimateTrack.jsx';
import BillingMinutes from './components/BillingMinutes.jsx';
import Pricing from './components/Pricing.jsx';
import Testimonials from './components/Testimonials.jsx';
import { CTASection, AboutSection } from './components/Sections.jsx';
import FAQSection from './components/FAQSection.jsx';
import FeedbackSection from './components/FeedbackSection.jsx';
import Footer from './components/Footer.jsx';
import LoginModal from './components/LoginModal.jsx';
import ScrollPopup from './components/ScrollPopup.jsx';
import IndiaHeatmap from './components/IndiaHeatmap.jsx';
import ROISimulator from './components/ROISimulator.jsx';
import CommandPalette from './components/CommandPalette.jsx';
import CursorAura from './components/CursorAura.jsx';

// Scroll reveal initialization
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    const els = document.querySelectorAll('.reveal');
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  });
}

export default function App() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [cmdOpen,   setCmdOpen]   = useState(false);
  const [hintVisible, setHintVisible] = useState(true);

  useScrollReveal();

  // Ctrl+K / Cmd+K
  const handleKeyDown = useCallback((e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      setCmdOpen(v => !v);
    }
  }, []);
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <>
      <CursorAura />
      <Navbar onLoginClick={() => setLoginOpen(true)} onCmdOpen={() => setCmdOpen(true)} />
      <main>
        <Hero />
        <Features />
        <EstimateTrack />
        <BillingMinutes />
        <ROISimulator />
        <AboutSection />
        <IndiaHeatmap />
        <Pricing />
        <Testimonials />
        <CTASection />
        <FAQSection />
        <FeedbackSection />
      </main>
      <Footer />
      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
      <ScrollPopup />
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />

      {/* Quick Search floating button — like the chat button in user's example */}
      {hintVisible && (
        <div className="cmd-hint-wrapper" style={{ animation: 'fadeInUp 0.6s 2s ease both', animationFillMode: 'both' }}>
          {/* Label tag above */}
          <div className="cmd-hint-label">
            Quick Search!
          </div>
          {/* Dismiss X */}
          <button
            className="cmd-hint-dismiss"
            onClick={() => setHintVisible(false)}
            aria-label="Dismiss"
          >
            <X size={11} />
          </button>
          {/* Main icon button */}
          <button
            className="cmd-hint-btn"
            onClick={() => setCmdOpen(true)}
            title="Search features, pricing & more (Ctrl+K)"
            aria-label="Open Quick Search"
          >
            <Search size={22} strokeWidth={2} />
            <span className="cmd-hint-shortcut">Ctrl+K</span>
          </button>
        </div>
      )}

      {/* Legal */}
      <div role="contentinfo" className="sr-legal" aria-label="Legal notice">
        PraNaga™ is a proprietary software platform. All content, features, branding, and design are protected under applicable intellectual property laws.
        Unauthorized reproduction, modification, or distribution is prohibited.
        © 2025 PraNaga Technologies Pvt. Ltd.
      </div>

      <style>{`
        main { padding-top: 0; }
        .sr-legal {
          position: absolute;
          width: 1px; height: 1px; padding: 0;
          margin: -1px; overflow: hidden;
          clip: rect(0,0,0,0); white-space: nowrap; border: 0;
        }

        /* ── QUICK SEARCH FLOATING BUTTON (like the "Let's Chat!" example) ── */
        .cmd-hint-wrapper {
          position: fixed;
          bottom: 28px;
          right: 28px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          z-index: 8000;
          opacity: 0;
        }

        /* Label tag above the button — like "Let's Chat! WE ARE HERE" in the example */
        .cmd-hint-label {
          background: linear-gradient(135deg, #1a56db, #2970f5);
          color: white;
          font-family: 'Poppins', sans-serif;
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 5px 12px;
          border-radius: 99px;
          box-shadow: 0 4px 14px rgba(26,86,219,0.35);
          white-space: nowrap;
          animation: labelBounce 2.5s ease-in-out infinite 2.5s;
          position: relative;
        }
        /* Little arrow pointing down to button */
        .cmd-hint-label::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 50%;
          transform: translateX(-50%);
          border-left: 5px solid transparent;
          border-right: 5px solid transparent;
          border-top: 5px solid #2970f5;
        }
        @keyframes labelBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }

        /* Dismiss button — top-right corner */
        .cmd-hint-dismiss {
          position: absolute;
          top: -4px;
          right: -4px;
          width: 18px; height: 18px;
          background: var(--gray-700);
          color: white;
          border: 2px solid white;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          font-size: 9px;
          z-index: 2;
          transition: background 0.15s;
        }
        .cmd-hint-dismiss:hover { background: var(--accent-red); }

        /* Main circular button */
        .cmd-hint-btn {
          width: 58px; height: 58px;
          background: linear-gradient(135deg, #1a56db, #2970f5);
          border: none;
          border-radius: 50%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 2px;
          color: white;
          cursor: pointer;
          box-shadow: 0 6px 24px rgba(26,86,219,0.4), 0 2px 8px rgba(0,0,0,0.15);
          transition: all 0.25s cubic-bezier(0.34,1.56,0.64,1);
          position: relative;
        }
        .cmd-hint-btn:hover {
          transform: scale(1.1);
          box-shadow: 0 10px 32px rgba(26,86,219,0.5);
        }
        .cmd-hint-btn:active { transform: scale(0.96); }

        .cmd-hint-shortcut {
          font-family: 'Poppins', sans-serif;
          font-size: 0.45rem;
          font-weight: 700;
          letter-spacing: 0.02em;
          opacity: 0.85;
          line-height: 1;
        }

        /* Pulse ring animation */
        .cmd-hint-btn::before {
          content: '';
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 2px solid rgba(26,86,219,0.4);
          animation: pulseRing 2s ease-in-out infinite 3s;
        }
        @keyframes pulseRing {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.4); opacity: 0; }
        }

        @media (max-width: 480px) {
          .cmd-hint-wrapper { bottom: 20px; right: 16px; }
          .cmd-hint-btn { width: 50px; height: 50px; }
        }
      `}</style>
    </>
  );
}
