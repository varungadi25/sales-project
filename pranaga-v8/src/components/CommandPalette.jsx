import { useState, useEffect, useRef, useCallback } from 'react';
import { Search, ArrowRight, Hash, DollarSign, HelpCircle, Grid, Phone, Download, Calendar, X, Command } from 'lucide-react';

const COMMANDS = [
  { icon: Grid,       label: 'Browse Features',     desc: 'See all modules & tools',         action: '#features',   category: 'Navigation' },
  { icon: DollarSign, label: 'View Pricing',         desc: 'Plans starting ₹499/year',        action: '#pricing',    category: 'Navigation' },
  { icon: HelpCircle, label: 'FAQ',                  desc: 'Common questions answered',       action: '#faq',        category: 'Navigation' },
  { icon: Hash,       label: 'GST Invoicing',        desc: 'Auto GST compliant billing',      action: '#features',   category: 'Features'   },
  { icon: Hash,       label: 'Inventory Management', desc: 'Real-time stock control',         action: '#features',   category: 'Features'   },
  { icon: Hash,       label: 'Analytics Dashboard',  desc: 'Live business insights',          action: '#features',   category: 'Features'   },
  { icon: Phone,      label: 'Contact Sales',        desc: 'Talk to our team today',          action: '#get-started',category: 'Contact'    },
  { icon: Download,   label: 'Download App',         desc: 'Android & iOS — free',            action: '#mobile',     category: 'Contact'    },
  { icon: Calendar,   label: 'Book a Demo',          desc: '30-min live walkthrough',         action: '#get-started',category: 'Contact'    },
];

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef(null);

  const filtered = COMMANDS.filter(c =>
    c.label.toLowerCase().includes(query.toLowerCase()) ||
    c.desc.toLowerCase().includes(query.toLowerCase()) ||
    c.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => { setActiveIdx(0); }, [query]);

  const execute = useCallback((cmd) => {
    onClose();
    if (cmd.action.startsWith('#')) {
      const el = document.querySelector(cmd.action);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key === 'ArrowDown') { e.preventDefault(); setActiveIdx(i => Math.min(i + 1, filtered.length - 1)); return; }
      if (e.key === 'ArrowUp')   { e.preventDefault(); setActiveIdx(i => Math.max(i - 1, 0)); return; }
      if (e.key === 'Enter' && filtered[activeIdx]) execute(filtered[activeIdx]);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, filtered, activeIdx, execute, onClose]);

  if (!open) return null;

  // Group by category
  const groups = {};
  filtered.forEach(c => {
    if (!groups[c.category]) groups[c.category] = [];
    groups[c.category].push(c);
  });

  let flatIdx = 0;

  return (
    <div className="cmd-overlay" onClick={onClose}>
      <div className="cmd-panel" onClick={e => e.stopPropagation()}>
        <div className="cmd-search-row">
          <Search size={17} className="cmd-search-icon" />
          <input
            ref={inputRef}
            className="cmd-input"
            placeholder="Search features, pricing, or actions…"
            value={query}
            onChange={e => setQuery(e.target.value)}
            autoComplete="off"
            spellCheck={false}
          />
          {query && (
            <button className="cmd-clear" onClick={() => setQuery('')}>
              <X size={14} />
            </button>
          )}
          <kbd className="cmd-esc">esc</kbd>
        </div>

        <div className="cmd-results">
          {Object.entries(groups).length === 0 ? (
            <div className="cmd-empty">No results for "{query}"</div>
          ) : (
            Object.entries(groups).map(([cat, items]) => (
              <div key={cat} className="cmd-group">
                <div className="cmd-group-label">{cat}</div>
                {items.map((cmd) => {
                  const idx = flatIdx++;
                  return (
                    <button
                      key={cmd.label}
                      className={`cmd-item${activeIdx === idx ? ' cmd-item-active' : ''}`}
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => execute(cmd)}
                    >
                      <span className="cmd-item-icon">
                        <cmd.icon size={15} strokeWidth={1.8} />
                      </span>
                      <span className="cmd-item-body">
                        <span className="cmd-item-label">{cmd.label}</span>
                        <span className="cmd-item-desc">{cmd.desc}</span>
                      </span>
                      <ArrowRight size={13} className="cmd-item-arrow" />
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <div className="cmd-footer">
          <span><kbd>↑↓</kbd> navigate</span>
          <span><kbd>↵</kbd> select</span>
          <span><kbd>esc</kbd> close</span>
        </div>
      </div>

      <style>{`
        .cmd-overlay {
          position: fixed; inset: 0;
          background: rgba(15,23,42,0.55);
          backdrop-filter: blur(6px);
          z-index: 9000;
          display: flex; align-items: flex-start; justify-content: center;
          padding-top: clamp(80px, 12vh, 160px);
          animation: fadeIn 0.15s ease;
        }
        .cmd-panel {
          width: min(640px, 92vw);
          background: white;
          border-radius: 16px;
          box-shadow: 0 32px 80px rgba(0,0,0,0.28), 0 0 0 1px rgba(0,0,0,0.08);
          overflow: hidden;
          animation: scaleIn 0.18s ease;
        }
        .cmd-search-row {
          display: flex; align-items: center; gap: 10px;
          padding: 14px 18px;
          border-bottom: 1px solid var(--gray-100);
        }
        .cmd-search-icon { color: var(--gray-400); flex-shrink: 0; }
        .cmd-input {
          flex: 1;
          font-family: 'Poppins', sans-serif;
          font-size: 0.95rem;
          color: var(--gray-900);
          background: transparent;
          border: none; outline: none;
          caret-color: var(--blue-500);
        }
        .cmd-input::placeholder { color: var(--gray-400); }
        .cmd-clear {
          width: 22px; height: 22px;
          display: flex; align-items: center; justify-content: center;
          border-radius: 50%; background: var(--gray-200);
          color: var(--gray-500); cursor: pointer;
          border: none; flex-shrink: 0;
          transition: all 0.15s;
        }
        .cmd-clear:hover { background: var(--gray-300); }
        .cmd-esc {
          font-family: 'Poppins', sans-serif;
          font-size: 0.68rem; font-weight: 600;
          background: var(--gray-100); color: var(--gray-400);
          padding: 3px 7px; border-radius: 5px;
          border: 1px solid var(--gray-200);
          flex-shrink: 0;
        }
        .cmd-results {
          max-height: 360px;
          overflow-y: auto;
          padding: 8px 0;
        }
        .cmd-results::-webkit-scrollbar { width: 4px; }
        .cmd-results::-webkit-scrollbar-thumb { background: var(--gray-200); border-radius: 2px; }
        .cmd-group { padding: 0; }
        .cmd-group-label {
          font-family: 'Poppins', sans-serif;
          font-size: 0.67rem; font-weight: 700;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--gray-400);
          padding: 8px 18px 4px;
        }
        .cmd-item {
          display: flex; align-items: center; gap: 12px;
          width: 100%; padding: 10px 18px;
          border: none; background: transparent;
          cursor: pointer; text-align: left;
          transition: background 0.1s;
          border-radius: 0;
        }
        .cmd-item-active { background: var(--blue-50); }
        .cmd-item-icon {
          width: 32px; height: 32px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          background: var(--gray-100); border-radius: 8px;
          color: var(--blue-500);
          transition: all 0.15s;
        }
        .cmd-item-active .cmd-item-icon { background: var(--blue-100); }
        .cmd-item-body {
          flex: 1; display: flex; flex-direction: column; gap: 1px;
          min-width: 0;
        }
        .cmd-item-label {
          font-family: 'Poppins', sans-serif;
          font-size: 0.87rem; font-weight: 600; color: var(--gray-800);
        }
        .cmd-item-active .cmd-item-label { color: var(--blue-600); }
        .cmd-item-desc {
          font-family: 'Poppins', sans-serif;
          font-size: 0.75rem; color: var(--gray-400);
        }
        .cmd-item-arrow {
          color: var(--gray-300); flex-shrink: 0;
          opacity: 0; transform: translateX(-4px);
          transition: all 0.15s;
        }
        .cmd-item-active .cmd-item-arrow { opacity: 1; transform: translateX(0); color: var(--blue-400); }
        .cmd-empty {
          padding: 32px; text-align: center;
          font-family: 'Poppins', sans-serif;
          font-size: 0.85rem; color: var(--gray-400);
        }
        .cmd-footer {
          display: flex; align-items: center; gap: 18px;
          padding: 10px 18px;
          border-top: 1px solid var(--gray-100);
          background: var(--gray-50);
        }
        .cmd-footer span {
          display: flex; align-items: center; gap: 5px;
          font-family: 'Poppins', sans-serif;
          font-size: 0.7rem; color: var(--gray-400);
        }
        .cmd-footer kbd {
          font-family: 'Poppins', sans-serif;
          font-size: 0.65rem; font-weight: 600;
          background: white; color: var(--gray-500);
          padding: 2px 6px; border-radius: 4px;
          border: 1px solid var(--gray-200);
        }
      `}</style>
    </div>
  );
}
